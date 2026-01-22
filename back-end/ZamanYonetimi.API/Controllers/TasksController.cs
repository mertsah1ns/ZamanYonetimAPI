using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ZamanYonetimi.API.Data;
using ZamanYonetimi.API.Helpers;
using ZamanYonetimi.API.Models.DTOs;
using TaskModel = ZamanYonetimi.API.Models.Task;
using ValidationHelper = ZamanYonetimi.API.Helpers.ValidationHelper;

namespace ZamanYonetimi.API.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class TasksController : ControllerBase
{
    private readonly ApplicationDbContext _context;

    public TasksController(ApplicationDbContext context)
    {
        _context = context;
    }

    private Guid GetUserId()
    {
        var userIdClaim = User.FindFirst(System.Security.Claims.ClaimTypes.NameIdentifier);
        return Guid.Parse(userIdClaim?.Value ?? throw new UnauthorizedAccessException());
    }

    // GET: api/tasks
    [HttpGet]
    public async Task<ActionResult<IEnumerable<TaskResponse>>> GetTasks()
    {
        var userId = GetUserId();
        var tasks = await _context.Tasks
            .Where(t => t.UserId == userId)
            .OrderByDescending(t => t.DueDate ?? DateTime.MaxValue)
            .ToListAsync();

        return Ok(tasks.Select(MappingHelper.ToTaskResponse));
    }

    // GET: api/tasks/{id}
    [HttpGet("{id}")]
    public async Task<ActionResult<TaskResponse>> GetTask(string id)
    {
        if (!Guid.TryParse(id, out var guidId))
        {
            return BadRequest(new { message = "Geçersiz ID formatı" });
        }

        var userId = GetUserId();
        var task = await _context.Tasks
            .FirstOrDefaultAsync(t => t.Id == guidId && t.UserId == userId);

        if (task == null)
        {
            return NotFound();
        }

        return Ok(MappingHelper.ToTaskResponse(task));
    }

    // POST: api/tasks
    [HttpPost]
    public async Task<ActionResult<TaskResponse>> PostTask([FromBody] CreateTaskRequest request)
    {
        var validationResult = ValidationHelper.ValidateCreateTaskRequest(request);
        if (validationResult != null)
        {
            return BadRequest(new { message = validationResult.Message });
        }

        var userId = GetUserId();
        var task = MappingHelper.FromCreateTaskRequest(request, userId);

        _context.Tasks.Add(task);
        await _context.SaveChangesAsync();

        return CreatedAtAction(nameof(GetTask), new { id = task.Id }, MappingHelper.ToTaskResponse(task));
    }

    // PUT: api/tasks/{id}
    [HttpPut("{id}")]
    public async Task<IActionResult> PutTask(string id, [FromBody] UpdateTaskRequest request)
    {
        if (!Guid.TryParse(id, out var guidId))
        {
            return BadRequest(new { message = "Geçersiz ID formatı" });
        }

        var userId = GetUserId();
        var existingTask = await _context.Tasks
            .FirstOrDefaultAsync(t => t.Id == guidId && t.UserId == userId);

        if (existingTask == null)
        {
            return NotFound();
        }

        // Update properties if provided
        if (!string.IsNullOrEmpty(request.Title))
            existingTask.Title = request.Title;
        
        if (request.Description != null)
            existingTask.Description = request.Description;
        
        if (!string.IsNullOrEmpty(request.DueDate) && DateTime.TryParse(request.DueDate, out var dueDate))
        {
            existingTask.DueDate = dueDate.Kind == DateTimeKind.Unspecified 
                ? DateTime.SpecifyKind(dueDate, DateTimeKind.Utc) 
                : (dueDate.Kind == DateTimeKind.Local ? dueDate.ToUniversalTime() : dueDate);
        }
        
        if (request.DueTime != null)
            existingTask.DueTime = request.DueTime;
        
        if (request.Priority != null)
            existingTask.Priority = request.Priority;
        
        if (request.Completed.HasValue)
            existingTask.Completed = request.Completed.Value;
        
        if (!string.IsNullOrEmpty(request.CategoryId))
        {
            if (Guid.TryParse(request.CategoryId, out var categoryId))
            {
                existingTask.CategoryId = categoryId;
            }
            else
            {
                existingTask.CategoryId = null;
            }
        }
        
        if (request.EstimatedTime.HasValue)
            existingTask.EstimatedTime = request.EstimatedTime;
        
        if (request.TrackedTime.HasValue)
            existingTask.TrackedTime = request.TrackedTime;
        
        if (!string.IsNullOrEmpty(request.ProjectId))
        {
            if (Guid.TryParse(request.ProjectId, out var projectId))
            {
                existingTask.ProjectId = projectId;
            }
            else
            {
                existingTask.ProjectId = null;
            }
        }

        if (request.Recurring != null)
        {
            existingTask.RecurringPattern = request.Recurring.Pattern;
            existingTask.RecurringInterval = request.Recurring.Interval;
            if (DateTime.TryParse(request.Recurring.NextDate, out var nextDate))
            {
                existingTask.RecurringNextDate = nextDate.Kind == DateTimeKind.Unspecified 
                    ? DateTime.SpecifyKind(nextDate, DateTimeKind.Utc) 
                    : (nextDate.Kind == DateTimeKind.Local ? nextDate.ToUniversalTime() : nextDate);
            }
            if (!string.IsNullOrEmpty(request.Recurring.EndDate) && DateTime.TryParse(request.Recurring.EndDate, out var endDate))
            {
                existingTask.RecurringEndDate = endDate.Kind == DateTimeKind.Unspecified 
                    ? DateTime.SpecifyKind(endDate, DateTimeKind.Utc) 
                    : (endDate.Kind == DateTimeKind.Local ? endDate.ToUniversalTime() : endDate);
            }
        }

        try
        {
            await _context.SaveChangesAsync();
        }
        catch (DbUpdateConcurrencyException)
        {
            if (!TaskExists(guidId))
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

    // PATCH: api/tasks/{id}/toggle
    [HttpPatch("{id}/toggle")]
    public async Task<ActionResult<TaskResponse>> ToggleTask(string id)
    {
        if (!Guid.TryParse(id, out var guidId))
        {
            return BadRequest(new { message = "Geçersiz ID formatı" });
        }

        var userId = GetUserId();
        var task = await _context.Tasks
            .FirstOrDefaultAsync(t => t.Id == guidId && t.UserId == userId);
        
        if (task == null)
        {
            return NotFound();
        }

        task.Completed = !task.Completed;
        await _context.SaveChangesAsync();

        return Ok(MappingHelper.ToTaskResponse(task));
    }

    // DELETE: api/tasks/{id}
    [HttpDelete("{id}")]
    public async Task<IActionResult> DeleteTask(string id)
    {
        if (!Guid.TryParse(id, out var guidId))
        {
            return BadRequest(new { message = "Geçersiz ID formatı" });
        }

        var userId = GetUserId();
        var task = await _context.Tasks
            .FirstOrDefaultAsync(t => t.Id == guidId && t.UserId == userId);
        
        if (task == null)
        {
            return NotFound();
        }

        _context.Tasks.Remove(task);
        await _context.SaveChangesAsync();

        return NoContent();
    }

    private bool TaskExists(Guid id)
    {
        return _context.Tasks.Any(e => e.Id == id);
    }
}

