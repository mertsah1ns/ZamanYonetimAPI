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
public class ProjectsController : ControllerBase
{
    private readonly ApplicationDbContext _context;

    public ProjectsController(ApplicationDbContext context)
    {
        _context = context;
    }

    private Guid GetUserId()
    {
        var userIdClaim = User.FindFirst(System.Security.Claims.ClaimTypes.NameIdentifier);
        return Guid.Parse(userIdClaim?.Value ?? throw new UnauthorizedAccessException());
    }

    // GET: api/projects
    [HttpGet]
    public async Task<ActionResult<IEnumerable<ProjectResponse>>> GetProjects()
    {
        var userId = GetUserId();
        var projects = await _context.Projects
            .Where(p => p.UserId == userId)
            .OrderByDescending(p => p.CreatedDate)
            .ToListAsync();

        return Ok(projects.Select(MappingHelper.ToProjectResponse));
    }

    // GET: api/projects/{id}
    [HttpGet("{id}")]
    public async Task<ActionResult<ProjectResponse>> GetProject(string id)
    {
        if (!Guid.TryParse(id, out var guidId))
        {
            return BadRequest(new { message = "Geçersiz ID formatı" });
        }

        var userId = GetUserId();
        var project = await _context.Projects
            .FirstOrDefaultAsync(p => p.Id == guidId && p.UserId == userId);

        if (project == null)
        {
            return NotFound();
        }

        return Ok(MappingHelper.ToProjectResponse(project));
    }

    // POST: api/projects
    [HttpPost]
    public async Task<ActionResult<ProjectResponse>> PostProject([FromBody] CreateProjectRequest request)
    {
        var userId = GetUserId();
        var project = MappingHelper.FromCreateProjectRequest(request, userId);

        _context.Projects.Add(project);
        await _context.SaveChangesAsync();

        return CreatedAtAction(nameof(GetProject), new { id = project.Id.ToString() }, MappingHelper.ToProjectResponse(project));
    }

    // PUT: api/projects/{id}
    [HttpPut("{id}")]
    public async Task<IActionResult> PutProject(string id, [FromBody] UpdateProjectRequest request)
    {
        if (!Guid.TryParse(id, out var guidId))
        {
            return BadRequest(new { message = "Geçersiz ID formatı" });
        }

        var userId = GetUserId();
        var existingProject = await _context.Projects
            .FirstOrDefaultAsync(p => p.Id == guidId && p.UserId == userId);

        if (existingProject == null)
        {
            return NotFound();
        }

        if (!string.IsNullOrEmpty(request.Name))
            existingProject.Name = request.Name;

        if (request.Description != null)
            existingProject.Description = request.Description;

        if (!string.IsNullOrEmpty(request.Color))
            existingProject.Color = request.Color;

        if (request.Icon != null)
            existingProject.Icon = request.Icon;

        try
        {
            await _context.SaveChangesAsync();
        }
        catch (DbUpdateConcurrencyException)
        {
            if (!ProjectExists(guidId))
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

    // DELETE: api/projects/{id}
    [HttpDelete("{id}")]
    public async Task<IActionResult> DeleteProject(string id)
    {
        if (!Guid.TryParse(id, out var guidId))
        {
            return BadRequest(new { message = "Geçersiz ID formatı" });
        }

        var userId = GetUserId();
        var project = await _context.Projects
            .FirstOrDefaultAsync(p => p.Id == guidId && p.UserId == userId);

        if (project == null)
        {
            return NotFound();
        }

        _context.Projects.Remove(project);
        await _context.SaveChangesAsync();

        return NoContent();
    }

    private bool ProjectExists(Guid id)
    {
        return _context.Projects.Any(e => e.Id == id);
    }
}

