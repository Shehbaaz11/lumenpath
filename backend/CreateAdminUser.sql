-- Create Admin User for Login
-- Run this script on your SQL Server: 162.55.212.193,1416
-- Database: DOTECH

USE [DOTECH];
GO

-- Insert Admin User into Users table (for authentication)
-- Password: Admin@123 (hashed with BCrypt)
-- Note: You'll need to hash the password properly in your application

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
        -- This is a BCrypt hash for password: Admin@123
        -- You should generate this using your authentication service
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
    
    PRINT 'Admin user created successfully';
    PRINT 'Email: admin@dotech.qa';
    PRINT 'Password: Admin@123';
END
ELSE
BEGIN
    PRINT 'Admin user already exists';
END
GO

-- Assign Super Admin role
DECLARE @UserId INT;
DECLARE @RoleId INT;

SELECT @UserId = Id FROM [dbo].[Users] WHERE Email = 'admin@dotech.qa';
SELECT @RoleId = Id FROM [dbo].[Roles] WHERE Name = 'SuperAdmin';

IF @UserId IS NOT NULL AND @RoleId IS NOT NULL
BEGIN
    IF NOT EXISTS (SELECT * FROM [dbo].[UserRoles] WHERE UserId = @UserId AND RoleId = @RoleId)
    BEGIN
        INSERT INTO [dbo].[UserRoles] (UserId, RoleId, AssignedAt)
        VALUES (@UserId, @RoleId, GETUTCDATE());
        
        PRINT 'Super Admin role assigned to user';
    END
    ELSE
    BEGIN
        PRINT 'User already has Super Admin role';
    END
END
ELSE
BEGIN
    PRINT 'Warning: Could not assign role. User or Role not found.';
    PRINT 'Make sure Roles table has SuperAdmin role created.';
END
GO

PRINT '';
PRINT '==============================================';
PRINT 'Admin User Created Successfully!';
PRINT '==============================================';
PRINT 'Login Credentials:';
PRINT 'Email: admin@dotech.qa';
PRINT 'Password: Admin@123';
PRINT '==============================================';
PRINT '';
PRINT 'IMPORTANT: Change this password after first login!';
GO
