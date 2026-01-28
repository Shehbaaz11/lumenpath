-- =============================================
-- DOTECH Database Schema - Table Creation
-- SQL Server 2019+
-- Version: 1.0
-- =============================================

USE master;
GO

-- Create database if not exists
IF NOT EXISTS (SELECT name FROM sys.databases WHERE name = 'DotechDB')
BEGIN
    CREATE DATABASE DotechDB;
END
GO

USE DotechDB;
GO

-- =============================================
-- 1. ROLES TABLE
-- =============================================
CREATE TABLE Roles (
    Id INT PRIMARY KEY IDENTITY(1,1),
    Name NVARCHAR(50) NOT NULL UNIQUE,
    Description NVARCHAR(500),
    CreatedAt DATETIME2 NOT NULL DEFAULT GETUTCDATE(),
    UpdatedAt DATETIME2 NOT NULL DEFAULT GETUTCDATE()
);
GO

-- =============================================
-- 2. USERS TABLE (Unified for all user types)
-- =============================================
CREATE TABLE Users (
    Id INT PRIMARY KEY IDENTITY(1,1),
    PhoneNumber NVARCHAR(20) NOT NULL UNIQUE,
    PhoneCountryCode NVARCHAR(5) NOT NULL DEFAULT '+974', -- Qatar
    Email NVARCHAR(255) NULL,
    FullName NVARCHAR(255) NOT NULL,
    ProfilePhotoUrl NVARCHAR(1000) NULL,
    LanguagePreference NVARCHAR(10) NOT NULL DEFAULT 'en', -- en, ar
    IsActive BIT NOT NULL DEFAULT 1,
    IsDeleted BIT NOT NULL DEFAULT 0,
    DeletedAt DATETIME2 NULL,
    LastLoginAt DATETIME2 NULL,
    FcmToken NVARCHAR(500) NULL, -- Firebase Cloud Messaging token
    CreatedAt DATETIME2 NOT NULL DEFAULT GETUTCDATE(),
    UpdatedAt DATETIME2 NOT NULL DEFAULT GETUTCDATE(),
    CreatedBy INT NULL,
    UpdatedBy INT NULL,
    
    CONSTRAINT CK_Users_PhoneNumber CHECK (PhoneNumber LIKE '[0-9]%'),
    CONSTRAINT CK_Users_Language CHECK (LanguagePreference IN ('en', 'ar'))
);
GO

-- =============================================
-- 3. USER_ROLES TABLE (Many-to-Many)
-- =============================================
CREATE TABLE UserRoles (
    UserId INT NOT NULL,
    RoleId INT NOT NULL,
    AssignedAt DATETIME2 NOT NULL DEFAULT GETUTCDATE(),
    AssignedBy INT NULL,
    
    PRIMARY KEY (UserId, RoleId),
    CONSTRAINT FK_UserRoles_Users FOREIGN KEY (UserId) REFERENCES Users(Id) ON DELETE CASCADE,
    CONSTRAINT FK_UserRoles_Roles FOREIGN KEY (RoleId) REFERENCES Roles(Id) ON DELETE CASCADE
);
GO

-- =============================================
-- 4. REFRESH_TOKENS TABLE
-- =============================================
CREATE TABLE RefreshTokens (
    Id INT PRIMARY KEY IDENTITY(1,1),
    UserId INT NOT NULL,
    Token NVARCHAR(500) NOT NULL UNIQUE,
    ExpiresAt DATETIME2 NOT NULL,
    CreatedAt DATETIME2 NOT NULL DEFAULT GETUTCDATE(),
    RevokedAt DATETIME2 NULL,
    IsRevoked BIT NOT NULL DEFAULT 0,
    
    CONSTRAINT FK_RefreshTokens_Users FOREIGN KEY (UserId) REFERENCES Users(Id) ON DELETE CASCADE
);
GO

