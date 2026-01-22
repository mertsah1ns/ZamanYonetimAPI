using ZamanYonetimi.API.Models;
using ZamanYonetimi.API.Models.DTOs;
using TaskModel = ZamanYonetimi.API.Models.Task;

namespace ZamanYonetimi.API.Helpers;

public static class MappingHelper
{
    // Helper method to ensure DateTime is UTC
    private static DateTime ToUtcDateTime(DateTime dateTime)
    {
        if (dateTime.Kind == DateTimeKind.Unspecified)
        {
            return DateTime.SpecifyKind(dateTime, DateTimeKind.Utc);
        }
        else if (dateTime.Kind == DateTimeKind.Local)
        {
            return dateTime.ToUniversalTime();
        }
        return dateTime;
    }

    // Task mappings
    public static TaskResponse ToTaskResponse(TaskModel task)
    {
        return new TaskResponse
        {
            Id = task.Id.ToString(),
            Title = task.Title,
            Description = task.Description,
            DueDate = task.DueDate?.ToString("yyyy-MM-dd"),
            DueTime = task.DueTime,
            Priority = task.Priority,
            Completed = task.Completed,
            CategoryId = task.CategoryId?.ToString(),
            CreatedAt = task.CreatedAt.ToString("O"), // ISO 8601
            EstimatedTime = task.EstimatedTime,
            TrackedTime = task.TrackedTime,
            Recurring = task.RecurringPattern != null ? new RecurringInfo
            {
                Pattern = task.RecurringPattern,
                Interval = task.RecurringInterval ?? 1,
                NextDate = task.RecurringNextDate?.ToString("O") ?? string.Empty,
                EndDate = task.RecurringEndDate?.ToString("O")
            } : null,
            ProjectId = task.ProjectId?.ToString()
        };
    }

    public static TaskModel FromCreateTaskRequest(CreateTaskRequest request, Guid userId)
    {
        var task = new TaskModel
        {
            Id = Guid.NewGuid(),
            UserId = userId,
            Title = request.Title,
            Description = request.Description,
            DueTime = request.DueTime,
            Priority = request.Priority,
            Completed = request.Completed,
            CategoryId = !string.IsNullOrEmpty(request.CategoryId) && Guid.TryParse(request.CategoryId, out var categoryId) ? categoryId : null,
            CreatedAt = DateTime.UtcNow,
            EstimatedTime = request.EstimatedTime,
            ProjectId = !string.IsNullOrEmpty(request.ProjectId) && Guid.TryParse(request.ProjectId, out var projectId) ? projectId : null
        };

        if (!string.IsNullOrEmpty(request.DueDate) && DateTime.TryParse(request.DueDate, out var dueDate))
        {
            task.DueDate = ToUtcDateTime(dueDate);
        }

        if (request.Recurring != null)
        {
            task.RecurringPattern = request.Recurring.Pattern;
            task.RecurringInterval = request.Recurring.Interval;
            if (DateTime.TryParse(request.Recurring.NextDate, out var nextDate))
            {
                task.RecurringNextDate = ToUtcDateTime(nextDate);
            }
            if (!string.IsNullOrEmpty(request.Recurring.EndDate) && DateTime.TryParse(request.Recurring.EndDate, out var endDate))
            {
                task.RecurringEndDate = ToUtcDateTime(endDate);
            }
        }

        return task;
    }

    // CalendarEvent mappings
    public static CalendarEventResponse ToCalendarEventResponse(CalendarEvent calendarEvent)
    {
        return new CalendarEventResponse
        {
            Id = calendarEvent.Id.ToString(),
            Date = calendarEvent.Date.ToString("yyyy-MM-dd"),
            Title = calendarEvent.Title
        };
    }

    public static CalendarEvent FromCreateCalendarEventRequest(CreateCalendarEventRequest request, Guid userId)
    {
        var calendarEvent = new CalendarEvent
        {
            Id = Guid.NewGuid(),
            UserId = userId,
            Title = request.Title
        };

        if (DateTime.TryParse(request.Date, out var date))
        {
            calendarEvent.Date = ToUtcDateTime(date);
        }
        else
        {
            calendarEvent.Date = DateTime.UtcNow;
        }

        return calendarEvent;
    }

