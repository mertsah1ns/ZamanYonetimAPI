namespace ZamanYonetimi.API.Models.DTOs;

public class TaskResponse
{
    public string Id { get; set; } = string.Empty;
    public string Title { get; set; } = string.Empty;
    public string? Description { get; set; }
    public string? DueDate { get; set; } 
    public string? DueTime { get; set; }
    public string? Priority { get; set; }
    public bool Completed { get; set; }
    public string? CategoryId { get; set; }
    public string CreatedAt { get; set; } = string.Empty; 
    public int? EstimatedTime { get; set; }
    public int? TrackedTime { get; set; }
    public RecurringInfo? Recurring { get; set; }
    public string? ProjectId { get; set; }
}

public class RecurringInfo
{
    public string Pattern { get; set; } = string.Empty; // "daily" | "weekly" | "monthly" | "yearly"
    public int Interval { get; set; }
    public string NextDate { get; set; } = string.Empty; // ISO 8601
    public string? EndDate { get; set; } // ISO 8601
}

public class CreateTaskRequest
{
    public string Title { get; set; } = string.Empty;
    public string? Description { get; set; }
    public string? DueDate { get; set; } // YYYY-MM-DD format
    public string? DueTime { get; set; }
    public string? Priority { get; set; }
    public bool Completed { get; set; } = false;
    public string? CategoryId { get; set; }
    public int? EstimatedTime { get; set; }
    public RecurringInfo? Recurring { get; set; }
    public string? ProjectId { get; set; }
}

public class UpdateTaskRequest
{
    public string? Title { get; set; }
    public string? Description { get; set; }
    public string? DueDate { get; set; }
    public string? DueTime { get; set; }
    public string? Priority { get; set; }
    public bool? Completed { get; set; }
    public string? CategoryId { get; set; }
    public int? EstimatedTime { get; set; }
    public int? TrackedTime { get; set; }
    public RecurringInfo? Recurring { get; set; }
    public string? ProjectId { get; set; }
}

