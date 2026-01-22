namespace ZamanYonetimi.API.Models.DTOs;

public class GoalResponse
{
    public string Id { get; set; } = string.Empty;
    public string Title { get; set; } = string.Empty;
    public string? Description { get; set; }
    public string? TargetDate { get; set; } // YYYY-MM-DD format
    public int Progress { get; set; } // 0-100
    public string Type { get; set; } = "short"; // "short" | "long"
    public string CreatedAt { get; set; } = string.Empty; // ISO 8601
}

public class CreateGoalRequest
{
    public string Title { get; set; } = string.Empty;
    public string? Description { get; set; }
    public string? TargetDate { get; set; } // YYYY-MM-DD format
    public int Progress { get; set; } = 0; // 0-100
    public string Type { get; set; } = "short"; // "short" | "long"
}

public class UpdateGoalRequest
{
    public string? Title { get; set; }
    public string? Description { get; set; }
    public string? TargetDate { get; set; } // YYYY-MM-DD format
    public int? Progress { get; set; } // 0-100
    public string? Type { get; set; } // "short" | "long"
}

