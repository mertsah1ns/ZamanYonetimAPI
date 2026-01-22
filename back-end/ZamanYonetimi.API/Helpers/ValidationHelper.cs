using System.ComponentModel.DataAnnotations;

namespace ZamanYonetimi.API.Helpers;

public static class ValidationHelper
{
    public static bool IsValidEmail(string email)
    {
        if (string.IsNullOrWhiteSpace(email))
            return false;

        try
        {
            var addr = new System.Net.Mail.MailAddress(email);
            return addr.Address == email;
        }
        catch
        {
            return false;
        }
    }

    public static bool IsValidPriority(string? priority)
    {
        if (string.IsNullOrEmpty(priority))
            return true; // Optional field

        return priority == "low" || priority == "medium" || priority == "high";
    }

    public static bool IsValidFrequency(string frequency)
    {
        return frequency == "daily" || frequency == "weekly";
    }

    public static bool IsValidRecurringPattern(string? pattern)
    {
        if (string.IsNullOrEmpty(pattern))
            return true; // Optional field

        return pattern == "daily" || pattern == "weekly" || pattern == "monthly" || pattern == "yearly";
    }

    public static ValidationResult? ValidateCreateTaskRequest(Models.DTOs.CreateTaskRequest request)
    {
        if (string.IsNullOrWhiteSpace(request.Title))
        {
            return new ValidationResult("Title alanı gereklidir.");
        }

        if (!IsValidPriority(request.Priority))
        {
            return new ValidationResult("Priority değeri 'low', 'medium' veya 'high' olmalıdır.");
        }

        if (request.Recurring != null && !IsValidRecurringPattern(request.Recurring.Pattern))
        {
            return new ValidationResult("Recurring pattern 'daily', 'weekly', 'monthly' veya 'yearly' olmalıdır.");
        }

        return null;
    }

    public static ValidationResult? ValidateCreateHabitRequest(Models.DTOs.CreateHabitRequest request)
    {
        if (string.IsNullOrWhiteSpace(request.Name))
        {
            return new ValidationResult("Name alanı gereklidir.");
        }

        if (!IsValidFrequency(request.Frequency))
        {
            return new ValidationResult("Frequency değeri 'daily' veya 'weekly' olmalıdır.");
        }

        if (request.TargetDays <= 0)
        {
            return new ValidationResult("TargetDays 0'dan büyük olmalıdır.");
        }

        return null;
    }
}

public class ValidationResult
{
    public string Message { get; set; }

    public ValidationResult(string message)
    {
        Message = message;
    }
}


