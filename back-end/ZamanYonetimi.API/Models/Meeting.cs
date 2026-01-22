using ZamanYonetimi.API.Models.Common;

namespace ZamanYonetimi.API.Models;

public class Meeting:BaseEntity
{
    public Guid UserId { get; set; }
    public string Title { get; set; } = string.Empty;
    public DateTime DateTime { get; set; }
}

