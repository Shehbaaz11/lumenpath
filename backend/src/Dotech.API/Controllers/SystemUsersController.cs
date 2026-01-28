using Dotech.Application.Interfaces;
using Dotech.Domain.Entities;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;

namespace Dotech.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class SystemUsersController : ControllerBase
{
    private readonly IRepository<SystemUser> _systemUserRepository;
    private readonly IUnitOfWork _unitOfWork;
    private readonly UserManager<ApplicationUser> _userManager;

    public SystemUsersController(
        IRepository<SystemUser> systemUserRepository,
        IUnitOfWork unitOfWork,
        UserManager<ApplicationUser> userManager)
    {
        _systemUserRepository = systemUserRepository;
        _unitOfWork = unitOfWork;
        _userManager = userManager;
    }

    [HttpGet]
    public async Task<ActionResult<IEnumerable<SystemUserDto>>> GetAll()
    {
        var users = await _systemUserRepository.GetAllAsync();
        var userDtos = users.Select(u => new SystemUserDto
        {
            Id = u.Id,
            Name = u.Name,
            Email = u.Email,
            Role = u.Role,
            Status = u.Status,
            HasLoginCredentials = _userManager.FindByEmailAsync(u.Email).Result != null
        });

        return Ok(userDtos);
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<SystemUserDto>> GetById(int id)
    {
        var user = await _systemUserRepository.GetByIdAsync(id);
        
        if (user == null)
        {
            return NotFound();
        }

        var hasLogin = await _userManager.FindByEmailAsync(user.Email) != null;

        var userDto = new SystemUserDto
        {
            Id = user.Id,
            Name = user.Name,
            Email = user.Email,
            Role = user.Role,
            Status = user.Status,
            HasLoginCredentials = hasLogin
        };

        return Ok(userDto);
    }

    [HttpPost]
    public async Task<ActionResult<SystemUserDto>> Create([FromBody] CreateSystemUserDto dto)
    {
        // Create SystemUser
        var user = new SystemUser
        {
            Name = dto.Name,
            Email = dto.Email,
            Role = dto.Role,
            Status = dto.Status ?? "Active",
            CreatedAt = DateTime.UtcNow
        };

        await _systemUserRepository.AddAsync(user);
        await _unitOfWork.SaveChangesAsync();

        // Create login credentials if password provided
        bool hasLoginCredentials = false;
        string? loginError = null;

        if (!string.IsNullOrEmpty(dto.Password))
        {
            var existingUser = await _userManager.FindByEmailAsync(dto.Email);
            if (existingUser == null)
            {
                var appUser = new ApplicationUser
                {
                    UserName = dto.Email,
                    Email = dto.Email,
                    FullName = dto.Name,
                    IsActive = dto.Status != "Inactive",
                    EmailConfirmed = true
                };

                var result = await _userManager.CreateAsync(appUser, dto.Password);
                if (result.Succeeded)
                {
                    // Add role based on SystemUser role
                    var identityRole = dto.Role == "Super Admin" ? "SuperAdmin" : "Admin";
                    await _userManager.AddToRoleAsync(appUser, identityRole);
                    hasLoginCredentials = true;
                }
                else
                {
                    loginError = string.Join(", ", result.Errors.Select(e => e.Description));
                }
            }
            else
            {
                hasLoginCredentials = true; // Already exists
            }
        }

        var userDto = new SystemUserDto
        {
            Id = user.Id,
            Name = user.Name,
            Email = user.Email,
            Role = user.Role,
            Status = user.Status,
            HasLoginCredentials = hasLoginCredentials,
            LoginError = loginError
        };

        return CreatedAtAction(nameof(GetById), new { id = user.Id }, userDto);
    }

    [HttpPut("{id}")]
    public async Task<ActionResult<SystemUserDto>> Update(int id, [FromBody] UpdateSystemUserDto dto)
    {
        var user = await _systemUserRepository.GetByIdAsync(id);
        
        if (user == null)
        {
            return NotFound();
        }

        var oldEmail = user.Email;

        user.Name = dto.Name ?? user.Name;
        user.Email = dto.Email ?? user.Email;
        user.Role = dto.Role ?? user.Role;
        user.Status = dto.Status ?? user.Status;
        user.UpdatedAt = DateTime.UtcNow;

        _systemUserRepository.Update(user);
        await _unitOfWork.SaveChangesAsync();

        // Update ApplicationUser if exists
        var appUser = await _userManager.FindByEmailAsync(oldEmail);
        if (appUser != null)
        {
            appUser.Email = user.Email;
            appUser.UserName = user.Email;
            appUser.FullName = user.Name;
            appUser.IsActive = user.Status != "Inactive";
            await _userManager.UpdateAsync(appUser);
        }

        var userDto = new SystemUserDto
        {
            Id = user.Id,
            Name = user.Name,
            Email = user.Email,
            Role = user.Role,
            Status = user.Status,
            HasLoginCredentials = appUser != null
        };

        return Ok(userDto);
    }

    [HttpDelete("{id}")]
    public async Task<ActionResult> Delete(int id)
    {
        var user = await _systemUserRepository.GetByIdAsync(id);
        
        if (user == null)
        {
            return NotFound();
        }

        // Also delete ApplicationUser if exists
        var appUser = await _userManager.FindByEmailAsync(user.Email);
        if (appUser != null)
        {
            await _userManager.DeleteAsync(appUser);
        }

        _systemUserRepository.Remove(user);
        await _unitOfWork.SaveChangesAsync();

        return NoContent();
    }

    /// <summary>
    /// Create login credentials for an existing system user
    /// </summary>
    [HttpPost("{id}/create-login")]
    public async Task<ActionResult> CreateLoginCredentials(int id, [FromBody] CreateLoginDto dto)
    {
        var user = await _systemUserRepository.GetByIdAsync(id);
        if (user == null)
        {
            return NotFound();
        }

        var existingAppUser = await _userManager.FindByEmailAsync(user.Email);
        if (existingAppUser != null)
        {
            return BadRequest(new { success = false, message = "Login credentials already exist for this user" });
        }

        var appUser = new ApplicationUser
        {
            UserName = user.Email,
            Email = user.Email,
            FullName = user.Name,
            IsActive = user.Status != "Inactive",
            EmailConfirmed = true
        };

        var result = await _userManager.CreateAsync(appUser, dto.Password);
        if (result.Succeeded)
        {
            var identityRole = user.Role == "Super Admin" ? "SuperAdmin" : "Admin";
            await _userManager.AddToRoleAsync(appUser, identityRole);
            return Ok(new { success = true, message = "Login credentials created successfully" });
        }

        return BadRequest(new { 
            success = false, 
            message = "Failed to create login", 
            errors = result.Errors.Select(e => e.Description) 
        });
    }

    /// <summary>
    /// Reset password for a system user
    /// </summary>
    [HttpPost("{id}/reset-password")]
    public async Task<ActionResult> ResetPassword(int id, [FromBody] ResetPasswordDto dto)
    {
        var user = await _systemUserRepository.GetByIdAsync(id);
        if (user == null)
        {
            return NotFound();
        }

        var appUser = await _userManager.FindByEmailAsync(user.Email);
        if (appUser == null)
        {
            return BadRequest(new { success = false, message = "No login credentials exist for this user" });
        }

        var token = await _userManager.GeneratePasswordResetTokenAsync(appUser);
        var result = await _userManager.ResetPasswordAsync(appUser, token, dto.NewPassword);

        if (result.Succeeded)
        {
            return Ok(new { success = true, message = "Password reset successfully" });
        }

        return BadRequest(new { 
            success = false, 
            message = "Failed to reset password", 
            errors = result.Errors.Select(e => e.Description) 
        });
    }
}

// DTOs
public class SystemUserDto
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public string Email { get; set; } = string.Empty;
    public string Role { get; set; } = string.Empty;
    public string Status { get; set; } = "Active";
    public bool HasLoginCredentials { get; set; }
    public string? LoginError { get; set; }
}

public class CreateSystemUserDto
{
    public string Name { get; set; } = string.Empty;
    public string Email { get; set; } = string.Empty;
    public string Role { get; set; } = string.Empty;
    public string? Status { get; set; }
    public string? Password { get; set; }
}

public class UpdateSystemUserDto
{
    public string? Name { get; set; }
    public string? Email { get; set; }
    public string? Role { get; set; }
    public string? Status { get; set; }
}

public class CreateLoginDto
{
    public string Password { get; set; } = string.Empty;
}

public class ResetPasswordDto
{
    public string NewPassword { get; set; } = string.Empty;
}
