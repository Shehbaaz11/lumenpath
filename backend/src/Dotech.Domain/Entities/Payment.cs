using Dotech.Domain.Common;
using Dotech.Domain.Enums;

namespace Dotech.Domain.Entities;

public class Payment : BaseEntity
{
    public int BookingId { get; set; }
    public decimal Amount { get; set; }
    public string Currency { get; set; } = "QAR";
    public string? PaymentMethod { get; set; } // Card, ApplePay, GooglePay
    public string PaymentGateway { get; set; } = "Tap";
    public string? GatewayTransactionId { get; set; }
    public string? GatewayPaymentUrl { get; set; }
    public PaymentStatus Status { get; set; } = PaymentStatus.Pending;
    public DateTime? PaidAt { get; set; }
    public DateTime? RefundedAt { get; set; }
    public decimal? RefundAmount { get; set; }
    public string? RefundReason { get; set; }
    public string? FailureReason { get; set; }

    // Navigation properties
    public virtual Booking Booking { get; set; } = null!;
}

public class Commission : BaseEntity
{
    public int BookingId { get; set; }
    public decimal BookingAmount { get; set; }
    public decimal CommissionPercentage { get; set; } = 15.00m;
    public decimal CommissionAmount { get; set; }
    public decimal ProviderPayout { get; set; }
    public string Currency { get; set; } = "QAR";
    public DateTime CalculatedAt { get; set; } = DateTime.UtcNow;

    // Navigation properties
    public virtual Booking Booking { get; set; } = null!;
}

public class ProviderPayout : BaseEntity
{
    public int ProviderId { get; set; }
    public decimal Amount { get; set; }
    public string Currency { get; set; } = "QAR";
    public string PayoutMethod { get; set; } = "BankTransfer";
    public string BankAccountIBAN { get; set; } = string.Empty;
    public PayoutStatus Status { get; set; } = PayoutStatus.Pending;
    public DateTime? ProcessedAt { get; set; }
    public string? FailureReason { get; set; }
    public string? GatewayTransactionId { get; set; }
    public string? BookingIds { get; set; } // JSON array

    // Navigation properties
    public virtual Provider Provider { get; set; } = null!;
}

public class CommissionRule : BaseEntity
{
    public int? CategoryId { get; set; } // NULL = global rule
    public decimal CommissionPercentage { get; set; }
    public DateTime EffectiveFrom { get; set; }
    public DateTime? EffectiveTo { get; set; }
    public bool IsActive { get; set; } = true;

    // Navigation properties
    public virtual Category? Category { get; set; }
}
