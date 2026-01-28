-- Simple script to create just the admin management tables
-- This bypasses the complex EF migration with circular cascade paths

USE DoTechDb;
GO

-- Drop existing tables if they exist
IF OBJECT_ID('Customers', 'U') IS NOT NULL DROP TABLE Customers;
IF OBJECT_ID('Suppliers', 'U') IS NOT NULL DROP TABLE Suppliers;
IF OBJECT_ID('SystemUsers', 'U') IS NOT NULL DROP TABLE SystemUsers;
GO

-- Create Customers table
CREATE TABLE Customers (
    Id INT IDENTITY(1,1) PRIMARY KEY,
    FullName NVARCHAR(200) NOT NULL,
    Email NVARCHAR(200) NULL,
    Phone NVARCHAR(50) NOT NULL,
    Status NVARCHAR(50) NOT NULL DEFAULT 'Active',
    CreatedAt DATETIME2 NOT NULL DEFAULT GETUTCDATE(),
    UpdatedAt DATETIME2 NOT NULL DEFAULT GETUTCDATE(),
    CreatedBy INT NULL,
    UpdatedBy INT NULL,
    IsDeleted BIT NOT NULL DEFAULT 0,
    DeletedAt DATETIME2 NULL
);

-- Create Suppliers table
CREATE TABLE Suppliers (
    Id INT IDENTITY(1,1) PRIMARY KEY,
    CompanyName NVARCHAR(200) NOT NULL,
    ContactPerson NVARCHAR(200) NOT NULL,
    Email NVARCHAR(200) NULL,
    Phone NVARCHAR(50) NOT NULL,
    Status NVARCHAR(50) NOT NULL DEFAULT 'Active',
    CreatedAt DATETIME2 NOT NULL DEFAULT GETUTCDATE(),
    UpdatedAt DATETIME2 NOT NULL DEFAULT GETUTCDATE(),
    CreatedBy INT NULL,
    UpdatedBy INT NULL,
    IsDeleted BIT NOT NULL DEFAULT 0,
    DeletedAt DATETIME2 NULL
);

-- Create SystemUsers table
CREATE TABLE SystemUsers (
    Id INT IDENTITY(1,1) PRIMARY KEY,
    Username NVARCHAR(100) NOT NULL UNIQUE,
    Email NVARCHAR(200) NOT NULL,
    Role NVARCHAR(50) NOT NULL,
    IsActive BIT NOT NULL DEFAULT 1,
    CreatedAt DATETIME2 NOT NULL DEFAULT GETUTCDATE(),
    UpdatedAt DATETIME2 NOT NULL DEFAULT GETUTCDATE(),
    CreatedBy INT NULL,
    UpdatedBy INT NULL,
    IsDeleted BIT NOT NULL DEFAULT 0,
    DeletedAt DATETIME2 NULL
);
GO

-- Seed data for Customers
INSERT INTO Customers (FullName, Email, Phone, Status, CreatedAt, UpdatedAt, IsDeleted) VALUES
('Ahmed Al-Thani', 'ahmed.thani@example.qa', '+97444123456', 'Active', GETUTCDATE(), GETUTCDATE(), 0),
('Fatima Al-Sulaiti', 'fatima.sulaiti@example.qa', '+97444234567', 'Active', GETUTCDATE(), GETUTCDATE(), 0),
('Mohammed Al-Mansoori', 'mohammed.mansoori@example.qa', '+97444345678', 'Active', GETUTCDATE(), GETUTCDATE(), 0);

-- Seed data for Suppliers
INSERT INTO Suppliers (CompanyName, ContactPerson, Email, Phone, Status, CreatedAt, UpdatedAt, IsDeleted) VALUES
('Qatar Cleaning Supplies Co.', 'Khalid Ahmed', 'khalid@qcleaning.qa', '+97444111222', 'Active', GETUTCDATE(), GETUTCDATE(), 0),
('Doha Equipment Rental', 'Sara Ibrahim', 'sara@dohaequipment.qa', '+97444222333', 'Active', GETUTCDATE(), GETUTCDATE(), 0),
('Gulf Maintenance Tools', 'Ali Hassan', 'ali@gulftools.qa', '+97444333444', 'Active', GETUTCDATE(), GETUTCDATE(), 0);

-- Seed data for SystemUsers
INSERT INTO SystemUsers (Username, Email, Role, IsActive, CreatedAt, UpdatedAt, IsDeleted) VALUES
('admin', 'admin@dotech.qa', 'Administrator', 1, GETUTCDATE(), GETUTCDATE(), 0),
('manager', 'manager@dotech.qa', 'Manager', 1, GETUTCDATE(), GETUTCDATE(), 0),
('support', 'support@dotech.qa', 'Support', 1, GETUTCDATE(), GETUTCDATE(), 0);
GO

PRINT 'Tables created and seeded successfully!';
GO
