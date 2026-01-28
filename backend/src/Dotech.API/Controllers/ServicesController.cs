using Dotech.Domain.Entities;
using Dotech.Infrastructure.Persistence;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace Dotech.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ServicesController : ControllerBase
{
    private readonly DotechDbContext _context;

    public ServicesController(DotechDbContext context)
    {
        _context = context;
    }

    [HttpGet]
    public async Task<ActionResult<IEnumerable<object>>> GetAll()
    {
        var services = await _context.Services
            .Include(s => s.Category)
            .Include(s => s.Provider)
                .ThenInclude(p => p.User)
            .Select(s => new
            {
                s.Id,
                s.Name,
                s.NameAr,
                s.CategoryId,
                CategoryName = s.Category.Name,
                s.ProviderId,
                ProviderName = s.Provider.User.FullName,
                s.BasePrice,
                s.PricingType,
                s.IsActive,
                s.Description
            })
            .ToListAsync();

        return Ok(services);
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<Service>> GetById(int id)
    {
        var service = await _context.Services.FindAsync(id);
        if (service == null) return NotFound();
        return service;
    }

    [HttpPost]
    public async Task<ActionResult<Service>> Create(Service service)
    {
        _context.Services.Add(service);
        await _context.SaveChangesAsync();
        return CreatedAtAction(nameof(GetById), new { id = service.Id }, service);
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> Update(int id, Service service)
    {
        if (id != service.Id) return BadRequest();
        _context.Entry(service).State = EntityState.Modified;
        try {
            await _context.SaveChangesAsync();
        } catch (DbUpdateConcurrencyException) {
            if (!ServiceExists(id)) return NotFound();
            throw;
        }
        return NoContent();
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(int id)
    {
        var service = await _context.Services.FindAsync(id);
        if (service == null) return NotFound();
        _context.Services.Remove(service);
        await _context.SaveChangesAsync();
        return NoContent();
    }

    private bool ServiceExists(int id) => _context.Services.Any(e => e.Id == id);
}
