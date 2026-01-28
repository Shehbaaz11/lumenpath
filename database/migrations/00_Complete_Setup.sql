-- =============================================
-- DOTECH Database - Complete Setup Script
-- Execute this entire script in SQL Server Management Studio
-- Server: 162.55.212.193,1416
-- =============================================

-- Step 1: Create Database
USE master;
GO

IF NOT EXISTS (SELECT name FROM sys.databases WHERE name = 'DOTECH')
BEGIN
    CREATE DATABASE DOTECH;
    PRINT 'Database DOTECH created successfully!';
END
ELSE
BEGIN
    PRINT 'Database DOTECH already exists.';
END
GO

-- Step 2: Switch to DOTECH database
USE DOTECH;
GO

PRINT 'Switched to DOTECH database. Starting table creation...';
GO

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
-- =============================================
-- DOTECH Database Schema - Index Creation
-- SQL Server 2019+
-- Version: 1.0
-- Purpose: Performance optimization indexes
-- =============================================

USE DotechDB;
GO

PRINT 'Creating performance indexes...';
GO

-- =============================================
-- USERS TABLE INDEXES
-- =============================================

-- Index for phone number lookups (authentication)
CREATE NONCLUSTERED INDEX IX_Users_PhoneNumber
ON Users(PhoneNumber)
INCLUDE (Id, FullName, IsActive, IsDeleted)
WHERE IsDeleted = 0;
GO

-- Index for email lookups
CREATE NONCLUSTERED INDEX IX_Users_Email
ON Users(Email)
WHERE Email IS NOT NULL AND IsDeleted = 0;
GO

-- Index for active users
CREATE NONCLUSTERED INDEX IX_Users_IsActive
ON Users(IsActive, IsDeleted)
INCLUDE (Id, PhoneNumber, FullName);
GO

-- =============================================
-- PROVIDERS TABLE INDEXES
-- =============================================

-- Index for provider verification status
CREATE NONCLUSTERED INDEX IX_Providers_VerificationStatus
ON Providers(VerificationStatus, IsDeleted)
INCLUDE (Id, UserId, CreatedAt)
WHERE IsDeleted = 0;
GO

-- Index for provider ratings (for sorting)
CREATE NONCLUSTERED INDEX IX_Providers_AverageRating
ON Providers(AverageRating DESC, TotalReviews DESC)
INCLUDE (Id, UserId, IsAvailable)
WHERE IsDeleted = 0 AND VerificationStatus = 'Approved';
GO

-- Index for available providers
CREATE NONCLUSTERED INDEX IX_Providers_IsAvailable
ON Providers(IsAvailable, VerificationStatus)
INCLUDE (Id, UserId, AverageRating)
WHERE IsDeleted = 0;
GO

-- =============================================
-- SERVICES TABLE INDEXES
-- =============================================

-- Index for service search by category
CREATE NONCLUSTERED INDEX IX_Services_CategoryId
ON Services(CategoryId, IsActive, IsDeleted)
INCLUDE (Id, ProviderId, Name, BasePrice, PricingType)
WHERE IsDeleted = 0;
GO

-- Index for provider's services
CREATE NONCLUSTERED INDEX IX_Services_ProviderId
ON Services(ProviderId, IsActive)
INCLUDE (Id, CategoryId, Name, BasePrice)
WHERE IsDeleted = 0;
GO

-- Index for active services
CREATE NONCLUSTERED INDEX IX_Services_IsActive
ON Services(IsActive, IsDeleted)
INCLUDE (Id, ProviderId, CategoryId, BasePrice);
GO

-- =============================================
-- BOOKINGS TABLE INDEXES
-- =============================================

-- Index for customer's bookings
CREATE NONCLUSTERED INDEX IX_Bookings_CustomerId
ON Bookings(CustomerId, Status, ScheduledDateTime DESC)
INCLUDE (Id, BookingReference, ProviderId, ServiceId, FinalPrice)
WHERE IsDeleted = 0;
GO

-- Index for provider's bookings
CREATE NONCLUSTERED INDEX IX_Bookings_ProviderId
ON Bookings(ProviderId, Status, ScheduledDateTime DESC)
INCLUDE (Id, BookingReference, CustomerId, ServiceId, FinalPrice)
WHERE IsDeleted = 0;
GO

-- Index for booking status queries
CREATE NONCLUSTERED INDEX IX_Bookings_Status
ON Bookings(Status, ScheduledDateTime DESC)
INCLUDE (Id, BookingReference, CustomerId, ProviderId, FinalPrice)
WHERE IsDeleted = 0;
GO

-- Index for booking reference lookups
CREATE NONCLUSTERED INDEX IX_Bookings_BookingReference
ON Bookings(BookingReference)
INCLUDE (Id, CustomerId, ProviderId, Status, ScheduledDateTime)
WHERE IsDeleted = 0;
GO

