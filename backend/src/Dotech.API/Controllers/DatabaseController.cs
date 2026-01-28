using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Dotech.Domain.Entities;
using Dotech.Infrastructure.Persistence;
using Microsoft.AspNetCore.Identity;

namespace Dotech.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class DatabaseController : ControllerBase
{
    private readonly DotechDbContext _context;
    private readonly ApplicationDbContext _appContext;
    private readonly UserManager<ApplicationUser> _userManager;

    public DatabaseController(
        DotechDbContext context,
        ApplicationDbContext appContext,
        UserManager<ApplicationUser> userManager)
    {
        _context = context;
        _appContext = appContext;
        _userManager = userManager;
    }

    /// <summary>
    /// Migrate database and seed initial data
    /// </summary>
    [HttpPost("migrate")]
    public async Task<IActionResult> MigrateDatabase()
    {
        try
        {
            // Apply pending migrations
            await _context.Database.MigrateAsync();

            // Seed Customers if empty
            if (!await _context.Customers.AnyAsync())
            {
                var customers = new List<Customer>
                {
                    new Customer
                    {
                        Name = "Ahmed Al-Mansoori",
                        Email = "ahmed@example.com",
                        Phone = "+974 5555 1234",
                        Address = "Doha, Qatar",
                        Status = "Active",
                        CreatedAt = DateTime.UtcNow
                    },
                    new Customer
                    {
                        Name = "Fatima Hassan",
                        Email = "fatima@example.com",
                        Phone = "+974 5555 2345",
                        Address = "Al Wakrah, Qatar",
                        Status = "Active",
                        CreatedAt = DateTime.UtcNow
                    },
                    new Customer
                    {
                        Name = "Mohammed Al-Thani",
                        Email = "mohammed@example.com",
                        Phone = "+974 5555 3456",
                        Address = "Al Rayyan, Qatar",
                        Status = "Active",
                        CreatedAt = DateTime.UtcNow
                    }
                };
                await _context.Customers.AddRangeAsync(customers);
            }

            // Seed Suppliers if empty
            if (!await _context.Suppliers.AnyAsync())
            {
                var suppliers = new List<Supplier>
                {
                    new Supplier
                    {
                        Company = "Qatar Clean Services",
                        Contact = "Ali Rahman",
                        Email = "ali@qatarclean.com",
                        Phone = "+974 4444 1234",
                        Services = "Cleaning",
                        Address = "Industrial Area, Doha",
                        Status = "Active",
                        CreatedAt = DateTime.UtcNow
                    },
                    new Supplier
                    {
                        Company = "Tech Solutions Qatar",
                        Contact = "Sara Ahmed",
                        Email = "sara@techsolutions.qa",
                        Phone = "+974 4444 2345",
                        Services = "IT Services",
                        Address = "West Bay, Doha",
                        Status = "Active",
                        CreatedAt = DateTime.UtcNow
                    },
                    new Supplier
                    {
                        Company = "Home Maintenance Pro",
                        Contact = "Khalid Hassan",
                        Email = "khalid@homemaint.qa",
                        Phone = "+974 4444 3456",
                        Services = "Maintenance",
                        Address = "Al Sadd, Doha",
                        Status = "Active",
                        CreatedAt = DateTime.UtcNow
                    }
                };
                await _context.Suppliers.AddRangeAsync(suppliers);
            }

            // Seed SystemUsers if empty
            if (!await _context.SystemUsers.AnyAsync())
            {
                var systemUsers = new List<SystemUser>
                {
                    new SystemUser
                    {
                        Name = "Super Admin",
                        Email = "admin@dotech.qa",
                        Role = "Super Admin",
                        Status = "Active",
                        CreatedAt = DateTime.UtcNow
                    },
                    new SystemUser
                    {
                        Name = "Fatima Hassan",
                        Email = "fatima.h@dotech.qa",
                        Role = "Admin",
                        Status = "Active",
                        CreatedAt = DateTime.UtcNow
                    },
                    new SystemUser
                    {
                        Name = "Ahmed Support",
                        Email = "ahmed.s@dotech.qa",
                        Role = "Support",
                        Status = "Active",
                        CreatedAt = DateTime.UtcNow
                    }
                };
                await _context.SystemUsers.AddRangeAsync(systemUsers);
            }

            await _context.SaveChangesAsync();

            return Ok(new
            {
                success = true,
                message = "Database migrated and seeded successfully!",
                data = new
                {
                    customersCount = await _context.Customers.CountAsync(),
                    suppliersCount = await _context.Suppliers.CountAsync(),
                    systemUsersCount = await _context.SystemUsers.CountAsync()
                }
            });
        }
        catch (Exception ex)
        {
            return StatusCode(500, new
            {
                success = false,
                message = "Database migration failed",
                error = ex.Message,
                innerError = ex.InnerException?.Message
            });
        }
    }

    /// <summary>
    /// Check database connection status
    /// </summary>
    [HttpGet("status")]
    public async Task<IActionResult> GetDatabaseStatus()
    {
        try
        {
            var canConnect = await _context.Database.CanConnectAsync();
            var pendingMigrations = await _context.Database.GetPendingMigrationsAsync();
            var appliedMigrations = await _context.Database.GetAppliedMigrationsAsync();

            return Ok(new
            {
                connected = canConnect,
                pendingMigrations = pendingMigrations.ToList(),
                appliedMigrations = appliedMigrations.ToList(),
                tablesExist = new
                {
                    customers = await _context.Customers.AnyAsync(),
                    suppliers = await _context.Suppliers.AnyAsync(),
                    systemUsers = await _context.SystemUsers.AnyAsync()
                }
            });
        }
        catch (Exception ex)
        {
            return StatusCode(500, new
            {
                connected = false,
                error = ex.Message
            })
;
        }
    }

    /// <summary>
    /// Create a test superadmin user for testing
    /// </summary>
    [HttpPost("create-test-admin")]
    public async Task<IActionResult> CreateTestAdmin()
    {
        try
        {
            var testUser = new ApplicationUser
            {
                UserName = "test@dotech.qa",
                Email = "test@dotech.qa",
                FullName = "Test Administrator",
                IsActive = true,
                EmailConfirmed = true
            };

            var existingUser = await _userManager.FindByEmailAsync("test@dotech.qa");
            if (existingUser != null)
            {
                return Ok(new
                {
                    success = false,
                    message = "Test user already exists",
                    email = "test@dotech.qa"
                });
            }

            var result = await _userManager.CreateAsync(testUser, "Test@123");
            if (result.Succeeded)
            {
                await _userManager.AddToRoleAsync(testUser, "SuperAdmin");
                return Ok(new
                {
                    success = true,
                    message = "Test SuperAdmin created successfully!",
                    credentials = new
                    {
                        email = "test@dotech.qa",
                        password = "Test@123",
                        role = "SuperAdmin"
                    }
                });
            }
            else
            {
                return BadRequest(new
                {
                    success = false,
                    message = "Failed to create test user",
                    errors = result.Errors.Select(e => e.Description)
                });
            }
        }
        catch (Exception ex)
        {
            return StatusCode(500, new
            {
                success = false,
                message = "Error creating test user",
                error = ex.Message
            });
        }
    }
}
