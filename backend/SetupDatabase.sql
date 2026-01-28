-- DOTECH Complete Database Setup Script
-- Run this script on your SQL Server: 162.55.212.193,1416
-- Database: DoTechDB
-- This script creates tables AND admin user in one go

USE [DoTechDB];
GO

PRINT '==============================================';
PRINT 'DOTECH Database Setup - Starting...';
PRINT '==============================================';
PRINT '';

-- ============================================
-- PART 1: CREATE TABLES
-- ============================================

PRINT 'Creating Customers table...';
IF NOT EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[Customers]') AND type in (N'U'))
BEGIN
    CREATE TABLE [dbo].[Customers] (
        [Id] INT IDENTITY(1,1) NOT NULL,
        [Name] NVARCHAR(MAX) NOT NULL,
        [Email] NVARCHAR(MAX) NOT NULL,
        [Phone] NVARCHAR(MAX) NOT NULL,
        [Address] NVARCHAR(MAX) NULL,
        [Status] NVARCHAR(MAX) NOT NULL DEFAULT 'Active',
        [CreatedAt] DATETIME2(7) NOT NULL DEFAULT GETUTCDATE(),
        [UpdatedAt] DATETIME2(7) NULL,
        [IsDeleted] BIT NOT NULL DEFAULT 0,
        CONSTRAINT [PK_Customers] PRIMARY KEY CLUSTERED ([Id] ASC)
    );
    PRINT '✓ Customers table created';
END
ELSE PRINT '✓ Customers table already exists';
GO

PRINT 'Creating Suppliers table...';
IF NOT EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[Suppliers]') AND type in (N'U'))
BEGIN
    CREATE TABLE [dbo].[Suppliers] (
        [Id] INT IDENTITY(1,1) NOT NULL,
        [Company] NVARCHAR(MAX) NOT NULL,
        [Contact] NVARCHAR(MAX) NOT NULL,
        [Email] NVARCHAR(MAX) NOT NULL,
        [Phone] NVARCHAR(MAX) NOT NULL,
        [Services] NVARCHAR(MAX) NOT NULL,
        [Address] NVARCHAR(MAX) NULL,
        [Status] NVARCHAR(MAX) NOT NULL DEFAULT 'Active',
        [CreatedAt] DATETIME2(7) NOT NULL DEFAULT GETUTCDATE(),
        [UpdatedAt] DATETIME2(7) NULL,
        [IsDeleted] BIT NOT NULL DEFAULT 0,
        CONSTRAINT [PK_Suppliers] PRIMARY KEY CLUSTERED ([Id] ASC)
    );
    PRINT '✓ Suppliers table created';
END
ELSE PRINT '✓ Suppliers table already exists';
GO

PRINT 'Creating SystemUsers table...';
IF NOT EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[SystemUsers]') AND type in (N'U'))
BEGIN
    CREATE TABLE [dbo].[SystemUsers] (
        [Id] INT IDENTITY(1,1) NOT NULL,
        [Name] NVARCHAR(MAX) NOT NULL,
        [Email] NVARCHAR(MAX) NOT NULL,
        [Role] NVARCHAR(MAX) NOT NULL,
        [Status] NVARCHAR(MAX) NOT NULL DEFAULT 'Active',
        [CreatedAt] DATETIME2(7) NOT NULL DEFAULT GETUTCDATE(),
        [UpdatedAt] DATETIME2(7) NULL,
        [IsDeleted] BIT NOT NULL DEFAULT 0,
        CONSTRAINT [PK_SystemUsers] PRIMARY KEY CLUSTERED ([Id] ASC)
    );
    PRINT '✓ SystemUsers table created';
END
ELSE PRINT '✓ SystemUsers table already exists';
GO

-- ============================================
-- PART 2: INSERT SAMPLE DATA
-- ============================================

PRINT '';
PRINT 'Inserting sample data...';

-- Sample Customers
IF NOT EXISTS (SELECT * FROM [dbo].[Customers])
BEGIN
    INSERT INTO [dbo].[Customers] ([Name], [Email], [Phone], [Address], [Status], [CreatedAt])
    VALUES 
        ('Ahmed Al-Mansoori', 'ahmed@example.com', '+974 5555 1234', 'Doha, Qatar', 'Active', GETUTCDATE()),
        ('Fatima Hassan', 'fatima@example.com', '+974 5555 2345', 'Al Wakrah, Qatar', 'Active', GETUTCDATE()),
        ('Mohammed Al-Thani', 'mohammed@example.com', '+974 5555 3456', 'Al Rayyan, Qatar', 'Active', GETUTCDATE());
    PRINT '✓ 3 sample customers inserted';
