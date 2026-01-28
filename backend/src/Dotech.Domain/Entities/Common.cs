using Dotech.Domain.Common;

namespace Dotech.Domain.Entities;

public class Address : BaseEntity
{
    public int UserId { get; set; }
    public string? Label { get; set; } // Home, Office, etc.
    public string StreetAddress { get; set; } = string.Empty;
    public string? BuildingName { get; set; }
    public string? ApartmentNumber { get; set; }
    public string? Landmark { get; set; }
    public string City { get; set; } = "Doha";
    public string Country { get; set; } = "Qatar";
    public decimal? Latitude { get; set; }
    public decimal? Longitude { get; set; }
    public bool IsDefault { get; set; } = false;

    // Navigation properties
    public virtual User User { get; set; } = null!;
    public virtual ICollection<Booking> Bookings { get; set; } = new List<Booking>();
}

public class Review : BaseEntity
{
    public int BookingId { get; set; }
    public int CustomerId { get; set; }
    public int ProviderId { get; set; }
    public int Rating { get; set; } // 1-5
    public string? Comment { get; set; }
    public string? PhotoUrls { get; set; } // JSON array

    // Navigation properties
    public virtual Booking Booking { get; set; } = null!;
    public virtual User Customer { get; set; } = null!;
    public virtual Provider Provider { get; set; } = null!;
}

public class BookingStatusHistory
{
    public int Id { get; set; }
    public int BookingId { get; set; }
    public string? OldStatus { get; set; }
    public string NewStatus { get; set; } = string.Empty;
    public int? ChangedBy { get; set; }
    public DateTime ChangedAt { get; set; } = DateTime.UtcNow;
    public string? Notes { get; set; }

    // Navigation properties
    public virtual Booking Booking { get; set; } = null!;
}

public class RefreshToken
{
    public int Id { get; set; }
    public int UserId { get; set; }
    public string Token { get; set; } = string.Empty;
    public DateTime ExpiresAt { get; set; }
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    public DateTime? RevokedAt { get; set; }
    public bool IsRevoked { get; set; } = false;

    // Navigation properties
    public virtual User User { get; set; } = null!;
}