-- =============================================
-- 5. CATEGORIES TABLE (Service Categories)
-- =============================================
CREATE TABLE Categories (
    Id INT PRIMARY KEY IDENTITY(1,1),
    Name NVARCHAR(100) NOT NULL,
    NameAr NVARCHAR(100) NULL, -- Arabic translation
    Description NVARCHAR(1000) NULL,
    DescriptionAr NVARCHAR(1000) NULL,
    IconUrl NVARCHAR(1000) NULL,
    DisplayOrder INT NOT NULL DEFAULT 0,
    IsActive BIT NOT NULL DEFAULT 1,
    IsDeleted BIT NOT NULL DEFAULT 0,
    DeletedAt DATETIME2 NULL,
    CreatedAt DATETIME2 NOT NULL DEFAULT GETUTCDATE(),
    UpdatedAt DATETIME2 NOT NULL DEFAULT GETUTCDATE(),
    CreatedBy INT NULL,
    UpdatedBy INT NULL
);
GO

-- =============================================
-- 6. PROVIDERS TABLE (Provider-specific data)
-- =============================================
CREATE TABLE Providers (
    Id INT PRIMARY KEY IDENTITY(1,1),
    UserId INT NOT NULL UNIQUE,
    Bio NVARCHAR(1000) NULL,
    BioAr NVARCHAR(1000) NULL,
    YearsOfExperience INT NULL,
    QatarIdNumber NVARCHAR(50) NULL,
    QatarIdFrontUrl NVARCHAR(1000) NULL,
    QatarIdBackUrl NVARCHAR(1000) NULL,
    CertificateUrls NVARCHAR(MAX) NULL, -- JSON array of certificate URLs
    ProofOfAddressUrl NVARCHAR(1000) NULL,
    BankAccountIBAN NVARCHAR(50) NULL,
    BankAccountName NVARCHAR(255) NULL,
    BankName NVARCHAR(255) NULL,
    VerificationStatus NVARCHAR(50) NOT NULL DEFAULT 'PendingVerification',
    VerificationNotes NVARCHAR(1000) NULL,
    VerifiedAt DATETIME2 NULL,
    VerifiedBy INT NULL,
    AverageRating DECIMAL(3,2) NULL DEFAULT 0.00,
    TotalReviews INT NOT NULL DEFAULT 0,
    TotalJobsCompleted INT NOT NULL DEFAULT 0,
    ResponseTimeMinutes INT NULL, -- Average response time
    CompletionRate DECIMAL(5,2) NULL DEFAULT 0.00, -- Percentage
    IsAvailable BIT NOT NULL DEFAULT 1,
    IsDeleted BIT NOT NULL DEFAULT 0,
    DeletedAt DATETIME2 NULL,
    CreatedAt DATETIME2 NOT NULL DEFAULT GETUTCDATE(),
    UpdatedAt DATETIME2 NOT NULL DEFAULT GETUTCDATE(),
    CreatedBy INT NULL,
    UpdatedBy INT NULL,
    
    CONSTRAINT FK_Providers_Users FOREIGN KEY (UserId) REFERENCES Users(Id) ON DELETE CASCADE,
    CONSTRAINT CK_Providers_VerificationStatus CHECK (VerificationStatus IN ('PendingVerification', 'Approved', 'Rejected', 'Suspended')),
    CONSTRAINT CK_Providers_AverageRating CHECK (AverageRating >= 0 AND AverageRating <= 5),
    CONSTRAINT CK_Providers_CompletionRate CHECK (CompletionRate >= 0 AND CompletionRate <= 100)
);
GO

