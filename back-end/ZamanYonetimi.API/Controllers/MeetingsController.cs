using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ZamanYonetimi.API.Data;
using ZamanYonetimi.API.Helpers;
using ZamanYonetimi.API.Models.DTOs;
using System.Text.Json;
using static ZamanYonetimi.API.Models.DTOs.MeetingResponse;

namespace ZamanYonetimi.API.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class MeetingsController : ControllerBase
{
    private readonly ApplicationDbContext _context;

    public MeetingsController(ApplicationDbContext context)
    {
        _context = context;
    }

    private Guid GetUserId()
    {
        var userIdClaim = User.FindFirst(System.Security.Claims.ClaimTypes.NameIdentifier);
        return Guid.Parse(userIdClaim?.Value ?? throw new UnauthorizedAccessException());
    }

    // GET: api/meetings
    [HttpGet]
    public async Task<ActionResult<IEnumerable<MeetingResponse>>> GetMeetings()
    {
        var userId = GetUserId();
        var meetings = await _context.Meetings
            .Where(m => m.UserId == userId)
            .OrderByDescending(m => m.DateTime)
            .ToListAsync();

        return Ok(meetings.Select(MappingHelper.ToMeetingResponse));
    }

    // GET: api/meetings/{id}
    [HttpGet("{id}")]
    public async Task<ActionResult<MeetingResponse>> GetMeeting(string id)
    {
        if (!Guid.TryParse(id, out var guidId))
        {
            return BadRequest(new { message = "Geçersiz ID formatı" });
        }

        var userId = GetUserId();
        var meeting = await _context.Meetings
            .FirstOrDefaultAsync(m => m.Id == guidId && m.UserId == userId);

        if (meeting == null)
        {
            return NotFound();
        }

        return Ok(MappingHelper.ToMeetingResponse(meeting));
    }

    // POST: api/meetings
    [HttpPost]
    public async Task<ActionResult<MeetingResponse>> PostMeeting([FromBody] JsonElement body)
    {
        var userId = GetUserId();
        
        // Frontend "datetime" gönderiyor ama backend "dateTime" bekliyor, her ikisini de kabul et
        string dateTimeStr;
        if (body.TryGetProperty("datetime", out var datetimeProp))
        {
            dateTimeStr = datetimeProp.GetString() ?? string.Empty;
        }
        else if (body.TryGetProperty("dateTime", out var dateTimeProp))
        {
            dateTimeStr = dateTimeProp.GetString() ?? string.Empty;
        }
        else
        {
            return BadRequest(new { message = "datetime veya dateTime alanı gerekli." });
        }

        var title = body.TryGetProperty("title", out var titleProp) ? titleProp.GetString() ?? string.Empty : string.Empty;

        var request = new CreateMeetingRequest
        {
            Title = title,
            DateTime = dateTimeStr
        };

        var meeting = MappingHelper.FromCreateMeetingRequest(request, userId);

        _context.Meetings.Add(meeting);
        await _context.SaveChangesAsync();

        return CreatedAtAction(nameof(GetMeeting), new { id = meeting.Id.ToString() }, MappingHelper.ToMeetingResponse(meeting));
    }

    // DELETE: api/meetings/{id}
    [HttpDelete("{id}")]
    public async Task<IActionResult> DeleteMeeting(string id)
    {
        if (!Guid.TryParse(id, out var guidId))
        {
            return BadRequest(new { message = "Geçersiz ID formatı" });
        }

        var userId = GetUserId();
        var meeting = await _context.Meetings
            .FirstOrDefaultAsync(m => m.Id == guidId && m.UserId == userId);
        
        if (meeting == null)
        {
            return NotFound();
        }

        _context.Meetings.Remove(meeting);
        await _context.SaveChangesAsync();

        return NoContent();
    }
}

