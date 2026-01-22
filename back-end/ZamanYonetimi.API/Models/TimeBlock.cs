using ZamanYonetimi.API.Models.Common;

namespace ZamanYonetimi.API.Models;

public class TimeBlock:BaseEntity
{
    public Guid UserId { get; set; }
    public DateTime Date { get; set; }
    public string StartTime { get; set; } = string.Empty; // HH:mm format
    public string EndTime { get; set; } = string.Empty; // HH:mm format
    public Guid? TaskId { get; set; }
    public string Title { get; set; } = string.Empty;
    public string? Description { get; set; }
    public string? Color { get; set; }
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
}

