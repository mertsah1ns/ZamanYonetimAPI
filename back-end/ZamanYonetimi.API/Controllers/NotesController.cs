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
public class NotesController : ControllerBase
{
    private readonly ApplicationDbContext _context;

    public NotesController(ApplicationDbContext context)
    {
        _context = context;
    }

    private Guid GetUserId()
    {
        var userIdClaim = User.FindFirst(System.Security.Claims.ClaimTypes.NameIdentifier);
        return Guid.Parse(userIdClaim?.Value ?? throw new UnauthorizedAccessException());
    }

    // GET: api/notes
    [HttpGet]
    public async Task<ActionResult<IEnumerable<NoteResponse>>> GetNotes()
    {
        var userId = GetUserId();
        var notes = await _context.Notes
            .Where(n => n.UserId == userId)
            .OrderByDescending(n => n.CreatedAt)
            .ToListAsync();

        return Ok(notes.Select(MappingHelper.ToNoteResponse));
    }

    // GET: api/notes/{id}
    [HttpGet("{id}")]
    public async Task<ActionResult<NoteResponse>> GetNote(string id)
    {
        if (!Guid.TryParse(id, out var guidId))
        {
            return BadRequest(new { message = "Geçersiz ID formatı" });
        }

        var userId = GetUserId();
        var note = await _context.Notes
            .FirstOrDefaultAsync(n => n.Id == guidId && n.UserId == userId);

        if (note == null)
        {
            return NotFound();
        }

        return Ok(MappingHelper.ToNoteResponse(note));
    }

    // POST: api/notes
    [HttpPost]
    public async Task<ActionResult<NoteResponse>> PostNote([FromBody] CreateNoteRequest request)
    {
        var userId = GetUserId();
        var note = MappingHelper.FromCreateNoteRequest(request, userId);

        _context.Notes.Add(note);
        await _context.SaveChangesAsync();

        return CreatedAtAction(nameof(GetNote), new { id = note.Id.ToString() }, MappingHelper.ToNoteResponse(note));
    }

    // DELETE: api/notes/{id}
    [HttpDelete("{id}")]
    public async Task<IActionResult> DeleteNote(string id)
    {
        if (!Guid.TryParse(id, out var guidId))
        {
            return BadRequest(new { message = "Geçersiz ID formatı" });
        }

        var userId = GetUserId();
        var note = await _context.Notes
            .FirstOrDefaultAsync(n => n.Id == guidId && n.UserId == userId);
        
        if (note == null)
        {
            return NotFound();
        }

        _context.Notes.Remove(note);
        await _context.SaveChangesAsync();

        return NoContent();
    }
}

