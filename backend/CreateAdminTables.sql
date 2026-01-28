-- DOTECH Database Setup Script
-- Run this script on your SQL Server: WIN-LE7OOSFFT8H\USTUL
-- Database: DOTECH

USE [DOTECH];
GO

-- Create Customers Table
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
    PRINT 'Customers table created successfully';
END
ELSE
BEGIN
    PRINT 'Customers table already exists';
END
GO

-- Create Suppliers Table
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
    PRINT 'Suppliers table created successfully';
END
ELSE
BEGIN
    PRINT 'Suppliers table already exists';
END
GO

-- Create SystemUsers Table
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
    PRINT 'SystemUsers table created successfully';
END
ELSE
BEGIN
    PRINT 'SystemUsers table already exists';
END
GO

-- Insert Sample Data for Testing
PRINT 'Inserting sample data...';

-- Sample Customers
IF NOT EXISTS (SELECT * FROM [dbo].[Customers])
BEGIN
    INSERT INTO [dbo].[Customers] ([Name], [Email], [Phone], [Address], [Status], [CreatedAt])
    VALUES 
        ('Ahmed Al-Mansoori', 'ahmed@example.com', '+974 5555 1234', 'Doha, Qatar', 'Active', GETUTCDATE()),
        ('Fatima Hassan', 'fatima@example.com', '+974 5555 2345', 'Al Wakrah, Qatar', 'Active', GETUTCDATE()),
        ('Mohammed Al-Thani', 'mohammed@example.com', '+974 5555 3456', 'Al Rayyan, Qatar', 'Active', GETUTCDATE());
    
    PRINT 'Sample customers inserted';
END
GO

-- Sample Suppliers
IF NOT EXISTS (SELECT * FROM [dbo].[Suppliers])
BEGIN
    INSERT INTO [dbo].[Suppliers] ([Company], [Contact], [Email], [Phone], [Services], [Address], [Status], [CreatedAt])
    VALUES 
        ('Qatar Clean Services', 'Ali Rahman', 'ali@qatarclean.com', '+974 4444 1234', 'Cleaning', 'Industrial Area, Doha', 'Active', GETUTCDATE()),
        ('Tech Solutions Qatar', 'Sara Ahmed', 'sara@techsolutions.qa', '+974 4444 2345', 'IT Services', 'West Bay, Doha', 'Active', GETUTCDATE()),
        ('Home Maintenance Pro', 'Khalid Hassan', 'khalid@homemaint.qa', '+974 4444 3456', 'Maintenance', 'Al Sadd, Doha', 'Active', GETUTCDATE());
    
    PRINT 'Sample suppliers inserted';
END
GO

-- Sample System Users
IF NOT EXISTS (SELECT * FROM [dbo].[SystemUsers])
BEGIN
    INSERT INTO [dbo].[SystemUsers] ([Name], [Email], [Role], [Status], [CreatedAt])
    VALUES 
        ('Super Admin', 'admin@dotech.qa', 'Super Admin', 'Active', GETUTCDATE()),
        ('Fatima Hassan', 'fatima.h@dotech.qa', 'Admin', 'Active', GETUTCDATE()),
        ('Ahmed Support', 'ahmed.s@dotech.qa', 'Support', 'Active', GETUTCDATE());
    
    PRINT 'Sample system users inserted';
END
GO

PRINT 'Database setup completed successfully!';
PRINT 'Tables created: Customers, Suppliers, SystemUsers';
PRINT 'Sample data inserted for testing';
GO
