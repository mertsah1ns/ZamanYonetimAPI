namespace ZamanYonetimi.API.Models.DTOs;

public class TimeEntryResponse
{
    public string Id { get; set; } = string.Empty;
    public string TaskId { get; set; } = string.Empty;
    public string StartTime { get; set; } = string.Empty; 
    public string? EndTime { get; set; } 
    public int? Duration { get; set; } 
    public string Date { get; set; } = string.Empty; 
}

public class CreateTimeEntryRequest
{
    public string TaskId { get; set; } = string.Empty;
    public string StartTime { get; set; } = string.Empty; 
    public string? EndTime { get; set; } 
    public int? Duration { get; set; } 
    public string Date { get; set; } = string.Empty; 
}

public class UpdateTimeEntryRequest
{
    public string? StartTime { get; set; } 
    public string? EndTime { get; set; } 
    public int? Duration { get; set; } 
    public string? Date { get; set; } 
}