    // Note mappings
    public static NoteResponse ToNoteResponse(Note note)
    {
        return new NoteResponse
        {
            Id = note.Id.ToString(),
            Text = note.Text,
            CreatedAt = note.CreatedAt.ToString("O"), // ISO 8601
            CategoryIds = note.CategoryIds?.Select(id => id.ToString()).ToList()
        };
    }

    public static Note FromCreateNoteRequest(CreateNoteRequest request, Guid userId)
    {
        var categoryIds = new List<Guid>();
        if (request.CategoryIds != null)
        {
            foreach (var categoryIdStr in request.CategoryIds)
            {
                if (Guid.TryParse(categoryIdStr, out var categoryId))
                {
                    categoryIds.Add(categoryId);
                }
            }
        }

        return new Note
        {
            Id = Guid.NewGuid(),
            UserId = userId,
            Text = request.Text,
            CreatedAt = DateTime.UtcNow,
            CategoryIds = categoryIds
        };
    }

    // Meeting mappings
    public static MeetingResponse ToMeetingResponse(Meeting meeting)
    {
        return new MeetingResponse
        {
            Id = meeting.Id.ToString(),
            Title = meeting.Title,
            DateTime = meeting.DateTime.ToString("O") // ISO 8601
        };
    }

    public static Meeting FromCreateMeetingRequest(CreateMeetingRequest request, Guid userId)
    {
        var meeting = new Meeting
        {
            Id = Guid.NewGuid(),
            UserId = userId,
            Title = request.Title
        };

        if (DateTime.TryParse(request.DateTime, out var dateTime))
        {
            meeting.DateTime = ToUtcDateTime(dateTime);
        }
        else
        {
            meeting.DateTime = DateTime.UtcNow;
        }

        return meeting;
    }

    // Habit mappings
    public static HabitResponse ToHabitResponse(Habit habit)
    {
        return new HabitResponse
        {
            Id = habit.Id.ToString(),
            Name = habit.Name,
            Icon = habit.Icon,
            Frequency = habit.Frequency,
            TargetDays = habit.TargetDays,
            Marks = habit.Marks
        };
    }

    public static Habit FromCreateHabitRequest(CreateHabitRequest request, Guid userId)
    {
        return new Habit
        {
            Id = Guid.NewGuid(),
            UserId = userId,
            Name = request.Name,
            Icon = request.Icon,
            Frequency = request.Frequency,
            TargetDays = request.TargetDays,
            Marks = request.Marks ?? new Dictionary<string, bool>()
        };
    }

    // Category mappings
    public static CategoryResponse ToCategoryResponse(Category category)
    {
        return new CategoryResponse
        {
            Id = category.Id.ToString(),
            Name = category.Name,
            Color = category.Color,
            Icon = category.Icon,
            Description = category.Description
        };
    }

    public static Category FromCreateCategoryRequest(CreateCategoryRequest request, Guid userId)
    {
        return new Category
        {
            Id = Guid.NewGuid(),
            UserId = userId,
            Name = request.Name,
            Color = request.Color,
            Icon = request.Icon,
            Description = request.Description,
            CreatedAt = DateTime.UtcNow
        };
    }

    // TimeEntry mappings
    public static TimeEntryResponse ToTimeEntryResponse(TimeEntry timeEntry)
    {
        return new TimeEntryResponse
        {
            Id = timeEntry.Id.ToString(),
            TaskId = timeEntry.TaskId.ToString(),
            StartTime = timeEntry.StartTime.ToString("O"), // ISO 8601
            EndTime = timeEntry.EndTime?.ToString("O"), // ISO 8601
            Duration = timeEntry.Duration,
            Date = timeEntry.Date.ToString("yyyy-MM-dd")
        };
    }

