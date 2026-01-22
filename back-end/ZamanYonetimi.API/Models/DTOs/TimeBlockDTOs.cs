namespace ZamanYonetimi.API.Models.DTOs;

public class TimeBlockResponse
{
    public string Id { get; set; } = string.Empty;
    public string Date { get; set; } = string.Empty; 
    public string StartTime { get; set; } = string.Empty; 
    public string EndTime { get; set; } = string.Empty; 
    public string? TaskId { get; set; }
    public string Title { get; set; } = string.Empty;
    public string? Description { get; set; }
    public string? Color { get; set; }
}

public class CreateTimeBlockRequest
{
    public string Date { get; set; } = string.Empty;
    public string StartTime { get; set; } = string.Empty; 
    public string EndTime { get; set; } = string.Empty; 
    public string? TaskId { get; set; }
    public string Title { get; set; } = string.Empty;
    public string? Description { get; set; }
    public string? Color { get; set; }
}

public class UpdateTimeBlockRequest
{
    public string? Date { get; set; } 
    public string? StartTime { get; set; } 
    public string? EndTime { get; set; } 
    public string? TaskId { get; set; }
    public string? Title { get; set; }
    public string? Description { get; set; }
    public string? Color { get; set; }
}

