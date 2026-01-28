using Dotech.Domain.Entities;
using Microsoft.EntityFrameworkCore;

namespace Dotech.Infrastructure.Persistence;

public class DotechDbContext : DbContext
{
    public DotechDbContext(DbContextOptions<DotechDbContext> options) : base(options)
    {
    }

    // Core entities
    public DbSet<User> Users => Set<User>();
    public DbSet<Role> Roles => Set<Role>();
    public DbSet<UserRole> UserRoles => Set<UserRole>();
    public DbSet<Provider> Providers => Set<Provider>();
    public DbSet<Category> Categories => Set<Category>();
    public DbSet<Service> Services => Set<Service>();
    public DbSet<ProviderCategory> ProviderCategories => Set<ProviderCategory>();
    
    // Booking related
    public DbSet<Booking> Bookings => Set<Booking>();
    public DbSet<BookingStatusHistory> BookingStatusHistory => Set<BookingStatusHistory>();
    public DbSet<Address> Addresses => Set<Address>();
    
    // Financial
    public DbSet<Payment> Payments => Set<Payment>();
    public DbSet<Commission> Commissions => Set<Commission>();
    public DbSet<ProviderPayout> ProviderPayouts => Set<ProviderPayout>();
    public DbSet<CommissionRule> CommissionRules => Set<CommissionRule>();
    
    // Reviews and ratings
    public DbSet<Review> Reviews => Set<Review>();
    
    // Provider management
    public DbSet<ProviderAvailability> ProviderAvailability => Set<ProviderAvailability>();
    public DbSet<ProviderUnavailableDate> ProviderUnavailableDates => Set<ProviderUnavailableDate>();
    public DbSet<PortfolioPhoto> PortfolioPhotos => Set<PortfolioPhoto>();
    
    // System
    public DbSet<Notification> Notifications => Set<Notification>();
    public DbSet<AuditLog> AuditLogs => Set<AuditLog>();
    public DbSet<RefreshToken> RefreshTokens => Set<RefreshToken>();

    // Admin Management
    public DbSet<Customer> Customers => Set<Customer>();
    public DbSet<Supplier> Suppliers => Set<Supplier>();
    public DbSet<SystemUser> SystemUsers => Set<SystemUser>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        // Apply all entity configurations from assembly
        modelBuilder.ApplyConfigurationsFromAssembly(typeof(DotechDbContext).Assembly);

        // Configure enums to be stored as strings
        modelBuilder.Entity<Booking>()
            .Property(b => b.Status)
            .HasConversion<string>();

        modelBuilder.Entity<Payment>()
            .Property(p => p.Status)
            .HasConversion<string>();

        modelBuilder.Entity<Provider>()
            .Property(p => p.VerificationStatus)
            .HasConversion<string>();

        modelBuilder.Entity<Service>()
            .Property(s => s.PricingType)
            .HasConversion<string>();

        modelBuilder.Entity<Notification>()
            .Property(n => n.Status)
            .HasConversion<string>();

        modelBuilder.Entity<ProviderPayout>()
            .Property(p => p.Status)
            .HasConversion<string>();

        // Configure composite keys
        modelBuilder.Entity<UserRole>()
            .HasKey(ur => new { ur.UserId, ur.RoleId });

        modelBuilder.Entity<ProviderCategory>()
            .HasKey(pc => new { pc.ProviderId, pc.CategoryId });

        // Configure decimal precision
        ConfigureDecimalPrecision(modelBuilder);

        // Configure cascade delete behavior to prevent circular cascade paths
        ConfigureCascadeDeleteBehavior(modelBuilder);

