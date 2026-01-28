using Dotech.Domain.Entities;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;

namespace Dotech.Infrastructure.Persistence;

public class ApplicationDbContext : IdentityDbContext<ApplicationUser, IdentityRole<int>, int>
{
    public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options) : base(options)
    {
    }

    protected override void OnModelCreating(ModelBuilder builder)
    {
        base.OnModelCreating(builder);

        // Customize Identity table names
        builder.Entity<ApplicationUser>().ToTable("AspNetUsers");
        builder.Entity<IdentityRole<int>>().ToTable("AspNetRoles");
        builder.Entity<IdentityUserRole<int>>().ToTable("AspNetUserRoles");
        builder.Entity<IdentityUserClaim<int>>().ToTable("AspNetUserClaims");
        builder.Entity<IdentityUserLogin<int>>().ToTable("AspNetUserLogins");
        builder.Entity<IdentityUserToken<int>>().ToTable("AspNetUserTokens");
        builder.Entity<IdentityRoleClaim<int>>().ToTable("AspNetRoleClaims");

        // Seed Super Admin Role
        builder.Entity<IdentityRole<int>>().HasData(
            new IdentityRole<int>
            {
                Id = 1,
                Name = "SuperAdmin",
                NormalizedName = "SUPERADMIN",
                ConcurrencyStamp = Guid.NewGuid().ToString()
            },
            new IdentityRole<int>
            {
                Id = 2,
                Name = "Admin",
                NormalizedName = "ADMIN",
                ConcurrencyStamp = Guid.NewGuid().ToString()
            }
        );

        // Seed Super Admin User
        var hasher = new PasswordHasher<ApplicationUser>();
        var superAdmin = new ApplicationUser
        {
            Id = 1,
            UserName = "admin@dotech.qa",
            NormalizedUserName = "ADMIN@DOTECH.QA",
            Email = "admin@dotech.qa",
            NormalizedEmail = "ADMIN@DOTECH.QA",
            EmailConfirmed = true,
            FullName = "Super Administrator",
            IsActive = true,
            SecurityStamp = Guid.NewGuid().ToString(),
            ConcurrencyStamp = Guid.NewGuid().ToString(),
            CreatedAt = DateTime.UtcNow,
            UpdatedAt = DateTime.UtcNow
        };
        superAdmin.PasswordHash = hasher.HashPassword(superAdmin, "Admin@123");

        builder.Entity<ApplicationUser>().HasData(superAdmin);

        // Seed Super Admin Role Assignment
        builder.Entity<IdentityUserRole<int>>().HasData(
            new IdentityUserRole<int>
            {
                RoleId = 1,
                UserId = 1
            }
        );
    }
}
