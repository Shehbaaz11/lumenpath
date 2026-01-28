using Dotech.Domain.Common;

namespace Dotech.Domain.Entities;

public class SystemUser : BaseEntity
{
    public string Name { get; set; } = string.Empty;
    public string Email { get; set; } = string.Empty;
    public string Role { get; set; } = string.Empty; // Super Admin, Admin, Manager, Support
    public string Status { get; set; } = "Active"; // Active or Inactive
}
