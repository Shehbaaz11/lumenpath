using Dotech.Application.DTOs.Auth;
using Dotech.Application.Interfaces;
using Dotech.Domain.Entities;
using Dotech.Domain.Enums;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace Dotech.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AuthController : ControllerBase
{
    private readonly IRepository<User> _userRepository;
    private readonly IRepository<Role> _roleRepository;
    private readonly IRepository<UserRole> _userRoleRepository;
    private readonly IRepository<RefreshToken> _refreshTokenRepository;
    private readonly IUnitOfWork _unitOfWork;
    private readonly IJwtService _jwtService;
    private readonly IOtpService _otpService;

    public AuthController(
        IRepository<User> userRepository,
        IRepository<Role> roleRepository,
        IRepository<UserRole> userRoleRepository,
        IRepository<RefreshToken> refreshTokenRepository,
        IUnitOfWork unitOfWork,
        IJwtService jwtService,
        IOtpService otpService)
    {
        _userRepository = userRepository;
        _roleRepository = roleRepository;
        _userRoleRepository = userRoleRepository;
        _refreshTokenRepository = refreshTokenRepository;
        _unitOfWork = unitOfWork;
        _jwtService = jwtService;
        _otpService = otpService;
    }

    [HttpPost("login")]
    public async Task<ActionResult<OtpResponse>> Login([FromBody] LoginRequest request)
    {
        // Generate OTP
        var otpCode = await _otpService.GenerateOtpAsync(request.PhoneNumber);

        // Send OTP via SMS
        await _otpService.SendOtpSmsAsync(request.PhoneNumber, otpCode);

        return Ok(new OtpResponse
        {
            Success = true,
            Message = "OTP sent successfully",
            ExpiresAt = DateTime.UtcNow.AddMinutes(5)
        });
    }

    [HttpPost("verify-otp")]
    public async Task<ActionResult<AuthResponse>> VerifyOtp([FromBody] VerifyOtpRequest request)
    {
        // Validate OTP
        var isValid = await _otpService.ValidateOtpAsync(request.PhoneNumber, request.OtpCode);
        
        if (!isValid)
        {
            return BadRequest(new { message = "Invalid or expired OTP" });
        }

        // Find or create user
        var user = await _userRepository.FirstOrDefaultAsync(
            u => u.PhoneNumber == request.PhoneNumber && u.PhoneCountryCode == request.PhoneCountryCode);

        if (user == null)
        {
            // Create new user
            user = new User
            {
                PhoneNumber = request.PhoneNumber,
                PhoneCountryCode = request.PhoneCountryCode,
                FullName = request.PhoneNumber, // Temporary, user can update later
                IsActive = true,
                LastLoginAt = DateTime.UtcNow
            };

            await _userRepository.AddAsync(user);
            await _unitOfWork.SaveChangesAsync();

            // Assign Customer role by default
            var customerRole = await _roleRepository.FirstOrDefaultAsync(r => r.Name == "Customer");
            if (customerRole != null)
            {
                var userRole = new UserRole
                {
                    UserId = user.Id,
                    RoleId = customerRole.Id
                };
                await _userRoleRepository.AddAsync(userRole);
                await _unitOfWork.SaveChangesAsync();
            }
        }
        else
        {
            // Update last login
            user.LastLoginAt = DateTime.UtcNow;
            _userRepository.Update(user);
            await _unitOfWork.SaveChangesAsync();
        }

        // Get user roles
        var userRoles = await _userRoleRepository.FindAsync(ur => ur.UserId == user.Id);
        var roleIds = userRoles.Select(ur => ur.RoleId).ToList();
        var roles = await _roleRepository.FindAsync(r => roleIds.Contains(r.Id));
        var roleNames = roles.Select(r => r.Name).ToList();

        // Generate tokens
        var accessToken = _jwtService.GenerateAccessToken(user, roleNames);
        var refreshToken = _jwtService.GenerateRefreshToken();

        // Store refresh token
        var refreshTokenEntity = new RefreshToken
        {
            UserId = user.Id,
            Token = refreshToken,
            ExpiresAt = DateTime.UtcNow.AddDays(30),
            CreatedAt = DateTime.UtcNow
        };
        await _refreshTokenRepository.AddAsync(refreshTokenEntity);
        await _unitOfWork.SaveChangesAsync();

        // Check if user is a provider
        var provider = await _userRepository
            .FirstOrDefaultAsync(u => u.Id == user.Id && u.Provider != null);

        return Ok(new AuthResponse
        {
            AccessToken = accessToken,
            RefreshToken = refreshToken,
            ExpiresAt = DateTime.UtcNow.AddMinutes(60),
            User = new UserDto
            {
                Id = user.Id,
                PhoneNumber = user.PhoneNumber,
                PhoneCountryCode = user.PhoneCountryCode,
                Email = user.Email,
                FullName = user.FullName,
                ProfilePhotoUrl = user.ProfilePhotoUrl,
                LanguagePreference = user.LanguagePreference,
                Roles = roleNames,
                IsProvider = provider != null
            }
        });
    }

    [HttpPost("refresh-token")]
    public async Task<ActionResult<AuthResponse>> RefreshToken([FromBody] RefreshTokenRequest request)
    {
        var refreshToken = await _refreshTokenRepository.FirstOrDefaultAsync(
            rt => rt.Token == request.RefreshToken && !rt.IsRevoked);

        if (refreshToken == null || refreshToken.ExpiresAt < DateTime.UtcNow)
        {
            return Unauthorized(new { message = "Invalid or expired refresh token" });
        }

        // Get user
        var user = await _userRepository.GetByIdAsync(refreshToken.UserId);
        if (user == null)
        {
            return Unauthorized(new { message = "User not found" });
        }

        // Get user roles
        var userRoles = await _userRoleRepository.FindAsync(ur => ur.UserId == user.Id);
        var roleIds = userRoles.Select(ur => ur.RoleId).ToList();
        var roles = await _roleRepository.FindAsync(r => roleIds.Contains(r.Id));
        var roleNames = roles.Select(r => r.Name).ToList();

        // Generate new tokens
        var newAccessToken = _jwtService.GenerateAccessToken(user, roleNames);
        var newRefreshToken = _jwtService.GenerateRefreshToken();

        // Revoke old refresh token
        refreshToken.IsRevoked = true;
        refreshToken.RevokedAt = DateTime.UtcNow;
        _refreshTokenRepository.Update(refreshToken);

        // Store new refresh token
        var newRefreshTokenEntity = new RefreshToken
        {
            UserId = user.Id,
            Token = newRefreshToken,
            ExpiresAt = DateTime.UtcNow.AddDays(30),
            CreatedAt = DateTime.UtcNow
        };
        await _refreshTokenRepository.AddAsync(newRefreshTokenEntity);
        await _unitOfWork.SaveChangesAsync();

        // Check if user is a provider
        var provider = await _userRepository
            .FirstOrDefaultAsync(u => u.Id == user.Id && u.Provider != null);

        return Ok(new AuthResponse
        {
            AccessToken = newAccessToken,
            RefreshToken = newRefreshToken,
            ExpiresAt = DateTime.UtcNow.AddMinutes(60),
            User = new UserDto
            {
                Id = user.Id,
                PhoneNumber = user.PhoneNumber,
                PhoneCountryCode = user.PhoneCountryCode,
                Email = user.Email,
                FullName = user.FullName,
                ProfilePhotoUrl = user.ProfilePhotoUrl,
                LanguagePreference = user.LanguagePreference,
                Roles = roleNames,
                IsProvider = provider != null
            }
        });
    }

    [Authorize]
    [HttpPost("logout")]
    public async Task<ActionResult> Logout()
    {
        var userIdClaim = User.FindFirst(System.Security.Claims.ClaimTypes.NameIdentifier)?.Value;
        if (userIdClaim == null)
        {
            return Unauthorized();
        }

        var userId = int.Parse(userIdClaim);

        // Revoke all refresh tokens for this user
        var refreshTokens = await _refreshTokenRepository.FindAsync(rt => rt.UserId == userId && !rt.IsRevoked);
        foreach (var token in refreshTokens)
        {
            token.IsRevoked = true;
            token.RevokedAt = DateTime.UtcNow;
            _refreshTokenRepository.Update(token);
        }

        await _unitOfWork.SaveChangesAsync();

        return Ok(new { message = "Logged out successfully" });
    }

    [Authorize]
    [HttpGet("me")]
    public async Task<ActionResult<UserDto>> GetCurrentUser()
    {
        var userIdClaim = User.FindFirst(System.Security.Claims.ClaimTypes.NameIdentifier)?.Value;
        if (userIdClaim == null)
        {
            return Unauthorized();
        }

        var userId = int.Parse(userIdClaim);
        var user = await _userRepository.GetByIdAsync(userId);
        
        if (user == null)
        {
            return NotFound();
        }

        // Get user roles
        var userRoles = await _userRoleRepository.FindAsync(ur => ur.UserId == user.Id);
        var roleIds = userRoles.Select(ur => ur.RoleId).ToList();
        var roles = await _roleRepository.FindAsync(r => roleIds.Contains(r.Id));
        var roleNames = roles.Select(r => r.Name).ToList();

        // Check if user is a provider
        var provider = await _userRepository
            .FirstOrDefaultAsync(u => u.Id == user.Id && u.Provider != null);

        return Ok(new UserDto
        {
            Id = user.Id,
            PhoneNumber = user.PhoneNumber,
            PhoneCountryCode = user.PhoneCountryCode,
            Email = user.Email,
            FullName = user.FullName,
            ProfilePhotoUrl = user.ProfilePhotoUrl,
            LanguagePreference = user.LanguagePreference,
            Roles = roleNames,
            IsProvider = provider != null
        });
    }
}
