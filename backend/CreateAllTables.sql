-- DOTECH Complete Database Schema
-- Creates all tables for the DOTECH application
-- Run this on: 162.55.212.193,1416 - Database: DoTechDB

USE [DoTechDB];
GO

PRINT '============================================';
PRINT 'Creating DOTECH Complete Database Schema';
PRINT '============================================';

-- Categories Table
IF NOT EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[Categories]') AND type in (N'U'))
BEGIN
    CREATE TABLE [dbo].[Categories] (
        [Id] INT IDENTITY(1,1) NOT NULL,
        [Name] NVARCHAR(100) NOT NULL,
        [NameAr] NVARCHAR(100) NULL,
        [Description] NVARCHAR(500) NULL,
        [Icon] NVARCHAR(50) NULL,
        [DisplayOrder] INT NOT NULL DEFAULT 0,
        [IsActive] BIT NOT NULL DEFAULT 1,
        [CreatedAt] DATETIME2(7) NOT NULL DEFAULT GETUTCDATE(),
        [UpdatedAt] DATETIME2(7) NULL,
        [IsDeleted] BIT NOT NULL DEFAULT 0,
        CONSTRAINT [PK_Categories] PRIMARY KEY CLUSTERED ([Id] ASC)
    );
    PRINT '✓ Categories table created';
END
ELSE PRINT '✓ Categories table already exists';
GO

-- Providers Table (renamed from Suppliers for consistency)
IF NOT EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[Providers]') AND type in (N'U'))
BEGIN
    CREATE TABLE [dbo].[Providers] (
        [Id] INT IDENTITY(1,1) NOT NULL,
        [UserId] INT NULL,
        [CompanyName] NVARCHAR(200) NOT NULL,
        [ContactPerson] NVARCHAR(100) NOT NULL,
        [Email] NVARCHAR(100) NOT NULL,
        [Phone] NVARCHAR(20) NOT NULL,
        [LicenseNumber] NVARCHAR(50) NULL,
        [TaxNumber] NVARCHAR(50) NULL,
        [Rating] DECIMAL(3,2) NULL DEFAULT 0,
        [TotalReviews] INT NOT NULL DEFAULT 0,
        [Status] NVARCHAR(20) NOT NULL DEFAULT 'Pending',
        [VerificationStatus] NVARCHAR(20) NOT NULL DEFAULT 'Pending',
        [CreatedAt] DATETIME2(7) NOT NULL DEFAULT GETUTCDATE(),
        [UpdatedAt] DATETIME2(7) NULL,
        [IsDeleted] BIT NOT NULL DEFAULT 0,
        CONSTRAINT [PK_Providers] PRIMARY KEY CLUSTERED ([Id] ASC)
    );
    PRINT '✓ Providers table created';
END
ELSE PRINT '✓ Providers table already exists';
GO

-- Services Table
IF NOT EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[Services]') AND type in (N'U'))
BEGIN
    CREATE TABLE [dbo].[Services] (
        [Id] INT IDENTITY(1,1) NOT NULL,
        [Name] NVARCHAR(200) NOT NULL,
        [NameAr] NVARCHAR(200) NULL,
        [Description] NVARCHAR(1000) NULL,
        [CategoryId] INT NOT NULL,
        [ProviderId] INT NOT NULL,
        [BasePrice] DECIMAL(18,2) NOT NULL,
        [PricingType] NVARCHAR(20) NOT NULL DEFAULT 'Fixed',
        [Duration] INT NULL,
        [IsActive] BIT NOT NULL DEFAULT 1,
        [CreatedAt] DATETIME2(7) NOT NULL DEFAULT GETUTCDATE(),
        [UpdatedAt] DATETIME2(7) NULL,
        [IsDeleted] BIT NOT NULL DEFAULT 0,
        CONSTRAINT [PK_Services] PRIMARY KEY CLUSTERED ([Id] ASC),
        CONSTRAINT [FK_Services_Categories] FOREIGN KEY ([CategoryId]) REFERENCES [dbo].[Categories]([Id]),
        CONSTRAINT [FK_Services_Providers] FOREIGN KEY ([ProviderId]) REFERENCES [dbo].[Providers]([Id])
    );
    PRINT '✓ Services table created';
