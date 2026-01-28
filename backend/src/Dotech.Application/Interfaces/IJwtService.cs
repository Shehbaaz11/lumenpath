using Dotech.Domain.Entities;

namespace Dotech.Application.Interfaces;

public interface IJwtService
{
    string GenerateAccessToken(User user, IEnumerable<string> roles);
    string GenerateRefreshToken();
    int? ValidateToken(string token);
}
