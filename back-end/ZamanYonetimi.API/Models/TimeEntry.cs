using ZamanYonetimi.API.Models.Common;

namespace ZamanYonetimi.API.Models;

public class TimeEntry: BaseEntity
{
    public Guid UserId { get; set; }
    public Guid TaskId { get; set; }
    public DateTime StartTime { get; set; }
    public DateTime? EndTime { get; set; }
    public int? Duration { get; set; } // dakika cinsinden
    public DateTime Date { get; set; }
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
}