END
ELSE PRINT '✓ Services table already exists';
GO

-- Addresses Table
IF NOT EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[Addresses]') AND type in (N'U'))
BEGIN
    CREATE TABLE [dbo].[Addresses] (
        [Id] INT IDENTITY(1,1) NOT NULL,
        [Street] NVARCHAR(200) NULL,
        [City] NVARCHAR(100) NULL,
        [State] NVARCHAR(100) NULL,
        [PostalCode] NVARCHAR(20) NULL,
        [Country] NVARCHAR(100) NULL,
        [Type] NVARCHAR(50) NULL,
        [CreatedAt] DATETIME2(7) NOT NULL DEFAULT GETUTCDATE(),
        [UpdatedAt] DATETIME2(7) NULL,
        [IsDeleted] BIT NOT NULL DEFAULT 0,
        CONSTRAINT [PK_Addresses] PRIMARY KEY CLUSTERED ([Id] ASC)
    );
    PRINT '✓ Addresses table created';
END
ELSE PRINT '✓ Addresses table already exists';
GO

-- Bookings Table
IF NOT EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[Bookings]') AND type in (N'U'))
BEGIN
    CREATE TABLE [dbo].[Bookings] (
        [Id] INT IDENTITY(1,1) NOT NULL,
        [BookingReference] NVARCHAR(50) NOT NULL,
        [CustomerId] INT NOT NULL,
        [ServiceId] INT NOT NULL,
        [ProviderId] INT NOT NULL,
        [ScheduledDate] DATETIME2(7) NOT NULL,
        [CompletedDate] DATETIME2(7) NULL,
        [Status] NVARCHAR(20) NOT NULL DEFAULT 'Pending',
        [FinalPrice] DECIMAL(18,2) NOT NULL,
        [PaymentStatus] NVARCHAR(20) NULL DEFAULT 'Pending',
        [Notes] NVARCHAR(1000) NULL,
        [AddressId] INT NULL,
        [CreatedAt] DATETIME2(7) NOT NULL DEFAULT GETUTCDATE(),
        [UpdatedAt] DATETIME2(7) NULL,
        [IsDeleted] BIT NOT NULL DEFAULT 0,
        CONSTRAINT [PK_Bookings] PRIMARY KEY CLUSTERED ([Id] ASC),
        CONSTRAINT [FK_Bookings_Customers] FOREIGN KEY ([CustomerId]) REFERENCES [dbo].[Customers]([Id]),
        CONSTRAINT [FK_Bookings_Services] FOREIGN KEY ([ServiceId]) REFERENCES [dbo].[Services]([Id]),
        CONSTRAINT [FK_Bookings_Providers] FOREIGN KEY ([ProviderId]) REFERENCES [dbo].[Providers]([Id]),
        CONSTRAINT [FK_Bookings_Addresses] FOREIGN KEY ([AddressId]) REFERENCES [dbo].[Addresses]([Id])
    );
    PRINT '✓ Bookings table created';
END
ELSE PRINT '✓ Bookings table already exists';
GO

-- Insert Sample Data
PRINT '';
PRINT 'Inserting sample data...';

-- Sample Categories
IF NOT EXISTS (SELECT * FROM [dbo].[Categories])
BEGIN
    INSERT INTO [dbo].[Categories] ([Name], [NameAr], [Description], [Icon], [DisplayOrder], [IsActive])
    VALUES 
        ('Cleaning', 'تنظيف', 'Home and Office Cleaning Services', 'broom', 1, 1),
        ('AC Services', 'خدمات التكييف', 'Air Conditioning Repair and Maintenance', 'snowflake', 2, 1),
        ('Pest Control', 'مكافحة الآفات', 'Professional Pest Control Services', 'bug', 3, 1),
        ('Plumbing', 'السباكة', 'Plumbing and Water Services', 'wrench', 4, 1),
        ('Electrical', 'الكهرباء', 'Electrical Repair and Installation', 'bolt', 5, 1);
    PRINT '✓ 5 sample categories inserted';
