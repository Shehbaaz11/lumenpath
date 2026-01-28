---
description: Add ASP.NET Core Identity for Super Admin Authentication
---

# Implementation Plan: ASP.NET Core Identity Authentication

## Overview
This workflow adds ASP.NET Core Identity with JWT authentication for super admin login to the DOTECH backend API.

## Steps

### 1. Install Required NuGet Packages
```bash
cd backend/src/Dotech.Infrastructure
dotnet add package Microsoft.AspNetCore.Identity.EntityFrameworkCore
dotnet add package Microsoft.AspNetCore.Authentication.JwtBearer

cd ../Dotech.API
dotnet add package Microsoft.AspNetCore.Authentication.JwtBearer
```

### 2. Create Domain Entities
- Create `ApplicationUser` class extending `IdentityUser`
- Add custom properties: `FullName`, `IsActive`, `CreatedAt`, `UpdatedAt`

### 3. Update DbContext
- Create `ApplicationDbContext` extending `IdentityDbContext<ApplicationUser>`
- Configure Identity tables
- Add initial super admin user seeding

### 4. Configure JWT Settings
- Add JWT configuration to `appsettings.json`:
  - SecretKey
  - Issuer
  - Audience
  - ExpiryMinutes

### 5. Configure Services
- Register Identity services in `Program.cs`
- Configure JWT Bearer authentication
- Set password requirements
- Configure cookie settings

### 6. Create Authentication Controller
- Create `AuthController` with endpoints:
  - POST `/api/auth/login` - Login with email/password
  - POST `/api/auth/register` - Register new admin (protected)
  - POST `/api/auth/change-password` - Change password (protected)
  - GET `/api/auth/me` - Get current user info (protected)

### 7. Create DTOs
- `LoginRequestDto`: Email, Password
- `LoginResponseDto`: Token, Email, FullName, Roles
- `RegisterRequestDto`: Email, Password, FullName
- `ChangePasswordDto`: OldPassword, NewPassword

### 8. Create Authentication Service
- Create `IAuthService` interface
- Implement `AuthService` with methods:
  - `GenerateJwtToken(ApplicationUser user)`
  - `ValidateCredentials(string email, string password)`

### 9. Update Database
- Run migrations to create Identity tables
- Seed super admin user:
  - Email: admin@dotech.qa
  - Password: Admin@123
  - Role: SuperAdmin

### 10. Update React Admin Auth
- Update `AuthContext.jsx` to call real API
- Store JWT token in localStorage
- Add token to API requests
- Implement token refresh logic

### 11. Protect API Endpoints
- Add `[Authorize]` attribute to controllers
- Add role-based authorization where needed

## Expected Outcome
- Secure authentication using ASP.NET Core Identity
- JWT-based token authentication
- Super admin can login with real credentials
- Token stored and used for API requests
- Password hashing and security best practices
