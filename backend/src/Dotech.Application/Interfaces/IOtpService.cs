namespace Dotech.Application.Interfaces;

public interface IOtpService
{
    Task<string> GenerateOtpAsync(string phoneNumber, CancellationToken cancellationToken = default);
    Task<bool> ValidateOtpAsync(string phoneNumber, string otpCode, CancellationToken cancellationToken = default);
    Task<bool> SendOtpSmsAsync(string phoneNumber, string otpCode, CancellationToken cancellationToken = default);
}
