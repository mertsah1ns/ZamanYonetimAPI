namespace ZamanYonetimi.API.Models.DTOs;

public class CalendarEventResponse
{
    public string Id { get; set; } = string.Empty;
    public string Date { get; set; } = string.Empty; // YYYY-MM-DD format
    public string Title { get; set; } = string.Empty;
}

public class CreateCalendarEventRequest
{
    public string Date { get; set; } = string.Empty; // YYYY-MM-DD format
    public string Title { get; set; } = string.Empty;
}

