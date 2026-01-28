-- Fix the database tables to match Entity Framework models
USE DoTechDb;
GO

-- Drop and recreate Customers table with correct column names
IF OBJECT_ID('Customers', 'U') IS NOT NULL DROP TABLE Customers;
GO

CREATE TABLE Customers (
    Id INT IDENTITY(1,1) PRIMARY KEY,
    Name NVARCHAR(200) NOT NULL,
    Email NVARCHAR(200) NOT NULL,
    Phone NVARCHAR(50) NOT NULL,
    Address NVARCHAR(500) NULL,
    Status NVARCHAR(50) NOT NULL DEFAULT 'Active',
    CreatedAt DATETIME2 NOT NULL DEFAULT GETUTCDATE(),
    UpdatedAt DATETIME2 NOT NULL DEFAULT GETUTCDATE(),
    CreatedBy INT NULL,
    UpdatedBy INT NULL,
    IsDeleted BIT NOT NULL DEFAULT 0,
    DeletedAt DATETIME2 NULL
);
GO

-- Seed sample customers
INSERT INTO Customers (Name, Email, Phone, Address, Status, CreatedAt, UpdatedAt, IsDeleted) VALUES
('Ahmed Al-Thani', 'ahmed.thani@example.qa', '+974 5555 1234', 'West Bay, Doha, Qatar', 'Active', GETUTCDATE(), GETUTCDATE(), 0),
('Fatima Al-Sulaiti', 'fatima.sulaiti@example.qa', '+974 5555 2345', 'Al Wakrah, Qatar', 'Active', GETUTCDATE(), GETUTCDATE(), 0),
('Mohammed Al-Mansoori', 'mohammed@example.qa', '+974 5555 3456', 'Al Rayyan, Qatar', 'Active', GETUTCDATE(), GETUTCDATE(), 0),
('Sara Hassan', 'sara.h@example.qa', '+974 5555 4567', 'The Pearl, Doha, Qatar', 'Active', GETUTCDATE(), GETUTCDATE(), 0),
('Khalid Ibrahim', 'khalid.i@example.qa', '+974 5555 5678', 'Lusail, Qatar', 'Inactive', GETUTCDATE(), GETUTCDATE(), 0);
GO

-- Drop and recreate Suppliers table with correct column names
IF OBJECT_ID('Suppliers', 'U') IS NOT NULL DROP TABLE Suppliers;
GO

CREATE TABLE Suppliers (
    Id INT IDENTITY(1,1) PRIMARY KEY,
    Company NVARCHAR(200) NOT NULL,
    Contact NVARCHAR(200) NOT NULL,
    Email NVARCHAR(200) NULL,
    Phone NVARCHAR(50) NOT NULL,
    Services NVARCHAR(500) NULL,
    Address NVARCHAR(500) NULL,
    Status NVARCHAR(50) NOT NULL DEFAULT 'Active',
    CreatedAt DATETIME2 NOT NULL DEFAULT GETUTCDATE(),
    UpdatedAt DATETIME2 NOT NULL DEFAULT GETUTCDATE(),
    CreatedBy INT NULL,
    UpdatedBy INT NULL,
    IsDeleted BIT NOT NULL DEFAULT 0,
    DeletedAt DATETIME2 NULL
);
GO

-- Seed sample suppliers
INSERT INTO Suppliers (Company, Contact, Email, Phone, Services, Address, Status, CreatedAt, UpdatedAt, IsDeleted) VALUES
('Qatar Clean Services', 'Ali Rahman', 'ali@qatarclean.com', '+974 4444 1234', 'Cleaning, Sanitization', 'Industrial Area, Doha', 'Active', GETUTCDATE(), GETUTCDATE(), 0),
('Tech Solutions Qatar', 'Sara Ahmed', 'sara@techsolutions.qa', '+974 4444 2345', 'IT Services, Maintenance', 'West Bay, Doha', 'Active', GETUTCDATE(), GETUTCDATE(), 0),
('Home Maintenance Pro', 'Khalid Hassan', 'khalid@homemaint.qa', '+974 4444 3456', 'Plumbing, Electrical', 'Al Sadd, Doha', 'Active', GETUTCDATE(), GETUTCDATE(), 0);
GO

-- Drop and recreate SystemUsers table with correct column names
IF OBJECT_ID('SystemUsers', 'U') IS NOT NULL DROP TABLE SystemUsers;
GO

CREATE TABLE SystemUsers (
    Id INT IDENTITY(1,1) PRIMARY KEY,
    Name NVARCHAR(200) NOT NULL,
    Email NVARCHAR(200) NOT NULL,
    Role NVARCHAR(50) NOT NULL,
    Status NVARCHAR(50) NOT NULL DEFAULT 'Active',
    CreatedAt DATETIME2 NOT NULL DEFAULT GETUTCDATE(),
    UpdatedAt DATETIME2 NOT NULL DEFAULT GETUTCDATE(),
    CreatedBy INT NULL,
    UpdatedBy INT NULL,
    IsDeleted BIT NOT NULL DEFAULT 0,
    DeletedAt DATETIME2 NULL
);
GO

-- Seed sample system users
INSERT INTO SystemUsers (Name, Email, Role, Status, CreatedAt, UpdatedAt, IsDeleted) VALUES
('Super Admin', 'admin@dotech.qa', 'Super Admin', 'Active', GETUTCDATE(), GETUTCDATE(), 0),
('Fatima Hassan', 'fatima.h@dotech.qa', 'Admin', 'Active', GETUTCDATE(), GETUTCDATE(), 0),
('Ahmed Support', 'ahmed.s@dotech.qa', 'Support', 'Active', GETUTCDATE(), GETUTCDATE(), 0);
GO

PRINT 'Database tables fixed and seeded successfully!';
GO
