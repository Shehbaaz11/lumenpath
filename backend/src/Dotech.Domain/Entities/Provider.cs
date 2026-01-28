using Dotech.Domain.Common;
using Dotech.Domain.Enums;

namespace Dotech.Domain.Entities;

public class Provider : BaseEntity
{
    public int UserId { get; set; }
    public string? Bio { get; set; }
    public string? BioAr { get; set; }
    public int? YearsOfExperience { get; set; }
    public string? QatarIdNumber { get; set; }
    public string? QatarIdFrontUrl { get; set; }
    public string? QatarIdBackUrl { get; set; }
    public string? CertificateUrls { get; set; } // JSON array
    public string? ProofOfAddressUrl { get; set; }
    public string? BankAccountIBAN { get; set; }
    public string? BankAccountName { get; set; }
    public string? BankName { get; set; }
    public ProviderStatus VerificationStatus { get; set; } = ProviderStatus.PendingVerification;
    public string? VerificationNotes { get; set; }
    public DateTime? VerifiedAt { get; set; }
    public int? VerifiedBy { get; set; }
    public decimal AverageRating { get; set; } = 0.00m;
    public int TotalReviews { get; set; } = 0;
    public int TotalJobsCompleted { get; set; } = 0;
    public int? ResponseTimeMinutes { get; set; }
    public decimal CompletionRate { get; set; } = 0.00m;
    public bool IsAvailable { get; set; } = true;

    // Navigation properties
    public virtual User User { get; set; } = null!;
    public virtual ICollection<ProviderCategory> ProviderCategories { get; set; } = new List<ProviderCategory>();
    public virtual ICollection<Service> Services { get; set; } = new List<Service>();
    public virtual ICollection<Booking> Bookings { get; set; } = new List<Booking>();
    public virtual ICollection<Review> Reviews { get; set; } = new List<Review>();
    public virtual ICollection<ProviderAvailability> Availability { get; set; } = new List<ProviderAvailability>();
    public virtual ICollection<ProviderUnavailableDate> UnavailableDates { get; set; } = new List<ProviderUnavailableDate>();
    public virtual ICollection<PortfolioPhoto> PortfolioPhotos { get; set; } = new List<PortfolioPhoto>();
    public virtual ICollection<ProviderPayout> Payouts { get; set; } = new List<ProviderPayout>();
}