    public static TimeEntry FromCreateTimeEntryRequest(CreateTimeEntryRequest request, Guid userId)
    {
        var timeEntry = new TimeEntry
        {
            Id = Guid.NewGuid(),
            UserId = userId,
            TaskId = Guid.TryParse(request.TaskId, out var taskId) ? taskId : Guid.Empty,
            CreatedAt = DateTime.UtcNow
        };

        if (DateTime.TryParse(request.StartTime, out var startTime))
        {
            timeEntry.StartTime = ToUtcDateTime(startTime);
        }
        else
        {
            timeEntry.StartTime = DateTime.UtcNow;
        }

        if (!string.IsNullOrEmpty(request.EndTime) && DateTime.TryParse(request.EndTime, out var endTime))
        {
            timeEntry.EndTime = ToUtcDateTime(endTime);
        }

        if (!string.IsNullOrEmpty(request.Date) && DateTime.TryParse(request.Date, out var date))
        {
            timeEntry.Date = ToUtcDateTime(date);
        }
        else
        {
            timeEntry.Date = DateTime.UtcNow.Date;
        }

        timeEntry.Duration = request.Duration;

        return timeEntry;
    }

    // Project mappings
    public static ProjectResponse ToProjectResponse(Project project)
    {
        return new ProjectResponse
        {
            Id = project.Id.ToString(),
            Name = project.Name,
            Description = project.Description,
            Color = project.Color,
            Icon = project.Icon,
            CreatedAt = project.CreatedDate.ToString("O") // ISO 8601
        };
    }

    public static Project FromCreateProjectRequest(CreateProjectRequest request, Guid userId)
    {
        return new Project
        {
            Id = Guid.NewGuid(),
            UserId = userId,
            Name = request.Name,
            Description = request.Description,
            Color = request.Color,
            Icon = request.Icon,
            CreatedDate = DateTime.UtcNow
        };
    }

    // Goal mappings
    public static GoalResponse ToGoalResponse(Goal goal)
    {
        return new GoalResponse
        {
            Id = goal.Id.ToString(),
            Title = goal.Title,
            Description = goal.Description,
            TargetDate = goal.TargetDate?.ToString("yyyy-MM-dd"),
            Progress = goal.Progress,
            Type = goal.Type,
            CreatedAt = goal.CreatedAt.ToString("O") // ISO 8601
        };
    }

    public static Goal FromCreateGoalRequest(CreateGoalRequest request, Guid userId)
    {
        var goal = new Goal
        {
            Id = Guid.NewGuid(),
            UserId = userId,
            Title = request.Title,
            Description = request.Description,
            Progress = request.Progress,
            Type = request.Type,
            CreatedAt = DateTime.UtcNow
        };

        if (!string.IsNullOrEmpty(request.TargetDate) && DateTime.TryParse(request.TargetDate, out var targetDate))
        {
            goal.TargetDate = ToUtcDateTime(targetDate);
        }

        return goal;
    }

    // TimeBlock mappings
    public static TimeBlockResponse ToTimeBlockResponse(TimeBlock timeBlock)
    {
        return new TimeBlockResponse
        {
            Id = timeBlock.Id.ToString(),
            Date = timeBlock.Date.ToString("yyyy-MM-dd"),
            StartTime = timeBlock.StartTime,
            EndTime = timeBlock.EndTime,
            TaskId = timeBlock.TaskId?.ToString(),
            Title = timeBlock.Title,
            Description = timeBlock.Description,
            Color = timeBlock.Color
        };
    }

    public static TimeBlock FromCreateTimeBlockRequest(CreateTimeBlockRequest request, Guid userId)
    {
        var timeBlock = new TimeBlock
        {
            Id = Guid.NewGuid(),
            UserId = userId,
            StartTime = request.StartTime,
            EndTime = request.EndTime,
            Title = request.Title,
            Description = request.Description,
            Color = request.Color,
            CreatedAt = DateTime.UtcNow
        };

        if (!string.IsNullOrEmpty(request.Date) && DateTime.TryParse(request.Date, out var date))
        {
            timeBlock.Date = ToUtcDateTime(date);
        }
        else
        {
            timeBlock.Date = DateTime.UtcNow.Date;
        }

        if (!string.IsNullOrEmpty(request.TaskId) && Guid.TryParse(request.TaskId, out var taskId))
        {
            timeBlock.TaskId = taskId;
        }

        return timeBlock;
    }
}