        // Configure query filters for soft delete
        ConfigureSoftDeleteFilters(modelBuilder);
    }

    private void ConfigureDecimalPrecision(ModelBuilder modelBuilder)
    {
        // Provider ratings
        modelBuilder.Entity<Provider>()
            .Property(p => p.AverageRating)
            .HasPrecision(3, 2);

        modelBuilder.Entity<Provider>()
            .Property(p => p.CompletionRate)
            .HasPrecision(5, 2);

        // Booking prices
        modelBuilder.Entity<Booking>()
            .Property(b => b.BasePrice)
            .HasPrecision(10, 2);

        modelBuilder.Entity<Booking>()
            .Property(b => b.FinalPrice)
            .HasPrecision(10, 2);

        modelBuilder.Entity<Booking>()
            .Property(b => b.DistanceKm)
            .HasPrecision(6, 2);

        modelBuilder.Entity<Booking>()
            .Property(b => b.DistanceMultiplier)
            .HasPrecision(4, 2);

        // Service prices
        modelBuilder.Entity<Service>()
            .Property(s => s.BasePrice)
            .HasPrecision(10, 2);

        modelBuilder.Entity<Service>()
            .Property(s => s.MinimumCharge)
            .HasPrecision(10, 2);

        // Payment amounts
        modelBuilder.Entity<Payment>()
            .Property(p => p.Amount)
            .HasPrecision(10, 2);

        modelBuilder.Entity<Payment>()
            .Property(p => p.RefundAmount)
            .HasPrecision(10, 2);

        // Commission
        modelBuilder.Entity<Commission>()
            .Property(c => c.BookingAmount)
            .HasPrecision(10, 2);

        modelBuilder.Entity<Commission>()
            .Property(c => c.CommissionPercentage)
            .HasPrecision(5, 2);

        modelBuilder.Entity<Commission>()
            .Property(c => c.CommissionAmount)
            .HasPrecision(10, 2);

        modelBuilder.Entity<Commission>()
            .Property(c => c.ProviderPayout)
            .HasPrecision(10, 2);

        // Payout
        modelBuilder.Entity<ProviderPayout>()
            .Property(p => p.Amount)
            .HasPrecision(10, 2);

        // Commission rules
        modelBuilder.Entity<CommissionRule>()
            .Property(c => c.CommissionPercentage)
            .HasPrecision(5, 2);

        // Address coordinates
        modelBuilder.Entity<Address>()
            .Property(a => a.Latitude)
            .HasPrecision(10, 8);

        modelBuilder.Entity<Address>()
            .Property(a => a.Longitude)
            .HasPrecision(11, 8);
    }

    private void ConfigureCascadeDeleteBehavior(ModelBuilder modelBuilder)
    {
        // Prevent circular cascade paths by setting specific relationships to NoAction
        // SQL Server doesn't allow multiple cascade paths to the same table
        
        // Booking relationships - Critical to break cycles
        modelBuilder.Entity<Booking>()
            .HasOne(b => b.Provider)
            .WithMany(p => p.Bookings)
            .HasForeignKey(b => b.ProviderId)
            .OnDelete(DeleteBehavior.NoAction);
        
        modelBuilder.Entity<Booking>()
            .HasOne(b => b.Customer)
            .WithMany(u => u.BookingsAsCustomer)
            .HasForeignKey(b => b.CustomerId)
            .OnDelete(DeleteBehavior.NoAction);
        
        // Service relationship - let EF conventions handle it
        modelBuilder.Entity<Booking>()
            .HasOne(b => b.Service)
            .WithMany(s => s.Bookings)
            .HasForeignKey(b => b.ServiceId)
            .OnDelete(DeleteBehavior.NoAction);
        
        modelBuilder.Entity<Booking>()
            .HasOne(b => b.Address)
            .WithMany(a => a.Bookings)
            .HasForeignKey(b => b.AddressId)
            .OnDelete(DeleteBehavior.NoAction);
        
        // Payment relationships
        modelBuilder.Entity<Payment>()
            .HasOne(p => p.Booking)
            .WithOne(b => b.Payment)
            .OnDelete(DeleteBehavior.NoAction);
        
        // Review relationships
        modelBuilder.Entity<Review>()
            .HasOne(r => r.Provider)
            .WithMany(p => p.Reviews)
            .OnDelete(DeleteBehavior.NoAction);
        
        modelBuilder.Entity<Review>()
            .HasOne(r => r.Customer)
            .WithMany(u => u.Reviews)
            .OnDelete(DeleteBehavior.NoAction);
        
        modelBuilder.Entity<Review>()
            .HasOne(r => r.Booking)
            .WithOne(b => b.Review)
            .OnDelete(DeleteBehavior.NoAction);
        
        // Commission relationships
        modelBuilder.Entity<Commission>()
            .HasOne(c => c.Booking)
            .WithOne(b => b.Commission)
            .OnDelete(DeleteBehavior.NoAction);
        
        // BookingStatusHistory
        modelBuilder.Entity<BookingStatusHistory>()
            .HasOne(bsh => bsh.Booking)
            .WithMany(b => b.StatusHistory)
            .OnDelete(DeleteBehavior.NoAction);
        
        // Address relationships
        modelBuilder.Entity<Address>()
            .HasOne(a => a.User)
            .WithMany(u => u.Addresses)
            .OnDelete(DeleteBehavior.NoAction);
        
        // Service relationships
        modelBuilder.Entity<Service>()
            .HasOne(s => s.Provider)
            .WithMany(p => p.Services)
            .HasForeignKey(s => s.ProviderId)
            .OnDelete(DeleteBehavior.NoAction);
    }

    private void ConfigureSoftDeleteFilters(ModelBuilder modelBuilder)
    {
        // Apply soft delete filter to entities with IsDeleted property
        modelBuilder.Entity<User>().HasQueryFilter(u => !u.IsDeleted);
        modelBuilder.Entity<Provider>().HasQueryFilter(p => !p.IsDeleted);
        modelBuilder.Entity<Category>().HasQueryFilter(c => !c.IsDeleted);
        modelBuilder.Entity<Service>().HasQueryFilter(s => !s.IsDeleted);
        modelBuilder.Entity<Booking>().HasQueryFilter(b => !b.IsDeleted);
        modelBuilder.Entity<Address>().HasQueryFilter(a => !a.IsDeleted);
        modelBuilder.Entity<Review>().HasQueryFilter(r => !r.IsDeleted);
        modelBuilder.Entity<PortfolioPhoto>().HasQueryFilter(p => !p.IsDeleted);
    }

    public override Task<int> SaveChangesAsync(CancellationToken cancellationToken = default)
    {
        // Update timestamps before saving
        var entries = ChangeTracker.Entries()
            .Where(e => e.Entity is Domain.Common.BaseEntity && 
                       (e.State == EntityState.Added || e.State == EntityState.Modified));

        foreach (var entry in entries)
        {
            var entity = (Domain.Common.BaseEntity)entry.Entity;

            if (entry.State == EntityState.Added)
            {
                entity.CreatedAt = DateTime.UtcNow;
            }

            entity.UpdatedAt = DateTime.UtcNow;
        }

        return base.SaveChangesAsync(cancellationToken);
    }
}
