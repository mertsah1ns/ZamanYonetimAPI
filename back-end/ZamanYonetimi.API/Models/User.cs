using ZamanYonetimi.API.Models.Common;

namespace ZamanYonetimi.API.Models;

public class User:BaseEntity
{
    public string Name { get; set; } = string.Empty;
    public string Email { get; set; } = string.Empty;
    public string PasswordHash { get; set; } = string.Empty;
    public string? Avatar { get; set; }
}

