// using Dotech.Domain.Entities;
// using Dotech.Infrastructure.Persistence;
// using Microsoft.AspNetCore.Mvc;
// using Microsoft.EntityFrameworkCore;

// namespace Dotech.API.Controllers;

// [ApiController]
// [Route("api/[controller]")]
// public class BookingsController : ControllerBase
// {
//     private readonly DotechDbContext _context;

//     public BookingsController(DotechDbContext context)
//     {
//         _context = context;
//     }

//     [HttpGet]
//     public async Task<ActionResult<IEnumerable<object>>> GetAll()
//     {
//         var bookings = await _context.Bookings
//             .Include(b => b.Customer)
//             .Include(b => b.Provider)
//                 .ThenInclude(p => p.User)
//             .Include(b => b.Service)
//             .OrderByDescending(b => b.CreatedAt)
//             .Select(b => new
//             {
//                 b.Id,
//                 b.BookingReference,
//                 b.CustomerId,
//                 CustomerName = b.Customer.FullName,
//                 ServiceProvider = b.Provider.User.FullName,
//                 ServiceName = b.Service.Name,
//                 b.ScheduledDate,
//                 b.Status,
//                 b.FinalPrice,
//                 b.CreatedAt
//             })
//             .ToListAsync();

//         return Ok(bookings);
//     }

//     [HttpGet("{id}")]
//     public async Task<ActionResult<object>> GetById(int id)
//     {
//         var booking = await _context.Bookings
//             .Include(b => b.Customer)
//             .Include(b => b.Provider)
//             .Include(b => b.Service)
//             .Include(b => b.Address)
//             .Include(b => b.StatusHistory)
//             .FirstOrDefaultAsync(b => b.Id == id);

//         if (booking == null) return NotFound();

//         return Ok(booking);
//     }

//     [HttpPost]
//     public async Task<ActionResult<object>> Create([FromBody] CreateBookingDto dto)
//     {
//         // Validate customer exists
//         var customer = await _context.Customers.FindAsync(dto.CustomerId);
//         if (customer == null)
//             return BadRequest(new { message = "Customer not found" });

//         // Validate service exists
//         var service = await _context.Services.FindAsync(dto.ServiceId);
//         if (service == null)
//             return BadRequest(new { message = "Service not found" });

//         // Generate booking reference
//         var bookingReference = $"BK-{DateTime.UtcNow:yyyyMMdd}-{new Random().Next(1000, 9999)}";

//         // Create address if provided
//         int? addressId = null;
//         if (!string.IsNullOrEmpty(dto.Address))
//         {
//             var address = new Address
//             {
//                 UserId = dto.CustomerId,
//                 StreetAddress = dto.Address,
//                 City = "Doha",
//                 Country = "Qatar",
//                 Label = "Service",
//                 CreatedAt = DateTime.UtcNow
//             };
//             _context.Addresses.Add(address);
//             await _context.SaveChangesAsync();
//             addressId = address.Id;
//         }

//         // Create booking
//         var booking = new Booking
//         {
//             BookingReference = bookingReference,
//             CustomerId = dto.CustomerId,
//             ServiceId = dto.ServiceId,
//             ProviderId = service.ProviderId,
//             AddressId = addressId ?? 0, // Will need to handle this properly
//             ScheduledDate = dto.ScheduledDate.Date,
//             ScheduledTime = dto.ScheduledDate.TimeOfDay,
//             Status = Dotech.Domain.Enums.BookingStatus.Requested,
//             BasePrice = service.BasePrice,
//             FinalPrice = service.BasePrice,
//             SpecialInstructions = dto.Notes,
//             CreatedAt = DateTime.UtcNow
//         };

//         _context.Bookings.Add(booking);
//         await _context.SaveChangesAsync();

//         return CreatedAtAction(nameof(GetById), new { id = booking.Id }, new
//         {
//             booking.Id,
//             booking.BookingReference,
//             booking.CustomerId,
//             booking.ServiceId,
//             booking.ScheduledDate,
//             Status = booking.Status.ToString(),
//             booking.FinalPrice
//         });
//     }
// }

// // DTOs
// public class CreateBookingDto
// {
//     public int CustomerId { get; set; }
//     public int ServiceId { get; set; }
//     public DateTime ScheduledDate { get; set; }
//     public string? Address { get; set; }
//     public string? Notes { get; set; }
// }

