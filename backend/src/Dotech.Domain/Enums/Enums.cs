namespace Dotech.Domain.Enums;

public enum BookingStatus
{
    Requested,
    Accepted,
    InProgress,
    Completed,
    Cancelled,
    Refunded
}

public enum PaymentStatus
{
    Pending,
    Completed,
    Failed,
    Refunded
}

public enum ProviderStatus
{
    PendingVerification,
    Approved,
    Rejected,
    Suspended
}

public enum PricingType
{
    Hourly,
    Fixed
}

public enum NotificationStatus
{
    Pending,
    Sent,
    Failed
}

public enum PayoutStatus
{
    Pending,
    Completed,
    Failed
}
