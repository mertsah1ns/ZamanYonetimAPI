using System.Net;
using System.Text.Json;
using Microsoft.AspNetCore.Diagnostics;

namespace ZamanYonetimi.API.Middleware;

public class GlobalExceptionHandler : IExceptionHandler
{
    private readonly ILogger<GlobalExceptionHandler> _logger;

    public GlobalExceptionHandler(ILogger<GlobalExceptionHandler> logger)
    {
        _logger = logger;
    }

    public async ValueTask<bool> TryHandleAsync(
        HttpContext httpContext,
        Exception exception,
        CancellationToken cancellationToken)
    {
        _logger.LogError(exception, "Bir hata oluştu: {Message}", exception.Message);

        var response = httpContext.Response;
        response.ContentType = "application/json";

        var errorResponse = new ErrorResponse
        {
            Message = GetErrorMessage(exception),
            StatusCode = GetStatusCode(exception)
        };

        if (httpContext.RequestServices.GetRequiredService<IWebHostEnvironment>().IsDevelopment())
        {
            errorResponse.Details = exception.ToString();
        }

        response.StatusCode = (int)errorResponse.StatusCode;

        var jsonOptions = new JsonSerializerOptions
        {
            PropertyNamingPolicy = JsonNamingPolicy.CamelCase
        };

        await response.WriteAsJsonAsync(errorResponse, jsonOptions, cancellationToken);

        return true;
    }

    private static string GetErrorMessage(Exception exception)
    {
        return exception switch
        {
            UnauthorizedAccessException => "Yetkisiz erişim. Lütfen giriş yapın.",
            ArgumentNullException => "Gerekli bilgiler eksik.",
            ArgumentException => "Geçersiz parametre.",
            KeyNotFoundException => "İstenen kayıt bulunamadı.",
            InvalidOperationException => exception.Message,
            _ => "Bir hata oluştu. Lütfen daha sonra tekrar deneyin."
        };
    }

    private static HttpStatusCode GetStatusCode(Exception exception)
    {
        return exception switch
        {
            UnauthorizedAccessException => HttpStatusCode.Unauthorized,
            ArgumentNullException => HttpStatusCode.BadRequest,
            ArgumentException => HttpStatusCode.BadRequest,
            KeyNotFoundException => HttpStatusCode.NotFound,
            InvalidOperationException => HttpStatusCode.BadRequest,
            _ => HttpStatusCode.InternalServerError
        };
    }
}

public class ErrorResponse
{
    public string Message { get; set; } = string.Empty;
    public HttpStatusCode StatusCode { get; set; }
    public string? Details { get; set; }
}

