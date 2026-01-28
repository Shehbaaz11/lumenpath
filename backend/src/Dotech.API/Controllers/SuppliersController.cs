using Dotech.Application.Interfaces;
using Dotech.Domain.Entities;
using Microsoft.AspNetCore.Mvc;

namespace Dotech.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class SuppliersController : ControllerBase
{
    private readonly IRepository<Supplier> _supplierRepository;
    private readonly IUnitOfWork _unitOfWork;

    public SuppliersController(
        IRepository<Supplier> supplierRepository,
        IUnitOfWork unitOfWork)
    {
        _supplierRepository = supplierRepository;
        _unitOfWork = unitOfWork;
    }

    [HttpGet]
    public async Task<ActionResult<IEnumerable<SupplierDto>>> GetAll()
    {
        var suppliers = await _supplierRepository.GetAllAsync();
        var supplierDtos = suppliers.Select(s => new SupplierDto
        {
            Id = s.Id,
            Company = s.Company,
            Contact = s.Contact,
            Email = s.Email,
            Phone = s.Phone,
            Services = s.Services,
            Address = s.Address,
            Status = s.Status
        });

        return Ok(supplierDtos);
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<SupplierDto>> GetById(int id)
    {
        var supplier = await _supplierRepository.GetByIdAsync(id);
        
        if (supplier == null)
        {
            return NotFound();
        }

        var supplierDto = new SupplierDto
        {
            Id = supplier.Id,
            Company = supplier.Company,
            Contact = supplier.Contact,
            Email = supplier.Email,
            Phone = supplier.Phone,
            Services = supplier.Services,
            Address = supplier.Address,
            Status = supplier.Status
        };

        return Ok(supplierDto);
    }

    [HttpPost]
    public async Task<ActionResult<SupplierDto>> Create([FromBody] CreateSupplierDto dto)
    {
        var supplier = new Supplier
        {
            Company = dto.Company,
            Contact = dto.Contact,
            Email = dto.Email,
            Phone = dto.Phone,
            Services = dto.Services,
            Address = dto.Address,
            Status = dto.Status ?? "Active",
            CreatedAt = DateTime.UtcNow
        };

        await _supplierRepository.AddAsync(supplier);
        await _unitOfWork.SaveChangesAsync();

        var supplierDto = new SupplierDto
        {
            Id = supplier.Id,
            Company = supplier.Company,
            Contact = supplier.Contact,
            Email = supplier.Email,
            Phone = supplier.Phone,
            Services = supplier.Services,
            Address = supplier.Address,
            Status = supplier.Status
        };

        return CreatedAtAction(nameof(GetById), new { id = supplier.Id }, supplierDto);
    }

    [HttpPut("{id}")]
    public async Task<ActionResult<SupplierDto>> Update(int id, [FromBody] UpdateSupplierDto dto)
    {
        var supplier = await _supplierRepository.GetByIdAsync(id);
        
        if (supplier == null)
        {
            return NotFound();
        }

        supplier.Company = dto.Company ?? supplier.Company;
        supplier.Contact = dto.Contact ?? supplier.Contact;
        supplier.Email = dto.Email ?? supplier.Email;
        supplier.Phone = dto.Phone ?? supplier.Phone;
        supplier.Services = dto.Services ?? supplier.Services;
        supplier.Address = dto.Address ?? supplier.Address;
        supplier.Status = dto.Status ?? supplier.Status;
        supplier.UpdatedAt = DateTime.UtcNow;

        _supplierRepository.Update(supplier);
        await _unitOfWork.SaveChangesAsync();

        var supplierDto = new SupplierDto
        {
            Id = supplier.Id,
            Company = supplier.Company,
            Contact = supplier.Contact,
            Email = supplier.Email,
            Phone = supplier.Phone,
            Services = supplier.Services,
            Address = supplier.Address,
            Status = supplier.Status
        };

        return Ok(supplierDto);
    }

    [HttpDelete("{id}")]
    public async Task<ActionResult> Delete(int id)
    {
        var supplier = await _supplierRepository.GetByIdAsync(id);
        
        if (supplier == null)
        {
            return NotFound();
        }

        _supplierRepository.Remove(supplier);
        await _unitOfWork.SaveChangesAsync();

        return NoContent();
    }
}

// DTOs
public class SupplierDto
{
    public int Id { get; set; }
    public string Company { get; set; } = string.Empty;
    public string Contact { get; set; } = string.Empty;
    public string Email { get; set; } = string.Empty;
    public string Phone { get; set; } = string.Empty;
    public string Services { get; set; } = string.Empty;
    public string? Address { get; set; }
    public string Status { get; set; } = "Active";
}

public class CreateSupplierDto
{
    public string Company { get; set; } = string.Empty;
    public string Contact { get; set; } = string.Empty;
    public string Email { get; set; } = string.Empty;
    public string Phone { get; set; } = string.Empty;
    public string Services { get; set; } = string.Empty;
    public string? Address { get; set; }
    public string? Status { get; set; }
}

public class UpdateSupplierDto
{
    public string? Company { get; set; }
    public string? Contact { get; set; }
    public string? Email { get; set; }
    public string? Phone { get; set; }
    public string? Services { get; set; }
    public string? Address { get; set; }
    public string? Status { get; set; }
}
