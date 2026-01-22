using ZamanYonetimi.API.Models.Common;

namespace ZamanYonetimi.API.Models;

public class Note:BaseEntity
{
    public Guid UserId { get; set; }
    public string Text { get; set; } = string.Empty;
    public DateTime CreatedAt { get; set; }
    public List<Guid> CategoryIds { get; set; } = new();
}

