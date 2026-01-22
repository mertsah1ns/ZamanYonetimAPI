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
public class GoalsController : ControllerBase
{
    private readonly ApplicationDbContext _context;

    public GoalsController(ApplicationDbContext context)
    {
        _context = context;
    }

    private Guid GetUserId()
    {
        var userIdClaim = User.FindFirst(System.Security.Claims.ClaimTypes.NameIdentifier);
        return Guid.Parse(userIdClaim?.Value ?? throw new UnauthorizedAccessException());
    }

    // GET: api/goals
    [HttpGet]
    public async Task<ActionResult<IEnumerable<GoalResponse>>> GetGoals()
    {
        var userId = GetUserId();
        var goals = await _context.Goals
            .Where(g => g.UserId == userId)
            .OrderByDescending(g => g.CreatedAt)
            .ToListAsync();

        return Ok(goals.Select(MappingHelper.ToGoalResponse));
    }

    // GET: api/goals/{id}
    [HttpGet("{id}")]
    public async Task<ActionResult<GoalResponse>> GetGoal(string id)
    {
        if (!Guid.TryParse(id, out var guidId))
        {
            return BadRequest(new { message = "Geçersiz ID formatı" });
        }

        var userId = GetUserId();
        var goal = await _context.Goals
            .FirstOrDefaultAsync(g => g.Id == guidId && g.UserId == userId);

        if (goal == null)
        {
            return NotFound();
        }

        return Ok(MappingHelper.ToGoalResponse(goal));
    }

    // POST: api/goals
    [HttpPost]
    public async Task<ActionResult<GoalResponse>> PostGoal([FromBody] CreateGoalRequest request)
    {
        var userId = GetUserId();
        var goal = MappingHelper.FromCreateGoalRequest(request, userId);

        _context.Goals.Add(goal);
        await _context.SaveChangesAsync();

        return CreatedAtAction(nameof(GetGoal), new { id = goal.Id.ToString() }, MappingHelper.ToGoalResponse(goal));
    }

    // PUT: api/goals/{id}
    [HttpPut("{id}")]
    public async Task<IActionResult> PutGoal(string id, [FromBody] UpdateGoalRequest request)
    {
        if (!Guid.TryParse(id, out var guidId))
        {
            return BadRequest(new { message = "Geçersiz ID formatı" });
        }

        var userId = GetUserId();
        var existingGoal = await _context.Goals
            .FirstOrDefaultAsync(g => g.Id == guidId && g.UserId == userId);

        if (existingGoal == null)
        {
            return NotFound();
        }

        if (!string.IsNullOrEmpty(request.Title))
            existingGoal.Title = request.Title;

        if (request.Description != null)
            existingGoal.Description = request.Description;

        if (!string.IsNullOrEmpty(request.TargetDate) && DateTime.TryParse(request.TargetDate, out var targetDate))
        {
            existingGoal.TargetDate = targetDate.Kind == DateTimeKind.Unspecified 
                ? DateTime.SpecifyKind(targetDate, DateTimeKind.Utc) 
                : (targetDate.Kind == DateTimeKind.Local ? targetDate.ToUniversalTime() : targetDate);
        }

        if (request.Progress.HasValue)
            existingGoal.Progress = Math.Clamp(request.Progress.Value, 0, 100);

        if (!string.IsNullOrEmpty(request.Type))
            existingGoal.Type = request.Type;

        try
        {
            await _context.SaveChangesAsync();
        }
        catch (DbUpdateConcurrencyException)
        {
            if (!GoalExists(guidId))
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

    // DELETE: api/goals/{id}
    [HttpDelete("{id}")]
    public async Task<IActionResult> DeleteGoal(string id)
    {
        if (!Guid.TryParse(id, out var guidId))
        {
            return BadRequest(new { message = "Geçersiz ID formatı" });
        }

        var userId = GetUserId();
        var goal = await _context.Goals
            .FirstOrDefaultAsync(g => g.Id == guidId && g.UserId == userId);

        if (goal == null)
        {
            return NotFound();
        }

        _context.Goals.Remove(goal);
        await _context.SaveChangesAsync();

        return NoContent();
    }

    private bool GoalExists(Guid id)
    {
        return _context.Goals.Any(e => e.Id == id);
    }
}