END
ELSE PRINT '✓ Categories data already exists';
GO

-- Sample Providers
IF NOT EXISTS (SELECT * FROM [dbo].[Providers])
BEGIN
    INSERT INTO [dbo].[Providers] ([CompanyName], [ContactPerson], [Email], [Phone], [LicenseNumber], [Rating], [TotalReviews], [Status], [VerificationStatus])
    VALUES 
        ('Qatar Clean Services', 'Ali Rahman', 'ali@qatarclean.com', '+974 4444 1234', 'QCS-2024-001', 4.8, 156, 'Active', 'Verified'),
        ('Cool Air Qatar', 'Mohammed Hassan', 'info@coolairqatar.com', '+974 4444 2345', 'CAQ-2024-002', 4.9, 203, 'Active', 'Verified'),
        ('Pest Free Qatar', 'Ahmed Al-Thani', 'contact@pestfreeqatar.com', '+974 4444 3456', 'PFQ-2024-003', 4.7, 98, 'Active', 'Verified');
    PRINT '✓ 3 sample providers inserted';
END
ELSE PRINT '✓ Providers data already exists';
GO

-- Sample Services
IF NOT EXISTS (SELECT * FROM [dbo].[Services])
BEGIN
    INSERT INTO [dbo].[Services] ([Name], [NameAr], [Description], [CategoryId], [ProviderId], [BasePrice], [PricingType], [Duration], [IsActive])
    VALUES 
        ('Deep Home Cleaning', 'تنظيف عميق للمنزل', 'Complete deep cleaning of your home including all rooms, kitchen, and bathrooms', 1, 1, 250.00, 'Fixed', 180, 1),
        ('AC Maintenance & Repair', 'صيانة وإصلاح المكيفات', 'Professional AC servicing, cleaning, and repair by certified technicians', 2, 2, 150.00, 'Hourly', 60, 1),
        ('Pest Control Treatment', 'علاج مكافحة الآفات', 'Complete pest elimination service with eco-friendly solutions', 3, 3, 200.00, 'Fixed', 120, 1),
        ('Office Cleaning', 'تنظيف المكاتب', 'Professional office cleaning and sanitization services', 1, 1, 180.00, 'Fixed', 120, 1),
        ('AC Installation', 'تركيب المكيفات', 'New AC unit installation with warranty', 2, 2, 500.00, 'Fixed', 240, 1);
    PRINT '✓ 5 sample services inserted';
END
ELSE PRINT '✓ Services data already exists';
GO

PRINT '';
PRINT '============================================';
PRINT 'DATABASE SCHEMA CREATED SUCCESSFULLY!';
PRINT '============================================';
PRINT '';
PRINT 'Tables Created:';
PRINT '  ✓ Categories (with 5 sample records)';
PRINT '  ✓ Providers (with 3 sample records)';
PRINT '  ✓ Services (with 5 sample records)';
PRINT '  ✓ Addresses';
PRINT '  ✓ Bookings';
PRINT '';
PRINT 'Sample Services Available:';
PRINT '  1. Deep Home Cleaning - 250 QAR';
PRINT '  2. AC Maintenance & Repair - 150 QAR/hour';
PRINT '  3. Pest Control Treatment - 200 QAR';
PRINT '  4. Office Cleaning - 180 QAR';
PRINT '  5. AC Installation - 500 QAR';
PRINT '';
PRINT 'Next Steps:';
PRINT '  1. Restart your backend API';
PRINT '  2. Refresh the admin dashboard';
PRINT '  3. Check Services Master page';
PRINT '';
PRINT '============================================';
GO
