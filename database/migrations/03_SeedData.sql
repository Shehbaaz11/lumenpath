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