-- Index for scheduled bookings (for reminders, etc.)
CREATE NONCLUSTERED INDEX IX_Bookings_ScheduledDateTime
ON Bookings(ScheduledDateTime, Status)
INCLUDE (Id, CustomerId, ProviderId, ServiceId)
WHERE IsDeleted = 0;
GO

-- Index for completed bookings (for analytics)
CREATE NONCLUSTERED INDEX IX_Bookings_CompletedAt
ON Bookings(CompletedAt DESC, Status)
INCLUDE (Id, ProviderId, FinalPrice)
WHERE Status = 'Completed' AND IsDeleted = 0;
GO

-- =============================================
-- PAYMENTS TABLE INDEXES
-- =============================================

-- Index for booking payment lookups
CREATE NONCLUSTERED INDEX IX_Payments_BookingId
ON Payments(BookingId, Status)
INCLUDE (Id, Amount, PaymentMethod, PaidAt);
GO

-- Index for payment status queries
CREATE NONCLUSTERED INDEX IX_Payments_Status
ON Payments(Status, CreatedAt DESC)
INCLUDE (Id, BookingId, Amount, PaymentGateway);
GO

-- Index for gateway transaction lookups
CREATE NONCLUSTERED INDEX IX_Payments_GatewayTransactionId
ON Payments(GatewayTransactionId)
INCLUDE (Id, BookingId, Status, Amount)
WHERE GatewayTransactionId IS NOT NULL;
GO

-- Index for successful payments (for revenue analytics)
CREATE NONCLUSTERED INDEX IX_Payments_PaidAt
ON Payments(PaidAt DESC, Status)
INCLUDE (Id, BookingId, Amount)
WHERE Status = 'Completed';
GO

-- =============================================
-- COMMISSIONS TABLE INDEXES
-- =============================================

-- Index for booking commission lookup
CREATE NONCLUSTERED INDEX IX_Commissions_BookingId
ON Commissions(BookingId)
INCLUDE (CommissionAmount, ProviderPayout);
GO

-- Index for commission analytics
CREATE NONCLUSTERED INDEX IX_Commissions_CalculatedAt
ON Commissions(CalculatedAt DESC)
INCLUDE (BookingId, CommissionAmount, ProviderPayout);
GO

-- =============================================
-- PROVIDER_PAYOUTS TABLE INDEXES
-- =============================================

-- Index for provider payout history
CREATE NONCLUSTERED INDEX IX_ProviderPayouts_ProviderId
ON ProviderPayouts(ProviderId, CreatedAt DESC)
INCLUDE (Id, Amount, Status, ProcessedAt);
GO

-- Index for pending payouts
CREATE NONCLUSTERED INDEX IX_ProviderPayouts_Status
ON ProviderPayouts(Status, CreatedAt)
INCLUDE (Id, ProviderId, Amount)
WHERE Status = 'Pending';
GO

-- =============================================
-- REVIEWS TABLE INDEXES
-- =============================================

-- Index for provider reviews
CREATE NONCLUSTERED INDEX IX_Reviews_ProviderId
ON Reviews(ProviderId, CreatedAt DESC)
INCLUDE (Id, BookingId, CustomerId, Rating, Comment)
WHERE IsDeleted = 0;
GO

-- Index for customer reviews
CREATE NONCLUSTERED INDEX IX_Reviews_CustomerId
ON Reviews(CustomerId, CreatedAt DESC)
INCLUDE (Id, BookingId, ProviderId, Rating)
WHERE IsDeleted = 0;
GO

-- Index for booking review lookup
CREATE NONCLUSTERED INDEX IX_Reviews_BookingId
ON Reviews(BookingId)
INCLUDE (Rating, Comment, CreatedAt)
WHERE IsDeleted = 0;
GO

-- =============================================
-- ADDRESSES TABLE INDEXES
-- =============================================

-- Index for user addresses
CREATE NONCLUSTERED INDEX IX_Addresses_UserId
ON Addresses(UserId, IsDefault DESC)
INCLUDE (Id, Label, StreetAddress, Latitude, Longitude)
WHERE IsDeleted = 0;
GO

-- Index for geolocation queries (if using spatial queries)
CREATE NONCLUSTERED INDEX IX_Addresses_Location
ON Addresses(Latitude, Longitude)
INCLUDE (Id, UserId, StreetAddress)
WHERE IsDeleted = 0 AND Latitude IS NOT NULL AND Longitude IS NOT NULL;
GO

-- =============================================
-- PROVIDER_AVAILABILITY TABLE INDEXES
-- =============================================

-- Index for provider availability lookup
CREATE NONCLUSTERED INDEX IX_ProviderAvailability_ProviderId
ON ProviderAvailability(ProviderId, DayOfWeek, IsAvailable)
INCLUDE (StartTime, EndTime);
GO

