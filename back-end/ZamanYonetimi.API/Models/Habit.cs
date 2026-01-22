using ZamanYonetimi.API.Models.Common;

namespace ZamanYonetimi.API.Models;

public class Habit:BaseEntity
{
    public Guid UserId { get; set; }
    public string Name { get; set; } = string.Empty;
    public string Icon { get; set; } = string.Empty;
    public string Frequency { get; set; } = "daily"; // "daily" | "weekly"
    public int TargetDays { get; set; }
    public Dictionary<string, bool> Marks { get; set; } = new();
}

