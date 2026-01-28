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