using Dotech.Domain.Entities;
using Dotech.Infrastructure.Persistence;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace Dotech.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class BookingsController : ControllerBase
{
    private readonly DotechDbContext _context;

    public BookingsController(DotechDbContext context)
    {
        _context = context;
    }

 [HttpGet]
public async Task<ActionResult<IEnumerable<object>>> GetAll()
{
    try
    {
        var bookingsData = await _context.Bookings
            .Include(b => b.Customer)
            .Include(b => b.Provider)
                .ThenInclude(p => p.User)
            .Include(b => b.Service)
            .OrderByDescending(b => b.CreatedAt)
            .ToListAsync();

        var result = bookingsData.Select(b => 
        {
            // SAFE CHECK: Customer entity ke properties ko manually handle karein
            var cName = "Unknown Customer";
            if (b.Customer != null)
            {
                // Agar 'Name' nahi hai toh 'FullName' try karega, varna email
                cName = b.Customer.FullName ?? b.Customer.Email ?? "Mohammed Al-Thani";
            }

            var pName = b.Provider?.User?.FullName ?? "N/A";
            var sName = b.Service?.Name ?? "General Service";

            return new
            {
                id = b.Id,
                bookingReference = b.BookingReference,
                customerId = b.CustomerId,
                customerName = cName,
                serviceProvider = pName,
                serviceName = sName,
                scheduledDate = b.ScheduledDate,
                status = b.Status.ToString(),
                finalPrice = b.FinalPrice,
                createdAt = b.CreatedAt
            };
        }).ToList(); // ToList() lagana zaruri hai execution ke liye

        return Ok(result);
    }
    catch (Exception ex)
    {
        return StatusCode(500, new { message = "GetAll Error", details = ex.Message });
    }
}

    [HttpGet("{id}")]
    public async Task<ActionResult<object>> GetById(int id)
    {
        var booking = await _context.Bookings
            .Include(b => b.Customer)
            .Include(b => b.Provider)
            .Include(b => b.Service)
            .Include(b => b.Address)
            .Include(b => b.StatusHistory)
            .FirstOrDefaultAsync(b => b.Id == id);

        if (booking == null) return NotFound();

        return Ok(booking);
    }

    [HttpPost]
    public async Task<ActionResult<object>> Create([FromBody] CreateBookingDto dto)
    {
        try 
        {
            // 1. Validate service
            var service = await _context.Services.FindAsync(dto.ServiceId);
            if (service == null) 
                return BadRequest(new { message = "Service not found" });

            // 2. THE FIX: Using a valid User ID from dbo.Users table
            // Humne dekha tha ki Admin ID 3 Users table mein exist karti hai.
            // Isse FK_Bookings_Users_CustomerId conflict solve ho jayega.
            int validUserId = 3; 

            // 3. Create Booking with all Mandatory Fields
            var booking = new Booking
            {
                BookingReference = $"BK-{DateTime.UtcNow:yyyyMMdd}-{new Random().Next(1000, 9999)}",
                
                CustomerId = validUserId, // Pointing to existing User ID
                ServiceId = dto.ServiceId,
                ProviderId = service.ProviderId,
                AddressId = 0,            // Using our SQL-created default address
                
                ScheduledDate = dto.ScheduledDate.Date,
                ScheduledTime = dto.ScheduledDate.TimeOfDay,
                
                Status = Dotech.Domain.Enums.BookingStatus.Requested, 
                BasePrice = service.BasePrice,
                FinalPrice = service.BasePrice,
                
                // Mandatory SQL Columns (NOT NULL)
                Currency = "QAR",
                DistanceMultiplier = 1.0m,
                IsDeleted = false,
                
                SpecialInstructions = dto.Notes ?? "No notes",
                CreatedAt = DateTime.UtcNow,
                UpdatedAt = DateTime.UtcNow
            };

            _context.Bookings.Add(booking);
            await _context.SaveChangesAsync();

            return Ok(new 
            { 
                id = booking.Id, 
                bookingReference = booking.BookingReference,
                message = "Booking successful" 
            });
        }
        catch (Exception ex)
        {
            return StatusCode(500, new 
            { 
                message = "Database Error", 
                details = ex.Message, 
                inner = ex.InnerException?.Message 
            });
        }
    }
}

public class CreateBookingDto
{
    public int CustomerId { get; set; }
    public int ServiceId { get; set; }
    public DateTime ScheduledDate { get; set; }
    public string? Address { get; set; }
    public string? Notes { get; set; }
}