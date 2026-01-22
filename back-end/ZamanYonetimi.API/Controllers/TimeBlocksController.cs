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
public class TimeBlocksController : ControllerBase
{
    private readonly ApplicationDbContext _context;

    public TimeBlocksController(ApplicationDbContext context)
    {
        _context = context;
    }

    private Guid GetUserId()
    {
        var userIdClaim = User.FindFirst(System.Security.Claims.ClaimTypes.NameIdentifier);
        return Guid.Parse(userIdClaim?.Value ?? throw new UnauthorizedAccessException());
    }

    // GET: api/timeblocks
    [HttpGet]
    public async Task<ActionResult<IEnumerable<TimeBlockResponse>>> GetTimeBlocks()
    {
        var userId = GetUserId();
        var timeBlocks = await _context.TimeBlocks
            .Where(t => t.UserId == userId)
            .OrderBy(t => t.Date)
            .ThenBy(t => t.StartTime)
            .ToListAsync();

        return Ok(timeBlocks.Select(MappingHelper.ToTimeBlockResponse));
    }

    // GET: api/timeblocks/{id}
    [HttpGet("{id}")]
    public async Task<ActionResult<TimeBlockResponse>> GetTimeBlock(string id)
    {
        if (!Guid.TryParse(id, out var guidId))
        {
            return BadRequest(new { message = "Geçersiz ID formatı" });
        }

        var userId = GetUserId();
        var timeBlock = await _context.TimeBlocks
            .FirstOrDefaultAsync(t => t.Id == guidId && t.UserId == userId);

        if (timeBlock == null)
        {
            return NotFound();
        }

        return Ok(MappingHelper.ToTimeBlockResponse(timeBlock));
    }

    // POST: api/timeblocks
    [HttpPost]
    public async Task<ActionResult<TimeBlockResponse>> PostTimeBlock([FromBody] CreateTimeBlockRequest request)
    {
        var userId = GetUserId();
        var timeBlock = MappingHelper.FromCreateTimeBlockRequest(request, userId);

        _context.TimeBlocks.Add(timeBlock);
        await _context.SaveChangesAsync();

        return CreatedAtAction(nameof(GetTimeBlock), new { id = timeBlock.Id.ToString() }, MappingHelper.ToTimeBlockResponse(timeBlock));
    }

    // PUT: api/timeblocks/{id}
    [HttpPut("{id}")]
    public async Task<IActionResult> PutTimeBlock(string id, [FromBody] UpdateTimeBlockRequest request)
    {
        if (!Guid.TryParse(id, out var guidId))
        {
            return BadRequest(new { message = "Geçersiz ID formatı" });
        }

        var userId = GetUserId();
        var existingTimeBlock = await _context.TimeBlocks
            .FirstOrDefaultAsync(t => t.Id == guidId && t.UserId == userId);

        if (existingTimeBlock == null)
        {
            return NotFound();
        }

        if (!string.IsNullOrEmpty(request.Date) && DateTime.TryParse(request.Date, out var date))
        {
            existingTimeBlock.Date = date.Kind == DateTimeKind.Unspecified 
                ? DateTime.SpecifyKind(date, DateTimeKind.Utc) 
                : (date.Kind == DateTimeKind.Local ? date.ToUniversalTime() : date);
        }

        if (!string.IsNullOrEmpty(request.StartTime))
            existingTimeBlock.StartTime = request.StartTime;

        if (!string.IsNullOrEmpty(request.EndTime))
            existingTimeBlock.EndTime = request.EndTime;

        if (request.TaskId != null)
        {
            if (Guid.TryParse(request.TaskId, out var taskId))
            {
                existingTimeBlock.TaskId = taskId;
            }
            else
            {
                existingTimeBlock.TaskId = null;
            }
        }

        if (request.Title != null)
            existingTimeBlock.Title = request.Title;

        if (request.Description != null)
            existingTimeBlock.Description = request.Description;

        if (request.Color != null)
            existingTimeBlock.Color = request.Color;

        try
        {
            await _context.SaveChangesAsync();
        }
        catch (DbUpdateConcurrencyException)
        {
            if (!TimeBlockExists(guidId))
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

    // DELETE: api/timeblocks/{id}
    [HttpDelete("{id}")]
    public async Task<IActionResult> DeleteTimeBlock(string id)
    {
        if (!Guid.TryParse(id, out var guidId))
        {
            return BadRequest(new { message = "Geçersiz ID formatı" });
        }

        var userId = GetUserId();
        var timeBlock = await _context.TimeBlocks
            .FirstOrDefaultAsync(t => t.Id == guidId && t.UserId == userId);

        if (timeBlock == null)
        {
            return NotFound();
        }

        _context.TimeBlocks.Remove(timeBlock);
        await _context.SaveChangesAsync();

        return NoContent();
    }

    private bool TimeBlockExists(Guid id)
    {
        return _context.TimeBlocks.Any(e => e.Id == id);
    }
}

