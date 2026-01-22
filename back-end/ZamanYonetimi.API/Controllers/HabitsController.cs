using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ZamanYonetimi.API.Data;
using ZamanYonetimi.API.Helpers;
using ZamanYonetimi.API.Models.DTOs;
using ValidationHelper = ZamanYonetimi.API.Helpers.ValidationHelper;

namespace ZamanYonetimi.API.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class HabitsController : ControllerBase
{
    private readonly ApplicationDbContext _context;

    public HabitsController(ApplicationDbContext context)
    {
        _context = context;
    }

    private Guid GetUserId()
    {
        var userIdClaim = User.FindFirst(System.Security.Claims.ClaimTypes.NameIdentifier);
        return Guid.Parse(userIdClaim?.Value ?? throw new UnauthorizedAccessException());
    }

    // GET: api/habits
    [HttpGet]
    public async Task<ActionResult<IEnumerable<HabitResponse>>> GetHabits()
    {
        var userId = GetUserId();
        var habits = await _context.Habits
            .Where(h => h.UserId == userId)
            .ToListAsync();

        return Ok(habits.Select(MappingHelper.ToHabitResponse));
    }

    // GET: api/habits/{id}
    [HttpGet("{id}")]
    public async Task<ActionResult<HabitResponse>> GetHabit(string id)
    {
        if (!Guid.TryParse(id, out var guidId))
        {
            return BadRequest(new { message = "Geçersiz ID formatı" });
        }

        var userId = GetUserId();
        var habit = await _context.Habits
            .FirstOrDefaultAsync(h => h.Id == guidId && h.UserId == userId);

        if (habit == null)
        {
            return NotFound();
        }

        return Ok(MappingHelper.ToHabitResponse(habit));
    }

    // POST: api/habits
    [HttpPost]
    public async Task<ActionResult<HabitResponse>> PostHabit([FromBody] CreateHabitRequest request)
    {
        var validationResult = ValidationHelper.ValidateCreateHabitRequest(request);
        if (validationResult != null)
        {
            return BadRequest(new { message = validationResult.Message });
        }

        var userId = GetUserId();
        var habit = MappingHelper.FromCreateHabitRequest(request, userId);

        _context.Habits.Add(habit);
        await _context.SaveChangesAsync();

        return CreatedAtAction(nameof(GetHabit), new { id = habit.Id.ToString() }, MappingHelper.ToHabitResponse(habit));
    }

    // PUT: api/habits/{id}/toggle/{dayKey}
    [HttpPut("{id}/toggle/{dayKey}")]
    public async Task<ActionResult<HabitResponse>> ToggleMark(string id, string dayKey)
    {
        if (!Guid.TryParse(id, out var guidId))
        {
            return BadRequest(new { message = "Geçersiz ID formatı" });
        }

        var userId = GetUserId();
        var habit = await _context.Habits
            .FirstOrDefaultAsync(h => h.Id == guidId && h.UserId == userId);
        
        if (habit == null)
        {
            return NotFound();
        }

        // URL decode dayKey
        dayKey = Uri.UnescapeDataString(dayKey);

        if (habit.Marks.ContainsKey(dayKey))
        {
            habit.Marks[dayKey] = !habit.Marks[dayKey];
        }
        else
        {
            habit.Marks[dayKey] = true;
        }

        await _context.SaveChangesAsync();

        return Ok(MappingHelper.ToHabitResponse(habit));
    }

    // DELETE: api/habits/{id}
    [HttpDelete("{id}")]
    public async Task<IActionResult> DeleteHabit(string id)
    {
        if (!Guid.TryParse(id, out var guidId))
        {
            return BadRequest(new { message = "Geçersiz ID formatı" });
        }

        var userId = GetUserId();
        var habit = await _context.Habits
            .FirstOrDefaultAsync(h => h.Id == guidId && h.UserId == userId);
        
        if (habit == null)
        {
            return NotFound();
        }

        _context.Habits.Remove(habit);
        await _context.SaveChangesAsync();

        return NoContent();
    }
}

