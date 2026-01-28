using Dotech.Domain.Entities;
using Dotech.Infrastructure.Persistence;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);

// Add DbContext
builder.Services.AddDbContext<ApplicationDbContext>(options =>
    options.UseSqlServer(builder.Configuration.GetConnectionString("DefaultConnection")));

// Add Identity
builder.Services.AddIdentity<ApplicationUser, IdentityRole<int>>()
    .AddEntityFrameworkStores<ApplicationDbContext>();

var app = builder.Build();

// Seed test superadmin
using (var scope = app.Services.CreateScope())
{
    var userManager = scope.ServiceProvider.GetRequiredService<UserManager<ApplicationUser>>();
    var roleManager = scope.ServiceProvider.GetRequiredService<RoleManager<IdentityRole<int>>>();

    // Create test user
    var testUser = new ApplicationUser
    {
        UserName = "test@dotech.qa",
        Email = "test@dotech.qa",
        FullName = "Test Administrator",
        IsActive = true,
        EmailConfirmed = true
    };

    var existingUser = await userManager.FindByEmailAsync("test@dotech.qa");
    if (existingUser == null)
    {
        var result = await userManager.CreateAsync(testUser, "Test@123");
        if (result.Succeeded)
        {
            await userManager.AddToRoleAsync(testUser, "SuperAdmin");
            Console.WriteLine("✅ Test SuperAdmin created successfully!");
            Console.WriteLine("Email: test@dotech.qa");
            Console.WriteLine("Password: Test@123");
        }
        else
        {
            Console.WriteLine("❌ Failed to create test user:");
            foreach (var error in result.Errors)
            {
                Console.WriteLine($"  - {error.Description}");
            }
        }
    }
    else
    {
        Console.WriteLine("⚠️ Test user already exists!");
    }
}

Console.WriteLine("Press any key to exit...");
Console.ReadKey();
