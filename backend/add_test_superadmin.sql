-- Add test superadmin user to AspNetUsers
USE DoTechDb;
GO

-- Insert test superadmin user
-- Password: Test@123 (hashed)
INSERT INTO AspNetUsers (
    UserName, 
    NormalizedUserName, 
    Email, 
    NormalizedEmail, 
    EmailConfirmed, 
    PasswordHash,
    SecurityStamp,
    ConcurrencyStamp,
    PhoneNumberConfirmed,
    TwoFactorEnabled,
    LockoutEnabled,
    AccessFailedCount,
    FullName,
    IsActive,
    CreatedAt,
    UpdatedAt
)
VALUES (
    'test@dotech.qa',
    'TEST@DOTECH.QA',
    'test@dotech.qa',
    'TEST@DOTECH.QA',
    1,
    'AQAAAAIAAYagAAAAEJCYxPMZKQHZM0YGvN9jqXQ8FvLxV3jBvF8kPZLDWQMKxR7tLZ9jQN0SXmGv5XxQ==', -- Test@123
    NEWID(),
    NEWID(),
    0,
    0,
    0,
    0,
    'Test Administrator',
    1,
    GETUTCDATE(),
    GETUTCDATE()
);

-- Get the newly created user ID
DECLARE @TestUserId INT;
SELECT @TestUserId = Id FROM AspNetUsers WHERE Email = 'test@dotech.qa';

-- Get SuperAdmin role ID
DECLARE @SuperAdminRoleId INT;
SELECT @SuperAdminRoleId = Id FROM AspNetRoles WHERE Name = 'SuperAdmin';

-- Assign SuperAdmin role to test user
INSERT INTO AspNetUserRoles (UserId, RoleId)
VALUES (@TestUserId, @SuperAdminRoleId);

PRINT 'Test SuperAdmin created successfully!';
PRINT 'Email: test@dotech.qa';
PRINT 'Password: Test@123';
GO
