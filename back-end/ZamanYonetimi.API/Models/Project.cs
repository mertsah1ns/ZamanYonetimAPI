using ZamanYonetimi.API.Models.Common;

namespace ZamanYonetimi.API.Models;

public class Project:BaseEntity
{
    public Guid UserId { get; set; }
    public string Name { get; set; } = string.Empty;
    public string? Description { get; set; }
    public string Color { get; set; } = string.Empty;
    public string? Icon { get; set; }
}

