namespace ZamanYonetimi.API.Models.DTOs;

public class HabitResponse
{
    public string Id { get; set; } = string.Empty;
    public string Name { get; set; } = string.Empty;
    public string Icon { get; set; } = string.Empty;
    public string Frequency { get; set; } = "daily"; // "daily" | "weekly"
    public int TargetDays { get; set; }
    public Dictionary<string, bool> Marks { get; set; } = new();
}

public class CreateHabitRequest
{
    public string Name { get; set; } = string.Empty;
    public string Icon { get; set; } = string.Empty;
    public string Frequency { get; set; } = "daily";
    public int TargetDays { get; set; }
    public Dictionary<string, bool>? Marks { get; set; }
}

