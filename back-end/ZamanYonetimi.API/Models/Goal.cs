using ZamanYonetimi.API.Models.Common;

namespace ZamanYonetimi.API.Models;

public class Goal:BaseEntity
{
    public Guid UserId { get; set; }
    public string Title { get; set; } = string.Empty;
    public string? Description { get; set; }
    public DateTime? TargetDate { get; set; }
    public int Progress { get; set; } // 0-100
    public string Type { get; set; } = "short"; // "short" | "long"
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
}

