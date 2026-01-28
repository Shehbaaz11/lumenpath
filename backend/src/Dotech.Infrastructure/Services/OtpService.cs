using Dotech.Application.Interfaces;
using Microsoft.Extensions.Caching.Distributed;
using Microsoft.Extensions.Configuration;
using System.Text.Json;

namespace Dotech.Infrastructure.Services;

public class OtpService : IOtpService
{
    private readonly IDistributedCache? _cache;
    private readonly IConfiguration _configuration;
    private readonly int _otpExpirationMinutes;
    private readonly int _otpLength;

    public OtpService(IConfiguration configuration, IDistributedCache? cache = null)
    {
        _configuration = configuration;
        _cache = cache;
        _otpExpirationMinutes = int.Parse(configuration["Otp:ExpirationMinutes"] ?? "5");
        _otpLength = int.Parse(configuration["Otp:Length"] ?? "6");
    }

    public async Task<string> GenerateOtpAsync(string phoneNumber, CancellationToken cancellationToken = default)
    {
        // Generate random OTP
        var random = new Random();
        var otp = string.Empty;
        
        for (int i = 0; i < _otpLength; i++)
        {
            otp += random.Next(0, 10).ToString();
        }

        // Store OTP in cache (or in-memory if cache not available)
        var cacheKey = $"otp:{phoneNumber}";
        var otpData = new OtpData
        {
            Code = otp,
            ExpiresAt = DateTime.UtcNow.AddMinutes(_otpExpirationMinutes),
            Attempts = 0
        };

        if (_cache != null)
        {
            var options = new DistributedCacheEntryOptions
            {
                AbsoluteExpirationRelativeToNow = TimeSpan.FromMinutes(_otpExpirationMinutes)
            };

            await _cache.SetStringAsync(
                cacheKey,
                JsonSerializer.Serialize(otpData),
                options,
                cancellationToken);
        }
        else
        {
            // Fallback: Store in static dictionary (for development only)
            InMemoryOtpStore.Store[cacheKey] = otpData;
        }

        return otp;
    }

    public async Task<bool> ValidateOtpAsync(string phoneNumber, string otpCode, CancellationToken cancellationToken = default)
    {
        var cacheKey = $"otp:{phoneNumber}";
        OtpData? otpData = null;

        if (_cache != null)
        {
            var cachedData = await _cache.GetStringAsync(cacheKey, cancellationToken);
            if (cachedData != null)
            {
                otpData = JsonSerializer.Deserialize<OtpData>(cachedData);
            }
        }
        else
        {
            // Fallback: Get from static dictionary
            InMemoryOtpStore.Store.TryGetValue(cacheKey, out otpData);
        }

        if (otpData == null)
            return false;

        // Check if expired
        if (DateTime.UtcNow > otpData.ExpiresAt)
        {
            // Remove expired OTP
            if (_cache != null)
                await _cache.RemoveAsync(cacheKey, cancellationToken);
            else
                InMemoryOtpStore.Store.Remove(cacheKey);
            
            return false;
        }

        // Check if too many attempts
        if (otpData.Attempts >= 3)
            return false;

        // Validate OTP
        if (otpData.Code == otpCode)
        {
            // Remove OTP after successful validation
            if (_cache != null)
                await _cache.RemoveAsync(cacheKey, cancellationToken);
            else
                InMemoryOtpStore.Store.Remove(cacheKey);
            
            return true;
        }

        // Increment attempts
        otpData.Attempts++;
        
        if (_cache != null)
        {
            var options = new DistributedCacheEntryOptions
            {
                AbsoluteExpirationRelativeToNow = TimeSpan.FromMinutes(_otpExpirationMinutes)
            };
            await _cache.SetStringAsync(
                cacheKey,
                JsonSerializer.Serialize(otpData),
                options,
                cancellationToken);
        }

        return false;
    }

    public async Task<bool> SendOtpSmsAsync(string phoneNumber, string otpCode, CancellationToken cancellationToken = default)
    {
        // TODO: Integrate with SMS provider (Twilio, AWS SNS, etc.)
        // For now, just log the OTP (development only)
        Console.WriteLine($"[OTP] Phone: {phoneNumber}, Code: {otpCode}");
        
        // In production, implement actual SMS sending:
        // var smsProvider = configuration["Sms:Provider"];
        // if (smsProvider == "Twilio")
        // {
        //     await SendViaTwilio(phoneNumber, otpCode);
        // }
        
        return await Task.FromResult(true);
    }

    private class OtpData
    {
        public string Code { get; set; } = string.Empty;
        public DateTime ExpiresAt { get; set; }
        public int Attempts { get; set; }
    }

    // Fallback in-memory store for development (not for production)
    private static class InMemoryOtpStore
    {
        public static Dictionary<string, OtpData> Store { get; } = new();
    }
}
