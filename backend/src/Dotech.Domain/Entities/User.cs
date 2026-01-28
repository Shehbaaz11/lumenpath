using Dotech.Domain.Common;

namespace Dotech.Domain.Entities;

public class User : BaseEntity
{
    public string PhoneNumber { get; set; } = string.Empty;
    public string PhoneCountryCode { get; set; } = "+974";
    public string? Email { get; set; }
    public string FullName { get; set; } = string.Empty;
    public string? ProfilePhotoUrl { get; set; }
    public string LanguagePreference { get; set; } = "en"; // en, ar
    public bool IsActive { get; set; } = true;
    public DateTime? LastLoginAt { get; set; }
    public string? FcmToken { get; set; } // Firebase Cloud Messaging token

    // Navigation properties
    public virtual ICollection<UserRole> UserRoles { get; set; } = new List<UserRole>();
    public virtual Provider? Provider { get; set; }
    public virtual ICollection<Address> Addresses { get; set; } = new List<Address>();
    public virtual ICollection<Booking> BookingsAsCustomer { get; set; } = new List<Booking>();
    public virtual ICollection<Review> Reviews { get; set; } = new List<Review>();
    public virtual ICollection<Notification> Notifications { get; set; } = new List<Notification>();
    public virtual ICollection<RefreshToken> RefreshTokens { get; set; } = new List<RefreshToken>();
}
