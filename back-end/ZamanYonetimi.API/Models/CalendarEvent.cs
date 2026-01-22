using ZamanYonetimi.API.Models.Common;

namespace ZamanYonetimi.API.Models;

public class CalendarEvent:BaseEntity
{
    public Guid UserId { get; set; }
    public DateTime Date { get; set; }
    public string Title { get; set; } = string.Empty;
}

