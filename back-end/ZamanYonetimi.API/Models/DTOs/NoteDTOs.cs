namespace ZamanYonetimi.API.Models.DTOs;

public class NoteResponse
{
    public string Id { get; set; } = string.Empty;
    public string Text { get; set; } = string.Empty;
    public string CreatedAt { get; set; } = string.Empty; 
    public List<string>? CategoryIds { get; set; }
}

public class CreateNoteRequest
{
    public string Text { get; set; } = string.Empty;
    public List<string>? CategoryIds { get; set; }
}