-- =============================================
-- PROVIDER_UNAVAILABLE_DATES TABLE INDEXES
-- =============================================

-- Index for provider unavailable dates
CREATE NONCLUSTERED INDEX IX_ProviderUnavailableDates_ProviderId
ON ProviderUnavailableDates(ProviderId, UnavailableDate)
INCLUDE (Reason);
GO

-- Index for date range queries
CREATE NONCLUSTERED INDEX IX_ProviderUnavailableDates_Date
ON ProviderUnavailableDates(UnavailableDate, ProviderId);
GO

-- =============================================
-- NOTIFICATIONS TABLE INDEXES
-- =============================================

-- Index for user notifications
CREATE NONCLUSTERED INDEX IX_Notifications_UserId
ON Notifications(UserId, CreatedAt DESC)
INCLUDE (Id, Title, Body, Type, Status);
GO

-- Index for pending notifications (for processing)
CREATE NONCLUSTERED INDEX IX_Notifications_Status
ON Notifications(Status, CreatedAt)
INCLUDE (Id, UserId, Title, Body, RetryCount)
WHERE Status = 'Pending';
GO

-- Index for notification type queries
CREATE NONCLUSTERED INDEX IX_Notifications_Type
ON Notifications(Type, EntityId)
INCLUDE (UserId, Status, CreatedAt);
GO

-- =============================================
-- AUDIT_LOGS TABLE INDEXES
-- =============================================

-- Index for user audit trail
CREATE NONCLUSTERED INDEX IX_AuditLogs_UserId
ON AuditLogs(UserId, Timestamp DESC)
INCLUDE (Action, EntityType, EntityId);
GO

-- Index for entity audit trail
CREATE NONCLUSTERED INDEX IX_AuditLogs_Entity
ON AuditLogs(EntityType, EntityId, Timestamp DESC)
INCLUDE (UserId, Action, OldValue, NewValue);
GO

-- Index for action type queries
CREATE NONCLUSTERED INDEX IX_AuditLogs_Action
ON AuditLogs(Action, Timestamp DESC)
INCLUDE (UserId, EntityType, EntityId);
GO

-- Index for timestamp queries (for date range searches)
CREATE NONCLUSTERED INDEX IX_AuditLogs_Timestamp
ON AuditLogs(Timestamp DESC)
INCLUDE (UserId, Action, EntityType, EntityId);
GO

-- =============================================
-- CATEGORIES TABLE INDEXES
-- =============================================

-- Index for active categories
CREATE NONCLUSTERED INDEX IX_Categories_IsActive
ON Categories(IsActive, DisplayOrder)
INCLUDE (Id, Name, NameAr, IconUrl)
WHERE IsDeleted = 0;
GO

-- =============================================
-- REFRESH_TOKENS TABLE INDEXES
-- =============================================

-- Index for token lookups
CREATE NONCLUSTERED INDEX IX_RefreshTokens_Token
ON RefreshTokens(Token, IsRevoked)
INCLUDE (UserId, ExpiresAt)
WHERE IsRevoked = 0;
GO

-- Index for user's tokens
CREATE NONCLUSTERED INDEX IX_RefreshTokens_UserId
ON RefreshTokens(UserId, ExpiresAt DESC)
INCLUDE (Token, IsRevoked);
GO

-- =============================================
-- USER_ROLES TABLE INDEXES
-- =============================================

-- Index for role-based queries
CREATE NONCLUSTERED INDEX IX_UserRoles_RoleId
ON UserRoles(RoleId, UserId)
INCLUDE (AssignedAt);
GO

-- =============================================
-- PORTFOLIO_PHOTOS TABLE INDEXES
-- =============================================

-- Index for provider portfolio
CREATE NONCLUSTERED INDEX IX_PortfolioPhotos_ProviderId
ON PortfolioPhotos(ProviderId, DisplayOrder)
INCLUDE (PhotoUrl, Caption)
WHERE IsDeleted = 0;
GO

-- =============================================
-- COMMISSION_RULES TABLE INDEXES
-- =============================================

-- Index for active commission rules
CREATE NONCLUSTERED INDEX IX_CommissionRules_Active
ON CommissionRules(IsActive, EffectiveFrom DESC)
INCLUDE (CategoryId, CommissionPercentage, EffectiveTo)
WHERE IsActive = 1;
GO

-- Index for category-specific rules
CREATE NONCLUSTERED INDEX IX_CommissionRules_CategoryId
ON CommissionRules(CategoryId, EffectiveFrom DESC)
INCLUDE (CommissionPercentage, IsActive)
WHERE IsActive = 1;
GO

PRINT 'All indexes created successfully!';
GO

-- =============================================
-- STATISTICS UPDATE
-- =============================================

PRINT 'Updating statistics...';
GO

UPDATE STATISTICS Users;
UPDATE STATISTICS Providers;
UPDATE STATISTICS Services;
UPDATE STATISTICS Bookings;
UPDATE STATISTICS Payments;
UPDATE STATISTICS Reviews;
GO

