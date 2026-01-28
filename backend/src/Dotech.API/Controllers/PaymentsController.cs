using Dotech.Domain.Entities;
using Dotech.Infrastructure.Persistence;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace Dotech.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class PaymentsController : ControllerBase
{
    private readonly DotechDbContext _context;

    public PaymentsController(DotechDbContext context)
    {
        _context = context;
    }

    [HttpGet]
    public async Task<ActionResult<IEnumerable<object>>> GetAll()
    {
        var payments = await _context.Payments
            .Include(p => p.Booking)
                .ThenInclude(b => b.Customer)
            .Include(p => p.Booking)
                .ThenInclude(b => b.Service)
            .OrderByDescending(p => p.CreatedAt)
            .Select(p => new
            {
                p.Id,
                p.BookingId,
                BookingReference = p.Booking.BookingReference,
                CustomerName = p.Booking.Customer.FullName,
                ServiceName = p.Booking.Service.Name,
                p.Amount,
                p.Currency,
                p.Status,
                p.PaymentMethod,
                p.GatewayTransactionId,
                p.PaidAt,
                p.CreatedAt
            })
            .ToListAsync();

        return Ok(payments);
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<object>> GetById(int id)
    {
        var payment = await _context.Payments
            .Include(p => p.Booking)
                .ThenInclude(b => b.Customer)
            .Include(p => p.Booking)
                .ThenInclude(b => b.Provider)
                    .ThenInclude(pr => pr.User)
            .Include(p => p.Booking)
                .ThenInclude(b => b.Service)
            .FirstOrDefaultAsync(p => p.Id == id);

        if (payment == null) return NotFound();

        return Ok(new
        {
            payment.Id,
            payment.BookingId,
            BookingReference = payment.Booking.BookingReference,
            CustomerName = payment.Booking.Customer.FullName,
            CustomerEmail = payment.Booking.Customer.Email,
            ProviderName = payment.Booking.Provider.User.FullName,
            ServiceName = payment.Booking.Service.Name,
            payment.Amount,
            payment.Currency,
            payment.Status,
            payment.PaymentMethod,
            payment.GatewayTransactionId,
            payment.PaidAt,
            payment.CreatedAt,
            CommissionAmount = payment.Booking.BasePrice * 0.15m // Mocking 15%
        });
    }

    [HttpPost("generate-receipt/{id}")]
    public async Task<ActionResult> GenerateReceipt(int id)
    {
        // This would normally return a PDF, but for now we'll just confirm metadata
        var payment = await _context.Payments.FindAsync(id);
        if (payment == null) return NotFound();
        
        return Ok(new { success = true, message = "Receipt generated", receiptId = $"REC-{payment.Id}" });
    }
}