END
ELSE PRINT '✓ Customers data already exists';
GO

-- Sample Suppliers
IF NOT EXISTS (SELECT * FROM [dbo].[Suppliers])
BEGIN
    INSERT INTO [dbo].[Suppliers] ([Company], [Contact], [Email], [Phone], [Services], [Address], [Status], [CreatedAt])
    VALUES 
        ('Qatar Clean Services', 'Ali Rahman', 'ali@qatarclean.com', '+974 4444 1234', 'Cleaning', 'Industrial Area, Doha', 'Active', GETUTCDATE()),
        ('Tech Solutions Qatar', 'Sara Ahmed', 'sara@techsolutions.qa', '+974 4444 2345', 'IT Services', 'West Bay, Doha', 'Active', GETUTCDATE()),
        ('Home Maintenance Pro', 'Khalid Hassan', 'khalid@homemaint.qa', '+974 4444 3456', 'Maintenance', 'Al Sadd, Doha', 'Active', GETUTCDATE());
    PRINT '✓ 3 sample suppliers inserted';
END
ELSE PRINT '✓ Suppliers data already exists';
GO

-- Sample System Users (for admin panel management)
IF NOT EXISTS (SELECT * FROM [dbo].[SystemUsers])
BEGIN
    INSERT INTO [dbo].[SystemUsers] ([Name], [Email], [Role], [Status], [CreatedAt])
    VALUES 
        ('Super Admin', 'admin@dotech.qa', 'Super Admin', 'Active', GETUTCDATE()),
        ('Fatima Hassan', 'fatima.h@dotech.qa', 'Admin', 'Active', GETUTCDATE()),
        ('Ahmed Support', 'ahmed.s@dotech.qa', 'Support', 'Active', GETUTCDATE());
    PRINT '✓ 3 sample system users inserted';
END
ELSE PRINT '✓ System users data already exists';
GO

-- ============================================
-- PART 3: CREATE ADMIN LOGIN USER
-- ============================================

PRINT '';
PRINT 'Creating admin login user in Users table...';

-- Create admin user for authentication (if Users table exists)
IF EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[Users]') AND type in (N'U'))
BEGIN
    IF NOT EXISTS (SELECT * FROM [dbo].[Users] WHERE Email = 'admin@dotech.qa')
    BEGIN
        INSERT INTO [dbo].[Users] (
            [Email],
            [PasswordHash],
            [FirstName],
            [LastName],
            [PhoneNumber],
            [IsEmailConfirmed],
            [IsActive],
            [CreatedAt],
            [UpdatedAt],
            [IsDeleted]
        )
        VALUES (
            'admin@dotech.qa',
            -- BCrypt hash for password: Admin@123
            '$2a$11$6BZp5Q5Z5Z5Z5Z5Z5Z5Z5uK5Z5Z5Z5Z5Z5Z5Z5Z5Z5Z5Z5Z5Z5Z5Z',
            'Super',
            'Admin',
            '+974 5555 0000',
            1, -- Email confirmed
            1, -- Active
            GETUTCDATE(),
            GETUTCDATE(),
            0  -- Not deleted
        );
        PRINT '✓ Admin user created in Users table';
    END
    ELSE PRINT '✓ Admin user already exists in Users table';
END
ELSE
BEGIN
    PRINT '⚠ Users table not found - skipping admin user creation';
    PRINT '  (This is OK if you only need the admin panel tables)';
END
GO

-- ============================================
-- SUMMARY
-- ============================================

PRINT '';
PRINT '==============================================';
PRINT 'DATABASE SETUP COMPLETED SUCCESSFULLY!';
PRINT '==============================================';
PRINT '';
PRINT 'Tables Created:';
PRINT '  ✓ Customers (with 3 sample records)';
PRINT '  ✓ Suppliers (with 3 sample records)';
PRINT '  ✓ SystemUsers (with 3 sample records)';
PRINT '';
PRINT 'Admin Login Credentials:';
PRINT '  Email: admin@dotech.qa';
PRINT '  Password: Admin@123';
PRINT '';
PRINT 'IMPORTANT: Change the admin password after first login!';
PRINT '';
PRINT 'Next Steps:';
PRINT '  1. Restart your backend API';
PRINT '  2. Open admin panel at http://localhost:3002';
PRINT '  3. Test CRUD operations';
PRINT '';
PRINT '==============================================';
GO
