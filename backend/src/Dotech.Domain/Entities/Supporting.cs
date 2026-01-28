using Dotech.Domain.Common;
using Dotech.Domain.Enums;

namespace Dotech.Domain.Entities;

public class ProviderAvailability : BaseEntity
{
    public int ProviderId { get; set; }
    public int DayOfWeek { get; set; } // 0 = Sunday, 6 = Saturday
    public TimeSpan StartTime { get; set; }
    public TimeSpan EndTime { get; set; }
    public bool IsAvailable { get; set; } = true;

    // Navigation properties
    public virtual Provider Provider { get; set; } = null!;
}

public class ProviderUnavailableDate : BaseEntity
{
    public int ProviderId { get; set; }
    public DateTime UnavailableDate { get; set; }
    public string? Reason { get; set; }

    // Navigation properties
    public virtual Provider Provider { get; set; } = null!;
}

public class PortfolioPhoto : BaseEntity
{
    public int ProviderId { get; set; }
    public string PhotoUrl { get; set; } = string.Empty;
    public string? Caption { get; set; }
    public int DisplayOrder { get; set; } = 0;

    // Navigation properties
    public virtual Provider Provider { get; set; } = null!;
}

public class Notification : BaseEntity
{
    public int UserId { get; set; }
    public string Title { get; set; } = string.Empty;
    public string? TitleAr { get; set; }
    public string Body { get; set; } = string.Empty;
    public string? BodyAr { get; set; }
    public string Type { get; set; } = string.Empty; // BookingRequest, BookingAccepted, etc.
    public string? EntityType { get; set; } // Booking, Payment, etc.
    public int? EntityId { get; set; }
    public NotificationStatus Status { get; set; } = NotificationStatus.Pending;
    public DateTime? SentAt { get; set; }
    public string? FailureReason { get; set; }
    public int RetryCount { get; set; } = 0;

    // Navigation properties
    public virtual User User { get; set; } = null!;
}

public class AuditLog
{
    public long Id { get; set; }
    public DateTime Timestamp { get; set; } = DateTime.UtcNow;
    public int? UserId { get; set; }
    public string Action { get; set; } = string.Empty;
    public string? EntityType { get; set; }
    public int? EntityId { get; set; }
    public string? OldValue { get; set; }
    public string? NewValue { get; set; }
    public string? IpAddress { get; set; }
    public string? UserAgent { get; set; }

    // Navigation properties
    public virtual User? User { get; set; }
}
