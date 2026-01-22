namespace ZamanYonetimi.API.Models.DTOs;

public class MeetingResponse
{
    public string Id { get; set; } = string.Empty;
    public string Title { get; set; } = string.Empty;
    public string DateTime { get; set; } = string.Empty;
}
public class CreateMeetingRequest
{
    public string Title { get; set; } = string.Empty;
    public string DateTime { get; set; } = string.Empty; 
}

