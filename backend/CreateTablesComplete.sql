-- DOTECH Complete Database Schema with Proper Constraints
-- This script creates all tables matching the EF Core model
USE [DoTechDb];
GO

PRINT '============================================';
PRINT 'Creating DOTECH Database Schema';
PRINT '============================================';

-- Categories
IF NOT EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[Categories]') AND type in (N'U'))
BEGIN
    CREATE TABLE [dbo].[Categories] (
        [Id] int NOT NULL IDENTITY,
        [Name] nvarchar(max) NOT NULL,
        [NameAr] nvarchar(max) NULL,
        [Description] nvarchar(max) NULL,
        [DescriptionAr] nvarchar(max) NULL,
        [IconUrl] nvarchar(max) NULL,
        [DisplayOrder] int NOT NULL,
        [IsActive] bit NOT NULL,
        [CreatedAt] datetime2 NOT NULL,
        [UpdatedAt] datetime2 NOT NULL,
        [CreatedBy] int NULL,
        [UpdatedBy] int NULL,
        [IsDeleted] bit NOT NULL,
        [DeletedAt] datetime2 NULL,
        CONSTRAINT [PK_Categories] PRIMARY KEY ([Id])
    );
    PRINT '✓ Categories table created';
END
ELSE PRINT '✓ Categories table already exists';
GO

-- Providers
IF NOT EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[Providers]') AND type in (N'U'))
BEGIN
    CREATE TABLE [dbo].[Providers] (
        [Id] int NOT NULL IDENTITY,
        [UserId] int NULL,
        [CompanyName] nvarchar(max) NOT NULL,
        [ContactPerson] nvarchar(max) NOT NULL,
        [ContactEmail] nvarchar(max) NOT NULL,
        [ContactPhone] nvarchar(max) NOT NULL,
        [LicenseNumber] nvarchar(max) NULL,
        [TaxNumber] nvarchar(max) NULL,
        [AverageRating] decimal(3,2) NULL,
        [TotalReviews] int NOT NULL,
        [CompletionRate] decimal(5,2) NULL,
        [Status] nvarchar(max) NOT NULL,
        [VerificationStatus] nvarchar(max) NOT NULL,
        [CreatedAt] datetime2 NOT NULL,
        [UpdatedAt] datetime2 NOT NULL,
        [CreatedBy] int NULL,
        [UpdatedBy] int NULL,
        [IsDeleted] bit NOT NULL,
        [DeletedAt] datetime2 NULL,
        CONSTRAINT [PK_Providers] PRIMARY KEY ([Id])
    );
    PRINT '✓ Providers table created';
END
ELSE PRINT '✓ Providers table already exists';
GO

-- Services
IF NOT EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[Services]') AND type in (N'U'))
BEGIN
    CREATE TABLE [dbo].[Services] (
        [Id] int NOT NULL IDENTITY,
        [ProviderId] int NOT NULL,
        [CategoryId] int NOT NULL,
        [Name] nvarchar(max) NOT NULL,
        [NameAr] nvarchar(max) NULL,
        [Description] nvarchar(max) NULL,
        [DescriptionAr] nvarchar(max) NULL,
        [PricingType] nvarchar(max) NOT NULL,
        [BasePrice] decimal(10,2) NOT NULL,
        [MinimumCharge] decimal(10,2) NULL,
        [Currency] nvarchar(max) NOT NULL,
        [IsActive] bit NOT NULL,
        [CreatedAt] datetime2 NOT NULL,
        [UpdatedAt] datetime2 NOT NULL,
        [CreatedBy] int NULL,
        [UpdatedBy] int NULL,
        [IsDeleted] bit NOT NULL,
        [DeletedAt] datetime2 NULL,
        CONSTRAINT [PK_Services] PRIMARY KEY ([Id]),
        CONSTRAINT [FK_Services_Categories] FOREIGN KEY ([CategoryId]) REFERENCES [Categories]([Id]) ON DELETE NO ACTION,
        CONSTRAINT [FK_Services_Providers] FOREIGN KEY ([ProviderId]) REFERENCES [Providers]([Id]) ON DELETE NO ACTION
    );
    PRINT '✓ Services table created';
END
ELSE PRINT '✓ Services table already exists';
GO

-- Addresses
IF NOT EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[Addresses]') AND type in (N'U'))
BEGIN
    CREATE TABLE [dbo].[Addresses] (
        [Id] int NOT NULL IDENTITY,
        [UserId] int NOT NULL,
        [Label] nvarchar(max) NULL,
        [StreetAddress] nvarchar(max) NOT NULL,
        [BuildingName] nvarchar(max) NULL,
        [ApartmentNumber] nvarchar(max) NULL,
        [Landmark] nvarchar(max) NULL,
        [City] nvarchar(max) NOT NULL,
        [Country] nvarchar(max) NOT NULL,
        [Latitude] decimal(10,8) NULL,
        [Longitude] decimal(11,8) NULL,
        [IsDefault] bit NOT NULL,
        [CreatedAt] datetime2 NOT NULL,
        [UpdatedAt] datetime2 NOT NULL,
        [CreatedBy] int NULL,
        [UpdatedBy] int NULL,
        [IsDeleted] bit NOT NULL,
        [DeletedAt] datetime2 NULL,
        CONSTRAINT [PK_Addresses] PRIMARY KEY ([Id])
    );
    PRINT '✓ Addresses table created';
END
ELSE PRINT '✓ Addresses table already exists';
GO