PRINT 'Database optimization complete!';
GO
-- =============================================
-- DOTECH Database Schema - Seed Data
-- SQL Server 2019+
-- Version: 1.0
-- Purpose: Initial data for system setup
-- =============================================

USE DotechDB;
GO

PRINT 'Seeding initial data...';
GO

-- =============================================
-- 1. SEED ROLES
-- =============================================

SET IDENTITY_INSERT Roles ON;
GO

INSERT INTO Roles (Id, Name, Description, CreatedAt, UpdatedAt)
VALUES
    (1, 'Customer', 'Regular customer who books services', GETUTCDATE(), GETUTCDATE()),
    (2, 'Provider', 'Service provider who offers and completes services', GETUTCDATE(), GETUTCDATE()),
    (3, 'Admin', 'Platform administrator with management privileges', GETUTCDATE(), GETUTCDATE()),
    (4, 'SuperAdmin', 'Super administrator with full system access', GETUTCDATE(), GETUTCDATE());
GO

SET IDENTITY_INSERT Roles OFF;
GO

PRINT '✓ Roles seeded (4 roles)';
GO

-- =============================================
-- 2. SEED CATEGORIES
-- =============================================

SET IDENTITY_INSERT Categories ON;
GO

INSERT INTO Categories (Id, Name, NameAr, Description, DescriptionAr, DisplayOrder, IsActive, CreatedAt, UpdatedAt)
VALUES
    (1, 'Cleaning', 'تنظيف', 
     'Professional home and office cleaning services', 
     'خدمات تنظيف احترافية للمنازل والمكاتب',
     1, 1, GETUTCDATE(), GETUTCDATE()),
    
    (2, 'AC Maintenance', 'صيانة المكيفات',
     'Air conditioning installation, repair, and maintenance',
     'تركيب وإصلاح وصيانة أجهزة التكييف',
     2, 1, GETUTCDATE(), GETUTCDATE()),
    
    (3, 'Electrical', 'كهرباء',
     'Electrical installation, repair, and troubleshooting',
     'تركيب وإصلاح واستكشاف الأعطال الكهربائية',
     3, 1, GETUTCDATE(), GETUTCDATE()),
    
    (4, 'Plumbing', 'سباكة',
     'Plumbing installation, repair, and maintenance',
     'تركيب وإصلاح وصيانة السباكة',
     4, 1, GETUTCDATE(), GETUTCDATE());
GO

SET IDENTITY_INSERT Categories OFF;
GO

PRINT '✓ Categories seeded (4 categories)';
GO

-- =============================================
-- 3. SEED SYSTEM ADMIN USER
-- =============================================

SET IDENTITY_INSERT Users ON;
GO

INSERT INTO Users (Id, PhoneNumber, PhoneCountryCode, Email, FullName, LanguagePreference, IsActive, CreatedAt, UpdatedAt)
VALUES
    (1, '77777777', '+974', 'admin@dotech.qa', 'System Administrator', 'en', 1, GETUTCDATE(), GETUTCDATE());
GO

SET IDENTITY_INSERT Users OFF;
GO

-- Assign SuperAdmin role to system admin
INSERT INTO UserRoles (UserId, RoleId, AssignedAt)
VALUES (1, 4, GETUTCDATE());
GO

PRINT '✓ System admin user created (Phone: +974 77777777)';
GO

-- =============================================
-- 4. SEED COMMISSION RULES
-- =============================================

SET IDENTITY_INSERT CommissionRules ON;
GO

-- Global commission rule (15%)
INSERT INTO CommissionRules (Id, CategoryId, CommissionPercentage, EffectiveFrom, EffectiveTo, IsActive, CreatedAt, CreatedBy)
VALUES
    (1, NULL, 15.00, '2026-01-01', NULL, 1, GETUTCDATE(), 1);
GO

-- Category-specific rules (optional, currently same as global)
-- Uncomment and modify if you want different rates per category
/*
INSERT INTO CommissionRules (Id, CategoryId, CommissionPercentage, EffectiveFrom, EffectiveTo, IsActive, CreatedAt, CreatedBy)
VALUES
    (2, 1, 15.00, '2026-01-01', NULL, 1, GETUTCDATE(), 1), -- Cleaning
    (3, 2, 18.00, '2026-01-01', NULL, 1, GETUTCDATE(), 1), -- AC Maintenance (higher rate)
    (4, 3, 15.00, '2026-01-01', NULL, 1, GETUTCDATE(), 1), -- Electrical
    (5, 4, 15.00, '2026-01-01', NULL, 1, GETUTCDATE(), 1); -- Plumbing
*/

SET IDENTITY_INSERT CommissionRules OFF;
GO

PRINT '✓ Commission rules seeded (15% global rate)';
GO

