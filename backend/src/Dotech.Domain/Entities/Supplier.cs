using Dotech.Domain.Common;

namespace Dotech.Domain.Entities;

public class Supplier : BaseEntity
{
    public string Company { get; set; } = string.Empty;
    public string Contact { get; set; } = string.Empty;
    public string Email { get; set; } = string.Empty;
    public string Phone { get; set; } = string.Empty;
    public string Services { get; set; } = string.Empty; // Service category
    public string? Address { get; set; }
    public string Status { get; set; } = "Active"; // Active or Inactive
}
