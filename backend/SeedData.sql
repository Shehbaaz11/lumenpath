-- Insert seed data for DOTECH database
USE [DoTechDb];
GO

PRINT 'Inserting seed data...';

-- Insert Categories
IF NOT EXISTS (SELECT * FROM [Categories])
BEGIN
    SET IDENTITY_INSERT [Categories] ON;
    INSERT INTO [Categories] ([Id], [Name], [NameAr], [Description], [DescriptionAr], [IconUrl], [DisplayOrder], [IsActive], [CreatedAt], [UpdatedAt], [CreatedBy], [UpdatedBy], [IsDeleted], [DeletedAt])
    VALUES 
        (1, 'Cleaning', 'تنظيف', 'Home and Office Cleaning Services', 'خدمات تنظيف المنازل والمكاتب', 'broom', 1, 1, GETUTCDATE(), GETUTCDATE(), NULL, NULL, 0, NULL),
        (2, 'AC Services', 'خدمات التكييف', 'Air Conditioning Repair and Maintenance', 'إصلاح وصيانة مكيفات الهواء', 'snowflake', 2, 1, GETUTCDATE(), GETUTCDATE(), NULL, NULL, 0, NULL),
        (3, 'Pest Control', 'مكافحة الآفات', 'Professional Pest Control Services', 'خدمات مكافحة الآفات المهنية', 'bug', 3, 1, GETUTCDATE(), GETUTCDATE(), NULL, NULL, 0, NULL),
        (4, 'Plumbing', 'السباكة', 'Plumbing and Water Services', 'خدمات السباكة والمياه', 'wrench', 4, 1, GETUTCDATE(), GETUTCDATE(), NULL, NULL, 0, NULL),
        (5, 'Electrical', 'الكهرباء', 'Electrical Repair and Installation', 'إصلاح وتركيب الكهرباء', 'bolt', 5, 1, GETUTCDATE(), GETUTCDATE(), NULL, NULL, 0, NULL);
    SET IDENTITY_INSERT [Categories] OFF;
    PRINT '✓ 5 categories inserted';
END
ELSE PRINT '✓ Categories already exist';
GO

-- Insert Providers
IF NOT EXISTS (SELECT * FROM [Providers])
BEGIN
    SET IDENTITY_INSERT [Providers] ON;
    INSERT INTO [Providers] ([Id], [UserId], [CompanyName], [ContactPerson], [ContactEmail], [ContactPhone], [LicenseNumber], [TaxNumber], [AverageRating], [TotalReviews], [CompletionRate], [Status], [VerificationStatus], [CreatedAt], [UpdatedAt], [CreatedBy], [UpdatedBy], [IsDeleted], [DeletedAt])
    VALUES 
        (1, NULL, 'Qatar Clean Services', 'Ali Rahman', 'ali@qatarclean.com', '+974 4444 1234', 'QCS-2024-001', 'TAX-001', 4.80, 156, 95.50, 'Active', 'Verified', GETUTCDATE(), GETUTCDATE(), NULL, NULL, 0, NULL),
        (2, NULL, 'Cool Air Qatar', 'Mohammed Hassan', 'info@coolairqatar.com', '+974 4444 2345', 'CAQ-2024-002', 'TAX-002', 4.90, 203, 97.20, 'Active', 'Verified', GETUTCDATE(), GETUTCDATE(), NULL, NULL, 0, NULL),
        (3, NULL, 'Pest Free Qatar', 'Ahmed Al-Thani', 'contact@pestfreeqatar.com', '+974 4444 3456', 'PFQ-2024-003', 'TAX-003', 4.70, 98, 93.80, 'Active', 'Verified', GETUTCDATE(), GETUTCDATE(), NULL, NULL, 0, NULL);
    SET IDENTITY_INSERT [Providers] OFF;
    PRINT '✓ 3 providers inserted';
END
ELSE PRINT '✓ Providers already exist';
GO

-- Insert Services
IF NOT EXISTS (SELECT * FROM [Services])
BEGIN
    SET IDENTITY_INSERT [Services] ON;
    INSERT INTO [Services] ([Id], [ProviderId], [CategoryId], [Name], [NameAr], [Description], [DescriptionAr], [PricingType], [BasePrice], [MinimumCharge], [Currency], [IsActive], [CreatedAt], [UpdatedAt], [CreatedBy], [UpdatedBy], [IsDeleted], [DeletedAt])
    VALUES 
        (1, 1, 1, 'Deep Home Cleaning', 'تنظيف عميق للمنزل', 'Complete deep cleaning of your home including all rooms, kitchen, and bathrooms', 'تنظيف عميق كامل لمنزلك بما في ذلك جميع الغرف والمطبخ والحمامات', 'Fixed', 250.00, 250.00, 'QAR', 1, GETUTCDATE(), GETUTCDATE(), NULL, NULL, 0, NULL),
        (2, 2, 2, 'AC Maintenance & Repair', 'صيانة وإصلاح المكيفات', 'Professional AC servicing, cleaning, and repair by certified technicians', 'صيانة وتنظيف وإصلاح احترافي للمكيفات من قبل فنيين معتمدين', 'Hourly', 150.00, 150.00, 'QAR', 1, GETUTCDATE(), GETUTCDATE(), NULL, NULL, 0, NULL),
        (3, 3, 3, 'Pest Control Treatment', 'علاج مكافحة الآفات', 'Complete pest elimination service with eco-friendly solutions', 'خدمة القضاء الكامل على الآفات بحلول صديقة للبيئة', 'Fixed', 200.00, 200.00, 'QAR', 1, GETUTCDATE(), GETUTCDATE(), NULL, NULL, 0, NULL),
        (4, 1, 1, 'Office Cleaning', 'تنظيف المكاتب', 'Professional office cleaning and sanitization services', 'خدمات تنظيف وتعقيم المكاتب المهنية', 'Fixed', 180.00, 180.00, 'QAR', 1, GETUTCDATE(), GETUTCDATE(), NULL, NULL, 0, NULL),
        (5, 2, 2, 'AC Installation', 'تركيب المكيفات', 'New AC unit installation with warranty', 'تركيب وحدة مكيف جديدة مع الضمان', 'Fixed', 500.00, 500.00, 'QAR', 1, GETUTCDATE(), GETUTCDATE(), NULL, NULL, 0, NULL);
    SET IDENTITY_INSERT [Services] OFF;
    PRINT '✓ 5 services inserted';
END
ELSE PRINT '✓ Services already exist';
GO

PRINT '';
PRINT '============================================';
PRINT 'SEED DATA INSERTED SUCCESSFULLY!';
PRINT '============================================';
PRINT '';
PRINT 'Data Summary:';
PRINT '  ✓ 5 Categories';
PRINT '  ✓ 3 Providers';
PRINT '  ✓ 5 Services';
PRINT '';
GO