-- =============================================
-- 5. SEED SAMPLE CUSTOMERS (Optional - for testing)
-- =============================================

-- Uncomment to add sample customers for testing
/*
SET IDENTITY_INSERT Users ON;
GO

INSERT INTO Users (Id, PhoneNumber, PhoneCountryCode, Email, FullName, LanguagePreference, IsActive, CreatedAt, UpdatedAt)
VALUES
    (2, '55551111', '+974', 'sarah@example.com', 'Sarah Al-Mansouri', 'en', 1, GETUTCDATE(), GETUTCDATE()),
    (3, '55552222', '+974', 'ahmed@example.com', 'Ahmed Khan', 'en', 1, GETUTCDATE(), GETUTCDATE()),
    (4, '55553333', '+974', 'fatima@example.com', 'Fatima Al-Thani', 'ar', 1, GETUTCDATE(), GETUTCDATE());
GO

SET IDENTITY_INSERT Users OFF;
GO

-- Assign Customer role
INSERT INTO UserRoles (UserId, RoleId, AssignedAt)
VALUES
    (2, 1, GETUTCDATE()),
    (3, 1, GETUTCDATE()),
    (4, 1, GETUTCDATE());
GO

PRINT '✓ Sample customers created (3 customers)';
GO
*/

-- =============================================
-- 6. SEED SAMPLE PROVIDERS (Optional - for testing)
-- =============================================

-- Uncomment to add sample providers for testing
/*
SET IDENTITY_INSERT Users ON;
GO

INSERT INTO Users (Id, PhoneNumber, PhoneCountryCode, Email, FullName, LanguagePreference, IsActive, CreatedAt, UpdatedAt)
VALUES
    (5, '66661111', '+974', 'mohammed@example.com', 'Mohammed Santos', 'en', 1, GETUTCDATE(), GETUTCDATE()),
    (6, '66662222', '+974', 'ali@example.com', 'Ali Al-Kuwari', 'ar', 1, GETUTCDATE(), GETUTCDATE());
GO

SET IDENTITY_INSERT Users OFF;
GO

-- Assign Provider role
INSERT INTO UserRoles (UserId, RoleId, AssignedAt)
VALUES
    (5, 2, GETUTCDATE()),
    (6, 2, GETUTCDATE());
GO

SET IDENTITY_INSERT Providers ON;
GO

INSERT INTO Providers (Id, UserId, Bio, BioAr, YearsOfExperience, VerificationStatus, AverageRating, TotalReviews, TotalJobsCompleted, CompletionRate, IsAvailable, CreatedAt, UpdatedAt)
VALUES
    (1, 5, 'Professional cleaner with 10 years of experience. Specialized in deep cleaning and sanitization.', 
        'منظف محترف مع 10 سنوات من الخبرة. متخصص في التنظيف العميق والتعقيم.',
        10, 'Approved', 4.80, 150, 200, 95.00, 1, GETUTCDATE(), GETUTCDATE()),
    
    (2, 6, 'Certified AC technician with expertise in all major brands. Fast and reliable service.',
        'فني تكييف معتمد مع خبرة في جميع العلامات التجارية الرئيسية. خدمة سريعة وموثوقة.',
        15, 'Approved', 4.90, 220, 250, 98.00, 1, GETUTCDATE(), GETUTCDATE());
GO

SET IDENTITY_INSERT Providers OFF;
GO

-- Link providers to categories
INSERT INTO ProviderCategories (ProviderId, CategoryId, AddedAt)
VALUES
    (1, 1, GETUTCDATE()), -- Mohammed - Cleaning
    (2, 2, GETUTCDATE()); -- Ali - AC Maintenance
GO

-- Add sample services
SET IDENTITY_INSERT Services ON;
GO

INSERT INTO Services (Id, ProviderId, CategoryId, Name, NameAr, Description, DescriptionAr, PricingType, BasePrice, MinimumCharge, Currency, IsActive, CreatedAt, UpdatedAt)
VALUES
    (1, 1, 1, 'Standard Home Cleaning', 'تنظيف منزلي قياسي',
        'Complete home cleaning including dusting, vacuuming, mopping, and bathroom cleaning.',
        'تنظيف منزلي كامل بما في ذلك إزالة الغبار والكنس والمسح وتنظيف الحمام.',
        'Hourly', 80.00, 160.00, 'QAR', 1, GETUTCDATE(), GETUTCDATE()),
    
    (2, 1, 1, 'Deep Cleaning', 'تنظيف عميق',
        'Intensive deep cleaning including kitchen appliances, windows, and hard-to-reach areas.',
        'تنظيف عميق مكثف بما في ذلك أجهزة المطبخ والنوافذ والمناطق التي يصعب الوصول إليها.',
        'Fixed', 300.00, NULL, 'QAR', 1, GETUTCDATE(), GETUTCDATE()),
    
    (3, 2, 2, 'AC Repair & Servicing', 'إصلاح وصيانة المكيفات',
        'Comprehensive AC repair and servicing for all types of air conditioners.',
        'إصلاح وصيانة شاملة لجميع أنواع أجهزة التكييف.',
        'Fixed', 150.00, NULL, 'QAR', 1, GETUTCDATE(), GETUTCDATE()),
    
    (4, 2, 2, 'AC Installation', 'تركيب المكيفات',
        'Professional installation of new air conditioning units.',
        'تركيب احترافي لوحدات تكييف جديدة.',
        'Fixed', 400.00, NULL, 'QAR', 1, GETUTCDATE(), GETUTCDATE());
GO

SET IDENTITY_INSERT Services OFF;
GO

-- Add provider availability (Monday to Saturday, 8 AM to 8 PM)
INSERT INTO ProviderAvailability (ProviderId, DayOfWeek, StartTime, EndTime, IsAvailable, CreatedAt, UpdatedAt)
VALUES
    -- Mohammed's availability
    (1, 0, '08:00:00', '20:00:00', 1, GETUTCDATE(), GETUTCDATE()), -- Sunday
    (1, 1, '08:00:00', '20:00:00', 1, GETUTCDATE(), GETUTCDATE()), -- Monday
    (1, 2, '08:00:00', '20:00:00', 1, GETUTCDATE(), GETUTCDATE()), -- Tuesday
    (1, 3, '08:00:00', '20:00:00', 1, GETUTCDATE(), GETUTCDATE()), -- Wednesday
    (1, 4, '08:00:00', '20:00:00', 1, GETUTCDATE(), GETUTCDATE()), -- Thursday
    (1, 5, '08:00:00', '14:00:00', 1, GETUTCDATE(), GETUTCDATE()), -- Friday (half day)
    (1, 6, '08:00:00', '20:00:00', 1, GETUTCDATE(), GETUTCDATE()), -- Saturday
    
    -- Ali's availability
    (2, 0, '08:00:00', '20:00:00', 1, GETUTCDATE(), GETUTCDATE()), -- Sunday
    (2, 1, '08:00:00', '20:00:00', 1, GETUTCDATE(), GETUTCDATE()), -- Monday
    (2, 2, '08:00:00', '20:00:00', 1, GETUTCDATE(), GETUTCDATE()), -- Tuesday
    (2, 3, '08:00:00', '20:00:00', 1, GETUTCDATE(), GETUTCDATE()), -- Wednesday
    (2, 4, '08:00:00', '20:00:00', 1, GETUTCDATE(), GETUTCDATE()), -- Thursday
    (2, 5, '08:00:00', '14:00:00', 1, GETUTCDATE(), GETUTCDATE()), -- Friday (half day)
    (2, 6, '08:00:00', '20:00:00', 1, GETUTCDATE(), GETUTCDATE()); -- Saturday
GO

PRINT '✓ Sample providers and services created (2 providers, 4 services)';
GO
*/

