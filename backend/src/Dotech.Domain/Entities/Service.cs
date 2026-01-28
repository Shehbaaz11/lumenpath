using Dotech.Domain.Common;
using Dotech.Domain.Enums;

namespace Dotech.Domain.Entities;

public class Category : BaseEntity
{
    public string Name { get; set; } = string.Empty;
    public string? NameAr { get; set; }
    public string? Description { get; set; }
    public string? DescriptionAr { get; set; }
    public string? IconUrl { get; set; }
    public int DisplayOrder { get; set; } = 0;
    public bool IsActive { get; set; } = true;

    // Navigation properties
    public virtual ICollection<Service> Services { get; set; } = new List<Service>();
    public virtual ICollection<ProviderCategory> ProviderCategories { get; set; } = new List<ProviderCategory>();
    public virtual ICollection<CommissionRule> CommissionRules { get; set; } = new List<CommissionRule>();
}

public class Service : BaseEntity
{
    public int ProviderId { get; set; }
    public int CategoryId { get; set; }
    public string Name { get; set; } = string.Empty;
    public string? NameAr { get; set; }
    public string? Description { get; set; }
    public string? DescriptionAr { get; set; }
    public PricingType PricingType { get; set; }
    public decimal BasePrice { get; set; }
    public decimal? MinimumCharge { get; set; }
    public string Currency { get; set; } = "QAR";
    public bool IsActive { get; set; } = true;

    // Navigation properties
   public virtual Provider? Provider { get; set; } // null! hata kar ? lagayein
   public virtual Category? Category { get; set; }
    public virtual ICollection<Booking> Bookings { get; set; } = new List<Booking>();
}

public class ProviderCategory
{
    public int ProviderId { get; set; }
    public int CategoryId { get; set; }
    public DateTime AddedAt { get; set; } = DateTime.UtcNow;

    // Navigation properties
    public virtual Provider Provider { get; set; } = null!;
    public virtual Category Category { get; set; } = null!;
}
