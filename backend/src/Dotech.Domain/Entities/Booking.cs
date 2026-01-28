using Dotech.Domain.Common;
using Dotech.Domain.Enums;

namespace Dotech.Domain.Entities;

public class Booking : BaseEntity
{
    public string BookingReference { get; set; } = string.Empty;
    public int CustomerId { get; set; }
    public int ProviderId { get; set; }
    public int ServiceId { get; set; }
    public int AddressId { get; set; }
    public DateTime ScheduledDate { get; set; }
    public TimeSpan ScheduledTime { get; set; }
    public string? SpecialInstructions { get; set; }
    public BookingStatus Status { get; set; } = BookingStatus.Requested;
    public decimal BasePrice { get; set; }
    public decimal? DistanceKm { get; set; }
    public decimal DistanceMultiplier { get; set; } = 1.00m;
    public decimal FinalPrice { get; set; }
    public string Currency { get; set; } = "QAR";
    public string? CancellationReason { get; set; }
    public int? CancelledBy { get; set; }
    public DateTime? CancelledAt { get; set; }
    public string? CompletionPhotoUrl { get; set; }
    public string? CompletionNotes { get; set; }
    public DateTime? CompletedAt { get; set; }

    // Navigation properties
    public virtual User Customer { get; set; } = null!;
    public virtual Provider Provider { get; set; } = null!;
    public virtual Service Service { get; set; } = null!;
    public virtual Address Address { get; set; } = null!;
    public virtual Payment? Payment { get; set; }
    public virtual Commission? Commission { get; set; }
    public virtual Review? Review { get; set; }
    public virtual ICollection<BookingStatusHistory> StatusHistory { get; set; } = new List<BookingStatusHistory>();
}