-- =============================================
-- 7. CREATE VIEWS FOR ANALYTICS
-- =============================================

-- View: Booking metrics
CREATE OR ALTER VIEW vw_BookingMetrics AS
SELECT
    COUNT(*) AS TotalBookings,
    COUNT(CASE WHEN Status = 'Completed' THEN 1 END) AS CompletedBookings,
    COUNT(CASE WHEN Status = 'Cancelled' THEN 1 END) AS CancelledBookings,
    COUNT(CASE WHEN Status IN ('Requested', 'Accepted', 'InProgress') THEN 1 END) AS ActiveBookings,
    CAST(COUNT(CASE WHEN Status = 'Completed' THEN 1 END) * 100.0 / NULLIF(COUNT(*), 0) AS DECIMAL(5,2)) AS CompletionRate,
    CAST(COUNT(CASE WHEN Status = 'Cancelled' THEN 1 END) * 100.0 / NULLIF(COUNT(*), 0) AS DECIMAL(5,2)) AS CancellationRate,
    SUM(CASE WHEN Status = 'Completed' THEN FinalPrice ELSE 0 END) AS TotalRevenue,
    AVG(CASE WHEN Status = 'Completed' THEN FinalPrice END) AS AverageOrderValue
FROM Bookings
WHERE IsDeleted = 0;
GO

-- View: Revenue by category
CREATE OR ALTER VIEW vw_RevenueByCategory AS
SELECT
    c.Id AS CategoryId,
    c.Name AS CategoryName,
    c.NameAr AS CategoryNameAr,
    COUNT(b.Id) AS TotalBookings,
    SUM(b.FinalPrice) AS TotalRevenue,
    AVG(b.FinalPrice) AS AverageOrderValue,
    SUM(com.CommissionAmount) AS TotalCommission,
    SUM(com.ProviderPayout) AS TotalProviderPayout
