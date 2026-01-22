using ZamanYonetimi.API.Models.Common;

namespace ZamanYonetimi.API.Models;

public class Task:BaseEntity
{
    public Guid UserId { get; set; }
    public string Title { get; set; } = string.Empty;
    public string? Description { get; set; }
    public DateTime? DueDate { get; set; }
    public string? DueTime { get; set; }
    public string? Priority { get; set; } // "low" | "medium" | "high"
    public bool Completed { get; set; }
    public Guid? CategoryId { get; set; }
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    public int? EstimatedTime { get; set; } // dakika cinsinden
    public int? TrackedTime { get; set; } // dakika cinsinden toplam süre
    public string? RecurringPattern { get; set; } // "daily" | "weekly" | "monthly" | "yearly"
    public int? RecurringInterval { get; set; }
    public DateTime? RecurringNextDate { get; set; }
    public DateTime? RecurringEndDate { get; set; }
    public Guid? ProjectId { get; set; }
}