-- Bookings
IF NOT EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[Bookings]') AND type in (N'U'))
BEGIN
    CREATE TABLE [dbo].[Bookings] (
        [Id] int NOT NULL IDENTITY,
        [BookingReference] nvarchar(max) NOT NULL,
        [CustomerId] int NOT NULL,
        [ProviderId] int NOT NULL,
        [ServiceId] int NOT NULL,
        [AddressId] int NOT NULL,
        [ScheduledDate] datetime2 NOT NULL,
        [ScheduledTime] time NOT NULL,
        [SpecialInstructions] nvarchar(max) NULL,
        [Status] nvarchar(max) NOT NULL,
        [BasePrice] decimal(10,2) NOT NULL,
        [DistanceKm] decimal(6,2) NULL,
        [DistanceMultiplier] decimal(4,2) NOT NULL,
        [FinalPrice] decimal(10,2) NOT NULL,
        [Currency] nvarchar(max) NOT NULL,
        [CancellationReason] nvarchar(max) NULL,
        [CancelledBy] int NULL,
        [CancelledAt] datetime2 NULL,
        [CompletionPhotoUrl] nvarchar(max) NULL,
        [CompletionNotes] nvarchar(max) NULL,
        [CompletedAt] datetime2 NULL,
        [CreatedAt] datetime2 NOT NULL,
        [UpdatedAt] datetime2 NOT NULL,
        [CreatedBy] int NULL,
        [UpdatedBy] int NULL,
        [IsDeleted] bit NOT NULL,
        [DeletedAt] datetime2 NULL,
        CONSTRAINT [PK_Bookings] PRIMARY KEY ([Id]),
        CONSTRAINT [FK_Bookings_Addresses] FOREIGN KEY ([AddressId]) REFERENCES [Addresses]([Id]) ON DELETE NO ACTION,
        CONSTRAINT [FK_Bookings_Providers] FOREIGN KEY ([ProviderId]) REFERENCES [Providers]([Id]) ON DELETE NO ACTION,
        CONSTRAINT [FK_Bookings_Services] FOREIGN KEY ([ServiceId]) REFERENCES [Services]([Id]) ON DELETE NO ACTION
    );
    PRINT '✓ Bookings table created';
END
ELSE PRINT '✓ Bookings table already exists';
GO

-- Customers (for admin panel)
IF NOT EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[Customers]') AND type in (N'U'))
BEGIN
    CREATE TABLE [dbo].[Customers] (
        [Id] int NOT NULL IDENTITY,
        [Name] nvarchar(max) NOT NULL,
        [Email] nvarchar(max) NOT NULL,
        [Phone] nvarchar(max) NOT NULL,
        [Address] nvarchar(max) NULL,
        [Status] nvarchar(max) NOT NULL,
        [CreatedAt] datetime2 NOT NULL,
        [UpdatedAt] datetime2 NOT NULL,
        [CreatedBy] int NULL,
        [UpdatedBy] int NULL,
        [IsDeleted] bit NOT NULL,
        [DeletedAt] datetime2 NULL,
        CONSTRAINT [PK_Customers] PRIMARY KEY ([Id])
    );
    PRINT '✓ Customers table created';
END
ELSE PRINT '✓ Customers table already exists';
GO

-- Suppliers (for admin panel)
IF NOT EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[Suppliers]') AND type in (N'U'))
BEGIN
    CREATE TABLE [dbo].[Suppliers] (
        [Id] int NOT NULL IDENTITY,
        [Company] nvarchar(max) NOT NULL,
        [Contact] nvarchar(max) NOT NULL,
        [Email] nvarchar(max) NOT NULL,
        [Phone] nvarchar(max) NOT NULL,
        [Services] nvarchar(max) NOT NULL,
        [Address] nvarchar(max) NULL,
        [Status] nvarchar(max) NOT NULL,
        [CreatedAt] datetime2 NOT NULL,
        [UpdatedAt] datetime2 NOT NULL,
        [CreatedBy] int NULL,
        [UpdatedBy] int NULL,
        [IsDeleted] bit NOT NULL,
        [DeletedAt] datetime2 NULL,
        CONSTRAINT [PK_Suppliers] PRIMARY KEY ([Id])
    );
    PRINT '✓ Suppliers table created';
END
ELSE PRINT '✓ Suppliers table already exists';
GO

-- SystemUsers (for admin panel)
IF NOT EXISTS (SELECT * FROM sys.objects WHERE object_id = OBJECT_ID(N'[dbo].[SystemUsers]') AND type in (N'U'))
BEGIN
    CREATE TABLE [dbo].[SystemUsers] (
        [Id] int NOT NULL IDENTITY,
        [Name] nvarchar(max) NOT NULL,
        [Email] nvarchar(max) NOT NULL,
        [Role] nvarchar(max) NOT NULL,
        [Status] nvarchar(max) NOT NULL,
        [CreatedAt] datetime2 NOT NULL,
        [UpdatedAt] datetime2 NOT NULL,
        [CreatedBy] int NULL,
        [UpdatedBy] int NULL,
        [IsDeleted] bit NOT NULL,
        [DeletedAt] datetime2 NULL,
        CONSTRAINT [PK_SystemUsers] PRIMARY KEY ([Id])
    );
    PRINT '✓ SystemUsers table created';
END
ELSE PRINT '✓ SystemUsers table already exists';
GO

PRINT '';
PRINT '============================================';
PRINT 'DATABASE SCHEMA CREATED SUCCESSFULLY!';
PRINT '============================================';
GO