FROM Categories c
LEFT JOIN Services s ON c.Id = s.CategoryId
LEFT JOIN Bookings b ON s.Id = b.ServiceId AND b.Status = 'Completed' AND b.IsDeleted = 0
LEFT JOIN Commissions com ON b.Id = com.BookingId
WHERE c.IsDeleted = 0
GROUP BY c.Id, c.Name, c.NameAr;
GO

-- View: Provider performance
CREATE OR ALTER VIEW vw_ProviderPerformance AS
SELECT
    p.Id AS ProviderId,
    u.FullName AS ProviderName,
    u.PhoneNumber,
    p.AverageRating,
    p.TotalReviews,
    p.TotalJobsCompleted,
    p.CompletionRate,
    COUNT(b.Id) AS TotalBookings,
    SUM(CASE WHEN b.Status = 'Completed' THEN b.FinalPrice ELSE 0 END) AS TotalEarnings,
    SUM(CASE WHEN b.Status = 'Completed' THEN com.ProviderPayout ELSE 0 END) AS TotalPayout,
    SUM(CASE WHEN b.Status = 'Completed' THEN com.CommissionAmount ELSE 0 END) AS TotalCommissionPaid
FROM Providers p
INNER JOIN Users u ON p.UserId = u.Id
LEFT JOIN Bookings b ON p.Id = b.ProviderId AND b.IsDeleted = 0
LEFT JOIN Commissions com ON b.Id = com.BookingId
WHERE p.IsDeleted = 0 AND u.IsDeleted = 0
GROUP BY p.Id, u.FullName, u.PhoneNumber, p.AverageRating, p.TotalReviews, p.TotalJobsCompleted, p.CompletionRate;
GO

-- View: Daily booking trends (last 30 days)
CREATE OR ALTER VIEW vw_DailyBookingTrends AS
SELECT
    CAST(CreatedAt AS DATE) AS BookingDate,
    COUNT(*) AS TotalBookings,
    COUNT(CASE WHEN Status = 'Completed' THEN 1 END) AS CompletedBookings,
    SUM(CASE WHEN Status = 'Completed' THEN FinalPrice ELSE 0 END) AS DailyRevenue
FROM Bookings
WHERE IsDeleted = 0 AND CreatedAt >= DATEADD(DAY, -30, GETUTCDATE())
GROUP BY CAST(CreatedAt AS DATE);
GO

PRINT '✓ Analytics views created (4 views)';
GO

-- =============================================
-- 8. CREATE STORED PROCEDURES
-- =============================================

-- Procedure: Calculate provider average rating
CREATE OR ALTER PROCEDURE sp_UpdateProviderRating
    @ProviderId INT
AS
BEGIN
    SET NOCOUNT ON;
    
    DECLARE @AvgRating DECIMAL(3,2);
    DECLARE @TotalReviews INT;
    
    SELECT
        @AvgRating = AVG(CAST(Rating AS DECIMAL(3,2))),
        @TotalReviews = COUNT(*)
    FROM Reviews
    WHERE ProviderId = @ProviderId AND IsDeleted = 0;
    
    UPDATE Providers
    SET
        AverageRating = ISNULL(@AvgRating, 0.00),
        TotalReviews = ISNULL(@TotalReviews, 0),
        UpdatedAt = GETUTCDATE()
    WHERE Id = @ProviderId;
END;
GO

-- Procedure: Calculate commission for a booking
CREATE OR ALTER PROCEDURE sp_CalculateCommission
    @BookingId INT
AS
BEGIN
    SET NOCOUNT ON;
    
    DECLARE @BookingAmount DECIMAL(10,2);
    DECLARE @CategoryId INT;
    DECLARE @CommissionPercentage DECIMAL(5,2);
    DECLARE @CommissionAmount DECIMAL(10,2);
    DECLARE @ProviderPayout DECIMAL(10,2);
    
    -- Get booking details
    SELECT
        @BookingAmount = b.FinalPrice,
        @CategoryId = s.CategoryId
    FROM Bookings b
    INNER JOIN Services s ON b.ServiceId = s.Id
    WHERE b.Id = @BookingId;
    
    -- Get applicable commission rate (category-specific or global)
    SELECT TOP 1 @CommissionPercentage = CommissionPercentage
    FROM CommissionRules
    WHERE IsActive = 1
        AND (CategoryId = @CategoryId OR CategoryId IS NULL)
        AND EffectiveFrom <= CAST(GETUTCDATE() AS DATE)
        AND (EffectiveTo IS NULL OR EffectiveTo >= CAST(GETUTCDATE() AS DATE))
    ORDER BY CategoryId DESC; -- Category-specific takes precedence over global
    
    -- Calculate commission
    SET @CommissionAmount = @BookingAmount * (@CommissionPercentage / 100.0);
    SET @ProviderPayout = @BookingAmount - @CommissionAmount;
    
    -- Insert or update commission record
    IF EXISTS (SELECT 1 FROM Commissions WHERE BookingId = @BookingId)
    BEGIN
        UPDATE Commissions
        SET
            BookingAmount = @BookingAmount,
            CommissionPercentage = @CommissionPercentage,
            CommissionAmount = @CommissionAmount,
            ProviderPayout = @ProviderPayout,
            CalculatedAt = GETUTCDATE()
        WHERE BookingId = @BookingId;
    END
    ELSE
    BEGIN
        INSERT INTO Commissions (BookingId, BookingAmount, CommissionPercentage, CommissionAmount, ProviderPayout, CalculatedAt)
        VALUES (@BookingId, @BookingAmount, @CommissionPercentage, @CommissionAmount, @ProviderPayout, GETUTCDATE());
    END;
    
    -- Return commission details
    SELECT
        BookingId,
        BookingAmount,
        CommissionPercentage,
        CommissionAmount,
        ProviderPayout
    FROM Commissions
    WHERE BookingId = @BookingId;
