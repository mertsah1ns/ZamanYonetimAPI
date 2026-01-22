using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ZamanYonetimi.API.Data;
using ZamanYonetimi.API.Helpers;
using ZamanYonetimi.API.Models.DTOs;

namespace ZamanYonetimi.API.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class TimeEntriesController : ControllerBase
{
    private readonly ApplicationDbContext _context;

    public TimeEntriesController(ApplicationDbContext context)
    {
        _context = context;
    }

    private Guid GetUserId()
    {
        var userIdClaim = User.FindFirst(System.Security.Claims.ClaimTypes.NameIdentifier);
        return Guid.Parse(userIdClaim?.Value ?? throw new UnauthorizedAccessException());
    }

    // GET: api/timeentries
    [HttpGet]
    public async Task<ActionResult<IEnumerable<TimeEntryResponse>>> GetTimeEntries()
    {
        var userId = GetUserId();
        var timeEntries = await _context.TimeEntries
            .Where(t => t.UserId == userId)
            .OrderByDescending(t => t.Date)
            .ThenByDescending(t => t.StartTime)
            .ToListAsync();

        return Ok(timeEntries.Select(MappingHelper.ToTimeEntryResponse));
    }

    // GET: api/timeentries/{id}
    [HttpGet("{id}")]
    public async Task<ActionResult<TimeEntryResponse>> GetTimeEntry(string id)
    {
        if (!Guid.TryParse(id, out var guidId))
        {
            return BadRequest(new { message = "Geçersiz ID formatı" });
        }

        var userId = GetUserId();
        var timeEntry = await _context.TimeEntries
            .FirstOrDefaultAsync(t => t.Id == guidId && t.UserId == userId);

        if (timeEntry == null)
        {
            return NotFound();
        }

        return Ok(MappingHelper.ToTimeEntryResponse(timeEntry));
    }

    // POST: api/timeentries
    [HttpPost]
    public async Task<ActionResult<TimeEntryResponse>> PostTimeEntry([FromBody] CreateTimeEntryRequest request)
    {
        var userId = GetUserId();
        var timeEntry = MappingHelper.FromCreateTimeEntryRequest(request, userId);

        _context.TimeEntries.Add(timeEntry);
        await _context.SaveChangesAsync();

        return CreatedAtAction(nameof(GetTimeEntry), new { id = timeEntry.Id.ToString() }, MappingHelper.ToTimeEntryResponse(timeEntry));
    }

    // PUT: api/timeentries/{id}
    [HttpPut("{id}")]
    public async Task<IActionResult> PutTimeEntry(string id, [FromBody] UpdateTimeEntryRequest request)
    {
        if (!Guid.TryParse(id, out var guidId))
        {
            return BadRequest(new { message = "Geçersiz ID formatı" });
        }

        var userId = GetUserId();
        var existingTimeEntry = await _context.TimeEntries
            .FirstOrDefaultAsync(t => t.Id == guidId && t.UserId == userId);

        if (existingTimeEntry == null)
        {
            return NotFound();
        }

        if (!string.IsNullOrEmpty(request.StartTime) && DateTime.TryParse(request.StartTime, out var startTime))
        {
            existingTimeEntry.StartTime = startTime.Kind == DateTimeKind.Unspecified 
                ? DateTime.SpecifyKind(startTime, DateTimeKind.Utc) 
                : (startTime.Kind == DateTimeKind.Local ? startTime.ToUniversalTime() : startTime);
        }

        if (request.EndTime != null)
        {
            if (DateTime.TryParse(request.EndTime, out var endTime))
            {
                existingTimeEntry.EndTime = endTime.Kind == DateTimeKind.Unspecified 
                    ? DateTime.SpecifyKind(endTime, DateTimeKind.Utc) 
                    : (endTime.Kind == DateTimeKind.Local ? endTime.ToUniversalTime() : endTime);
            }
            else
            {
                existingTimeEntry.EndTime = null;
            }
        }

        if (request.Duration.HasValue)
        {
            existingTimeEntry.Duration = request.Duration;
        }

        if (!string.IsNullOrEmpty(request.Date) && DateTime.TryParse(request.Date, out var date))
        {
            existingTimeEntry.Date = date.Kind == DateTimeKind.Unspecified 
                ? DateTime.SpecifyKind(date, DateTimeKind.Utc) 
                : (date.Kind == DateTimeKind.Local ? date.ToUniversalTime() : date);
        }

        try
        {
            await _context.SaveChangesAsync();
        }
        catch (DbUpdateConcurrencyException)
        {
            if (!TimeEntryExists(guidId))
            {
                return NotFound();
            }
            else
            {
                throw;
            }
        }

        return NoContent();
    }

    // DELETE: api/timeentries/{id}
    [HttpDelete("{id}")]
    public async Task<IActionResult> DeleteTimeEntry(string id)
    {
        if (!Guid.TryParse(id, out var guidId))
        {
            return BadRequest(new { message = "Geçersiz ID formatı" });
        }

        var userId = GetUserId();
        var timeEntry = await _context.TimeEntries
            .FirstOrDefaultAsync(t => t.Id == guidId && t.UserId == userId);

        if (timeEntry == null)
        {
            return NotFound();
        }

        _context.TimeEntries.Remove(timeEntry);
        await _context.SaveChangesAsync();

        return NoContent();
    }

    private bool TimeEntryExists(Guid id)
    {
        return _context.TimeEntries.Any(e => e.Id == id);
    }
}