-- =============================================
-- 7. PROVIDER_CATEGORIES TABLE (Provider's service categories)
-- =============================================
CREATE TABLE ProviderCategories (
    ProviderId INT NOT NULL,
    CategoryId INT NOT NULL,
    AddedAt DATETIME2 NOT NULL DEFAULT GETUTCDATE(),
    
    PRIMARY KEY (ProviderId, CategoryId),
    CONSTRAINT FK_ProviderCategories_Providers FOREIGN KEY (ProviderId) REFERENCES Providers(Id) ON DELETE CASCADE,
    CONSTRAINT FK_ProviderCategories_Categories FOREIGN KEY (CategoryId) REFERENCES Categories(Id) ON DELETE CASCADE
);
GO

-- =============================================
-- 8. SERVICES TABLE (Individual services offered by providers)
-- =============================================
CREATE TABLE Services (
    Id INT PRIMARY KEY IDENTITY(1,1),
    ProviderId INT NOT NULL,
    CategoryId INT NOT NULL,
    Name NVARCHAR(255) NOT NULL,
    NameAr NVARCHAR(255) NULL,
    Description NVARCHAR(2000) NULL,
    DescriptionAr NVARCHAR(2000) NULL,
    PricingType NVARCHAR(50) NOT NULL, -- 'Hourly', 'Fixed'
    BasePrice DECIMAL(10,2) NOT NULL,
    MinimumCharge DECIMAL(10,2) NULL,
    Currency NVARCHAR(10) NOT NULL DEFAULT 'QAR',
    IsActive BIT NOT NULL DEFAULT 1,
    IsDeleted BIT NOT NULL DEFAULT 0,
    DeletedAt DATETIME2 NULL,
    CreatedAt DATETIME2 NOT NULL DEFAULT GETUTCDATE(),
    UpdatedAt DATETIME2 NOT NULL DEFAULT GETUTCDATE(),
    CreatedBy INT NULL,
    UpdatedBy INT NULL,
    
    CONSTRAINT FK_Services_Providers FOREIGN KEY (ProviderId) REFERENCES Providers(Id) ON DELETE CASCADE,
    CONSTRAINT FK_Services_Categories FOREIGN KEY (CategoryId) REFERENCES Categories(Id),
    CONSTRAINT CK_Services_PricingType CHECK (PricingType IN ('Hourly', 'Fixed')),
    CONSTRAINT CK_Services_BasePrice CHECK (BasePrice >= 0),
    CONSTRAINT CK_Services_MinimumCharge CHECK (MinimumCharge IS NULL OR MinimumCharge >= 0)
);
GO

-- =============================================
-- 9. ADDRESSES TABLE (Customer saved addresses)
-- =============================================
CREATE TABLE Addresses (
    Id INT PRIMARY KEY IDENTITY(1,1),
    UserId INT NOT NULL,
    Label NVARCHAR(50) NULL, -- 'Home', 'Office', etc.
    StreetAddress NVARCHAR(500) NOT NULL,
    BuildingName NVARCHAR(255) NULL,
    ApartmentNumber NVARCHAR(50) NULL,
    Landmark NVARCHAR(255) NULL,
    City NVARCHAR(100) NOT NULL DEFAULT 'Doha',
    Country NVARCHAR(100) NOT NULL DEFAULT 'Qatar',
    Latitude DECIMAL(10,8) NULL,
    Longitude DECIMAL(11,8) NULL,
    IsDefault BIT NOT NULL DEFAULT 0,
    IsDeleted BIT NOT NULL DEFAULT 0,
    DeletedAt DATETIME2 NULL,
    CreatedAt DATETIME2 NOT NULL DEFAULT GETUTCDATE(),
    UpdatedAt DATETIME2 NOT NULL DEFAULT GETUTCDATE(),
    
    CONSTRAINT FK_Addresses_Users FOREIGN KEY (UserId) REFERENCES Users(Id) ON DELETE CASCADE,
    CONSTRAINT CK_Addresses_Latitude CHECK (Latitude IS NULL OR (Latitude >= -90 AND Latitude <= 90)),
    CONSTRAINT CK_Addresses_Longitude CHECK (Longitude IS NULL OR (Longitude >= -180 AND Longitude <= 180))
);
GO

-- =============================================
-- 10. BOOKINGS TABLE (Core booking entity)
-- =============================================
CREATE TABLE Bookings (
    Id INT PRIMARY KEY IDENTITY(1,1),
    BookingReference NVARCHAR(20) NOT NULL UNIQUE, -- e.g., 'DTK-2026-001234'
    CustomerId INT NOT NULL,
    ProviderId INT NOT NULL,
    ServiceId INT NOT NULL,
    AddressId INT NOT NULL,
    ScheduledDate DATE NOT NULL,
    ScheduledTime TIME NOT NULL,
    ScheduledDateTime AS CAST(CAST(ScheduledDate AS DATETIME) + CAST(ScheduledTime AS DATETIME) AS DATETIME2) PERSISTED,
    SpecialInstructions NVARCHAR(1000) NULL,
    Status NVARCHAR(50) NOT NULL DEFAULT 'Requested',
    BasePrice DECIMAL(10,2) NOT NULL,
    DistanceKm DECIMAL(6,2) NULL,
    DistanceMultiplier DECIMAL(4,2) NOT NULL DEFAULT 1.00,
    FinalPrice DECIMAL(10,2) NOT NULL,
    Currency NVARCHAR(10) NOT NULL DEFAULT 'QAR',
    CancellationReason NVARCHAR(1000) NULL,
    CancelledBy INT NULL,
    CancelledAt DATETIME2 NULL,
    CompletionPhotoUrl NVARCHAR(1000) NULL,
    CompletionNotes NVARCHAR(1000) NULL,
    CompletedAt DATETIME2 NULL,
    IsDeleted BIT NOT NULL DEFAULT 0,
    DeletedAt DATETIME2 NULL,
    CreatedAt DATETIME2 NOT NULL DEFAULT GETUTCDATE(),
    UpdatedAt DATETIME2 NOT NULL DEFAULT GETUTCDATE(),
    CreatedBy INT NULL,
    UpdatedBy INT NULL,
    
    CONSTRAINT FK_Bookings_Customers FOREIGN KEY (CustomerId) REFERENCES Users(Id),
    CONSTRAINT FK_Bookings_Providers FOREIGN KEY (ProviderId) REFERENCES Providers(Id),
    CONSTRAINT FK_Bookings_Services FOREIGN KEY (ServiceId) REFERENCES Services(Id),
    CONSTRAINT FK_Bookings_Addresses FOREIGN KEY (AddressId) REFERENCES Addresses(Id),
    CONSTRAINT CK_Bookings_Status CHECK (Status IN ('Requested', 'Accepted', 'InProgress', 'Completed', 'Cancelled', 'Refunded')),
    CONSTRAINT CK_Bookings_BasePrice CHECK (BasePrice >= 0),
    CONSTRAINT CK_Bookings_FinalPrice CHECK (FinalPrice >= 0),
    CONSTRAINT CK_Bookings_DistanceMultiplier CHECK (DistanceMultiplier >= 1.00)
);
GO

-- =============================================
-- 11. BOOKING_STATUS_HISTORY TABLE (Audit trail for status changes)
-- =============================================
CREATE TABLE BookingStatusHistory (
    Id INT PRIMARY KEY IDENTITY(1,1),
    BookingId INT NOT NULL,
    OldStatus NVARCHAR(50) NULL,
    NewStatus NVARCHAR(50) NOT NULL,
    ChangedBy INT NULL,
    ChangedAt DATETIME2 NOT NULL DEFAULT GETUTCDATE(),
    Notes NVARCHAR(1000) NULL,
    
    CONSTRAINT FK_BookingStatusHistory_Bookings FOREIGN KEY (BookingId) REFERENCES Bookings(Id) ON DELETE CASCADE
);
GO

-- =============================================
-- 12. PAYMENTS TABLE (Payment transactions)
-- =============================================
CREATE TABLE Payments (
    Id INT PRIMARY KEY IDENTITY(1,1),
    BookingId INT NOT NULL,
    Amount DECIMAL(10,2) NOT NULL,
    Currency NVARCHAR(10) NOT NULL DEFAULT 'QAR',
    PaymentMethod NVARCHAR(50) NULL, -- 'Card', 'ApplePay', 'GooglePay'
    PaymentGateway NVARCHAR(50) NOT NULL DEFAULT 'Tap', -- 'Tap', 'Checkout.com'
    GatewayTransactionId NVARCHAR(255) NULL,
    GatewayPaymentUrl NVARCHAR(1000) NULL,
    Status NVARCHAR(50) NOT NULL DEFAULT 'Pending',
    PaidAt DATETIME2 NULL,
    RefundedAt DATETIME2 NULL,
    RefundAmount DECIMAL(10,2) NULL,
    RefundReason NVARCHAR(1000) NULL,
    FailureReason NVARCHAR(1000) NULL,
    CreatedAt DATETIME2 NOT NULL DEFAULT GETUTCDATE(),
    UpdatedAt DATETIME2 NOT NULL DEFAULT GETUTCDATE(),
    
    CONSTRAINT FK_Payments_Bookings FOREIGN KEY (BookingId) REFERENCES Bookings(Id),
    CONSTRAINT CK_Payments_Status CHECK (Status IN ('Pending', 'Completed', 'Failed', 'Refunded')),
    CONSTRAINT CK_Payments_Amount CHECK (Amount >= 0),
    CONSTRAINT CK_Payments_RefundAmount CHECK (RefundAmount IS NULL OR RefundAmount >= 0)
);
GO

-- =============================================
-- 13. COMMISSIONS TABLE (Platform commission tracking)
-- =============================================
CREATE TABLE Commissions (
    Id INT PRIMARY KEY IDENTITY(1,1),
    BookingId INT NOT NULL,
    BookingAmount DECIMAL(10,2) NOT NULL,
    CommissionPercentage DECIMAL(5,2) NOT NULL DEFAULT 15.00,
    CommissionAmount DECIMAL(10,2) NOT NULL,
    ProviderPayout DECIMAL(10,2) NOT NULL,
    Currency NVARCHAR(10) NOT NULL DEFAULT 'QAR',
    CalculatedAt DATETIME2 NOT NULL DEFAULT GETUTCDATE(),
    
    CONSTRAINT FK_Commissions_Bookings FOREIGN KEY (BookingId) REFERENCES Bookings(Id),
    CONSTRAINT CK_Commissions_BookingAmount CHECK (BookingAmount >= 0),
    CONSTRAINT CK_Commissions_CommissionPercentage CHECK (CommissionPercentage >= 0 AND CommissionPercentage <= 100),
    CONSTRAINT CK_Commissions_CommissionAmount CHECK (CommissionAmount >= 0),
    CONSTRAINT CK_Commissions_ProviderPayout CHECK (ProviderPayout >= 0)
);
GO

-- =============================================
-- 14. PROVIDER_PAYOUTS TABLE (Payout transactions to providers)
-- =============================================
CREATE TABLE ProviderPayouts (
    Id INT PRIMARY KEY IDENTITY(1,1),
    ProviderId INT NOT NULL,
    Amount DECIMAL(10,2) NOT NULL,
    Currency NVARCHAR(10) NOT NULL DEFAULT 'QAR',
    PayoutMethod NVARCHAR(50) NOT NULL DEFAULT 'BankTransfer',
    BankAccountIBAN NVARCHAR(50) NOT NULL,
    Status NVARCHAR(50) NOT NULL DEFAULT 'Pending',
    ProcessedAt DATETIME2 NULL,
    FailureReason NVARCHAR(1000) NULL,
    GatewayTransactionId NVARCHAR(255) NULL,
    BookingIds NVARCHAR(MAX) NULL, -- JSON array of booking IDs included in this payout
    CreatedAt DATETIME2 NOT NULL DEFAULT GETUTCDATE(),
    UpdatedAt DATETIME2 NOT NULL DEFAULT GETUTCDATE(),
    
    CONSTRAINT FK_ProviderPayouts_Providers FOREIGN KEY (ProviderId) REFERENCES Providers(Id),
    CONSTRAINT CK_ProviderPayouts_Status CHECK (Status IN ('Pending', 'Completed', 'Failed')),
    CONSTRAINT CK_ProviderPayouts_Amount CHECK (Amount >= 0)
);
GO

-- =============================================
-- 15. REVIEWS TABLE (Customer ratings and reviews)
-- =============================================
CREATE TABLE Reviews (
    Id INT PRIMARY KEY IDENTITY(1,1),
    BookingId INT NOT NULL UNIQUE,
    CustomerId INT NOT NULL,
    ProviderId INT NOT NULL,
    Rating INT NOT NULL,
    Comment NVARCHAR(1000) NULL,
    PhotoUrls NVARCHAR(MAX) NULL, -- JSON array of photo URLs
    IsDeleted BIT NOT NULL DEFAULT 0,
    DeletedAt DATETIME2 NULL,
    CreatedAt DATETIME2 NOT NULL DEFAULT GETUTCDATE(),
    UpdatedAt DATETIME2 NOT NULL DEFAULT GETUTCDATE(),
    
    CONSTRAINT FK_Reviews_Bookings FOREIGN KEY (BookingId) REFERENCES Bookings(Id),
    CONSTRAINT FK_Reviews_Customers FOREIGN KEY (CustomerId) REFERENCES Users(Id),
    CONSTRAINT FK_Reviews_Providers FOREIGN KEY (ProviderId) REFERENCES Providers(Id),
    CONSTRAINT CK_Reviews_Rating CHECK (Rating >= 1 AND Rating <= 5)
);
GO

-- =============================================
-- 16. PROVIDER_AVAILABILITY TABLE (Provider working hours)
-- =============================================
CREATE TABLE ProviderAvailability (
    Id INT PRIMARY KEY IDENTITY(1,1),
    ProviderId INT NOT NULL,
    DayOfWeek INT NOT NULL, -- 0 = Sunday, 6 = Saturday
    StartTime TIME NOT NULL,
    EndTime TIME NOT NULL,
    IsAvailable BIT NOT NULL DEFAULT 1,
    CreatedAt DATETIME2 NOT NULL DEFAULT GETUTCDATE(),
    UpdatedAt DATETIME2 NOT NULL DEFAULT GETUTCDATE(),
    
    CONSTRAINT FK_ProviderAvailability_Providers FOREIGN KEY (ProviderId) REFERENCES Providers(Id) ON DELETE CASCADE,
    CONSTRAINT CK_ProviderAvailability_DayOfWeek CHECK (DayOfWeek >= 0 AND DayOfWeek <= 6),
    CONSTRAINT CK_ProviderAvailability_Times CHECK (EndTime > StartTime)
);
GO

-- =============================================
-- 17. PROVIDER_UNAVAILABLE_DATES TABLE (Specific dates provider is unavailable)
-- =============================================
CREATE TABLE ProviderUnavailableDates (
    Id INT PRIMARY KEY IDENTITY(1,1),
    ProviderId INT NOT NULL,
    UnavailableDate DATE NOT NULL,
    Reason NVARCHAR(500) NULL,
    CreatedAt DATETIME2 NOT NULL DEFAULT GETUTCDATE(),
    
    CONSTRAINT FK_ProviderUnavailableDates_Providers FOREIGN KEY (ProviderId) REFERENCES Providers(Id) ON DELETE CASCADE
);
GO

-- =============================================
-- 18. NOTIFICATIONS TABLE (Push notification queue)
-- =============================================
CREATE TABLE Notifications (
    Id INT PRIMARY KEY IDENTITY(1,1),
    UserId INT NOT NULL,
    Title NVARCHAR(255) NOT NULL,
    TitleAr NVARCHAR(255) NULL,
    Body NVARCHAR(1000) NOT NULL,
    BodyAr NVARCHAR(1000) NULL,
    Type NVARCHAR(50) NOT NULL, -- 'BookingRequest', 'BookingAccepted', 'PaymentConfirmed', etc.
    EntityType NVARCHAR(50) NULL, -- 'Booking', 'Payment', etc.
    EntityId INT NULL,
    Status NVARCHAR(50) NOT NULL DEFAULT 'Pending',
    SentAt DATETIME2 NULL,
    FailureReason NVARCHAR(1000) NULL,
    RetryCount INT NOT NULL DEFAULT 0,
    CreatedAt DATETIME2 NOT NULL DEFAULT GETUTCDATE(),
    
    CONSTRAINT FK_Notifications_Users FOREIGN KEY (UserId) REFERENCES Users(Id) ON DELETE CASCADE,
    CONSTRAINT CK_Notifications_Status CHECK (Status IN ('Pending', 'Sent', 'Failed'))
);
GO

-- =============================================
-- 19. AUDIT_LOGS TABLE (System-wide audit trail)
-- =============================================
CREATE TABLE AuditLogs (
    Id BIGINT PRIMARY KEY IDENTITY(1,1),
    Timestamp DATETIME2 NOT NULL DEFAULT GETUTCDATE(),
    UserId INT NULL,
    Action NVARCHAR(100) NOT NULL,
    EntityType NVARCHAR(50) NULL,
    EntityId INT NULL,
    OldValue NVARCHAR(MAX) NULL,
    NewValue NVARCHAR(MAX) NULL,
    IpAddress NVARCHAR(45) NULL,
    UserAgent NVARCHAR(500) NULL,
    
    CONSTRAINT FK_AuditLogs_Users FOREIGN KEY (UserId) REFERENCES Users(Id)
);
GO

-- =============================================
-- 20. COMMISSION_RULES TABLE (Platform commission configuration)
-- =============================================
CREATE TABLE CommissionRules (
    Id INT PRIMARY KEY IDENTITY(1,1),
    CategoryId INT NULL, -- NULL = global rule
    CommissionPercentage DECIMAL(5,2) NOT NULL,
    EffectiveFrom DATE NOT NULL,
    EffectiveTo DATE NULL,
    IsActive BIT NOT NULL DEFAULT 1,
    CreatedAt DATETIME2 NOT NULL DEFAULT GETUTCDATE(),
    CreatedBy INT NULL,
    
    CONSTRAINT FK_CommissionRules_Categories FOREIGN KEY (CategoryId) REFERENCES Categories(Id),
    CONSTRAINT CK_CommissionRules_Percentage CHECK (CommissionPercentage >= 0 AND CommissionPercentage <= 100)
);
GO

-- =============================================
-- 21. PORTFOLIO_PHOTOS TABLE (Provider portfolio images)
-- =============================================
CREATE TABLE PortfolioPhotos (
    Id INT PRIMARY KEY IDENTITY(1,1),
    ProviderId INT NOT NULL,
    PhotoUrl NVARCHAR(1000) NOT NULL,
    Caption NVARCHAR(500) NULL,
    DisplayOrder INT NOT NULL DEFAULT 0,
    IsDeleted BIT NOT NULL DEFAULT 0,
    DeletedAt DATETIME2 NULL,
    CreatedAt DATETIME2 NOT NULL DEFAULT GETUTCDATE(),
    
    CONSTRAINT FK_PortfolioPhotos_Providers FOREIGN KEY (ProviderId) REFERENCES Providers(Id) ON DELETE CASCADE
);
GO

PRINT 'All tables created successfully!';
GO
