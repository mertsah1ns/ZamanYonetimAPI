using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ZamanYonetimi.API.Data;
using ZamanYonetimi.API.Helpers;
using ZamanYonetimi.API.Models;
using ZamanYonetimi.API.Models.DTOs;

namespace ZamanYonetimi.API.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class CalendarController : ControllerBase
{
    private readonly ApplicationDbContext _context;

    public CalendarController(ApplicationDbContext context)
    {
        _context = context;
    }

    private Guid GetUserId()
    {
        var userIdClaim = User.FindFirst(System.Security.Claims.ClaimTypes.NameIdentifier);
        return Guid.Parse(userIdClaim?.Value ?? throw new UnauthorizedAccessException());
    }

    // GET: api/calendar
    [HttpGet]
    public async Task<ActionResult<IEnumerable<CalendarEventResponse>>> GetEvents()
    {
        var userId = GetUserId();
        var events = await _context.CalendarEvents
            .Where(e => e.UserId == userId)
            .OrderBy(e => e.Date)
            .ToListAsync();

        return Ok(events.Select(MappingHelper.ToCalendarEventResponse));
    }

    // GET: api/calendar/{id}
    [HttpGet("{id}")]
    public async Task<ActionResult<CalendarEventResponse>> GetEvent(string id)
    {
        if (!Guid.TryParse(id, out var guidId))
        {
            return BadRequest(new { message = "Geçersiz ID formatı" });
        }

        var userId = GetUserId();
        var calendarEvent = await _context.CalendarEvents
            .FirstOrDefaultAsync(e => e.Id == guidId && e.UserId == userId);

        if (calendarEvent == null)
        {
            return NotFound();
        }

        return Ok(MappingHelper.ToCalendarEventResponse(calendarEvent));
    }

    // GET: api/calendar/date/{date}
    [HttpGet("date/{date}")]
    public async Task<ActionResult<IEnumerable<CalendarEventResponse>>> GetEventsByDate(string date)
    {
        var userId = GetUserId();
        
        if (!DateTime.TryParse(date, out var parsedDate))
        {
            return BadRequest(new { message = "Geçersiz tarih formatı." });
        }

        // Ensure UTC for comparison
        var utcDate = parsedDate.Kind == DateTimeKind.Unspecified 
            ? DateTime.SpecifyKind(parsedDate, DateTimeKind.Utc) 
            : (parsedDate.Kind == DateTimeKind.Local ? parsedDate.ToUniversalTime() : parsedDate);

        var events = await _context.CalendarEvents
            .Where(e => e.UserId == userId && e.Date.Date == utcDate.Date)
            .OrderBy(e => e.Date)
            .ToListAsync();

        return Ok(events.Select(MappingHelper.ToCalendarEventResponse));
    }

    // POST: api/calendar
    [HttpPost]
    public async Task<ActionResult<CalendarEventResponse>> PostEvent([FromBody] CreateCalendarEventRequest request)
    {
        var userId = GetUserId();
        var calendarEvent = MappingHelper.FromCreateCalendarEventRequest(request, userId);

        _context.CalendarEvents.Add(calendarEvent);
        await _context.SaveChangesAsync();

        return CreatedAtAction(nameof(GetEvent), new { id = calendarEvent.Id.ToString() }, MappingHelper.ToCalendarEventResponse(calendarEvent));
    }

    // DELETE: api/calendar/{id}
    [HttpDelete("{id}")]
    public async Task<IActionResult> DeleteEvent(string id)
    {
        if (!Guid.TryParse(id, out var guidId))
        {
            return BadRequest(new { message = "Geçersiz ID formatı" });
        }

        var userId = GetUserId();
        var calendarEvent = await _context.CalendarEvents
            .FirstOrDefaultAsync(e => e.Id == guidId && e.UserId == userId);
        
        if (calendarEvent == null)
        {
            return NotFound();
        }

        _context.CalendarEvents.Remove(calendarEvent);
        await _context.SaveChangesAsync();

        return NoContent();
    }
}