END;
GO

-- Procedure: Generate booking reference
CREATE OR ALTER PROCEDURE sp_GenerateBookingReference
    @BookingReference NVARCHAR(20) OUTPUT
AS
BEGIN
    SET NOCOUNT ON;
    
    DECLARE @Year INT = YEAR(GETUTCDATE());
    DECLARE @NextId INT;
    
    SELECT @NextId = ISNULL(MAX(Id), 0) + 1 FROM Bookings;
    
    SET @BookingReference = 'DTK-' + CAST(@Year AS NVARCHAR(4)) + '-' + RIGHT('000000' + CAST(@NextId AS NVARCHAR(6)), 6);
END;
GO

PRINT '✓ Stored procedures created (3 procedures)';
GO

-- =============================================
-- 9. CREATE TRIGGERS
-- =============================================

-- Trigger: Update provider stats when booking is completed
CREATE OR ALTER TRIGGER trg_Bookings_AfterUpdate
ON Bookings
AFTER UPDATE
AS
BEGIN
    SET NOCOUNT ON;
    
    -- Update provider stats when booking is completed
    IF UPDATE(Status)
    BEGIN
        -- Update completion count and rate
        UPDATE p
        SET
            TotalJobsCompleted = (
                SELECT COUNT(*)
                FROM Bookings
                WHERE ProviderId = p.Id AND Status = 'Completed' AND IsDeleted = 0
            ),
            CompletionRate = (
                SELECT CAST(COUNT(CASE WHEN Status = 'Completed' THEN 1 END) * 100.0 / NULLIF(COUNT(*), 0) AS DECIMAL(5,2))
                FROM Bookings
                WHERE ProviderId = p.Id AND Status IN ('Completed', 'Cancelled') AND IsDeleted = 0
            ),
            UpdatedAt = GETUTCDATE()
        FROM Providers p
        INNER JOIN inserted i ON p.Id = i.ProviderId
        WHERE i.Status IN ('Completed', 'Cancelled');
    END;
END;
GO

-- Trigger: Log booking status changes
CREATE OR ALTER TRIGGER trg_Bookings_StatusHistory
ON Bookings
AFTER INSERT, UPDATE
AS
BEGIN
    SET NOCOUNT ON;
    
    IF UPDATE(Status) OR EXISTS (SELECT 1 FROM inserted)
    BEGIN
        INSERT INTO BookingStatusHistory (BookingId, OldStatus, NewStatus, ChangedBy, ChangedAt)
        SELECT
            i.Id,
            d.Status,
            i.Status,
            i.UpdatedBy,
            GETUTCDATE()
        FROM inserted i
        LEFT JOIN deleted d ON i.Id = d.Id
        WHERE i.Status != ISNULL(d.Status, '');
    END;
END;
GO

PRINT '✓ Triggers created (2 triggers)';
GO

-- =============================================
-- FINAL SUMMARY
-- =============================================

PRINT '';
PRINT '========================================';
PRINT 'DOTECH Database Seed Complete!';
PRINT '========================================';
PRINT '';
PRINT 'Summary:';
PRINT '  ✓ 4 Roles (Customer, Provider, Admin, SuperAdmin)';
PRINT '  ✓ 4 Service Categories (Cleaning, AC, Electrical, Plumbing)';
PRINT '  ✓ 1 System Admin User (Phone: +974 77777777)';
PRINT '  ✓ 1 Global Commission Rule (15%)';
PRINT '  ✓ 4 Analytics Views';
PRINT '  ✓ 3 Stored Procedures';
PRINT '  ✓ 2 Triggers';
PRINT '';
PRINT 'Next Steps:';
PRINT '  1. Uncomment sample data sections if you want test data';
PRINT '  2. Update system admin phone number and email';
PRINT '  3. Adjust commission rates if needed';
PRINT '  4. Begin backend API development';
PRINT '';
PRINT '========================================';
GO
