using Dotech.Domain.Entities;
using Dotech.Infrastructure.Persistence;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace Dotech.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ProvidersController : ControllerBase
{
    private readonly DotechDbContext _context;

    public ProvidersController(DotechDbContext context)
    {
        _context = context;
    }

    [HttpGet]
    public async Task<ActionResult<IEnumerable<object>>> GetAll()
    {
        var providers = await _context.Providers
            .Include(p => p.User)
            .Select(p => new
            {
                p.Id,
                p.UserId,
                Name = p.User.FullName,
                p.VerificationStatus,
                p.AverageRating,
                p.IsAvailable
            })
            .ToListAsync();

        return Ok(providers);
    }
}
