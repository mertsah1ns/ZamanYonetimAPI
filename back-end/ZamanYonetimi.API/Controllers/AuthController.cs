using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ZamanYonetimi.API.Data;
using ZamanYonetimi.API.Helpers;
using ZamanYonetimi.API.Models;
using ZamanYonetimi.API.Models.DTOs;
using ZamanYonetimi.API.Services;
using ValidationHelper = ZamanYonetimi.API.Helpers.ValidationHelper;

namespace ZamanYonetimi.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AuthController : ControllerBase
{
    private readonly ApplicationDbContext _context;
    private readonly JwtService _jwtService;

    public AuthController(ApplicationDbContext context, JwtService jwtService)
    {
        _context = context;
        _jwtService = jwtService;
    }

    // Handle preflight OPTIONS requests
    [HttpOptions]
    public IActionResult Options()
    {
        return Ok();
    }

    // POST: api/auth/register
    [HttpPost("register")]
    public async Task<ActionResult<AuthResponse>> Register([FromBody] RegisterRequest request)
    {
        // Validation
        if (string.IsNullOrWhiteSpace(request.Name))
        {
            return BadRequest(new { message = "İsim alanı gereklidir." });
        }

        if (string.IsNullOrWhiteSpace(request.Email))
        {
            return BadRequest(new { message = "Email alanı gereklidir." });
        }

        if (!ValidationHelper.IsValidEmail(request.Email))
        {
            return BadRequest(new { message = "Geçerli bir email adresi giriniz." });
        }

        if (string.IsNullOrWhiteSpace(request.Password) || request.Password.Length < 6)
        {
            return BadRequest(new { message = "Şifre en az 6 karakter olmalıdır." });
        }

        // Email kontrolü
        if (await _context.Users.AnyAsync(u => u.Email == request.Email))
        {
            return BadRequest(new { message = "Bu email adresi zaten kullanılıyor." });
        }

        // Kullanıcı oluştur
        var user = new User
        {
            Id = Guid.NewGuid(),
            Name = request.Name,
            Email = request.Email,
            PasswordHash = PasswordHelper.HashPassword(request.Password),
            CreatedDate = DateTime.UtcNow
        };

        _context.Users.Add(user);
        await _context.SaveChangesAsync();

        // Token oluştur
        var token = _jwtService.GenerateToken(user.Id, user.Email);

        return Ok(new AuthResponse
        {
            User = new UserResponse
            {
                Id = user.Id.ToString(),
                Name = user.Name,
                Email = user.Email,
                Avatar = user.Avatar
            },
            Token = token
        });
    }

    // POST: api/auth/login
    [HttpPost("login")]
    public async Task<ActionResult<AuthResponse>> Login([FromBody] LoginRequest request)
    {
        var user = await _context.Users.FirstOrDefaultAsync(u => u.Email == request.Email);

        if (user == null || !PasswordHelper.VerifyPassword(request.Password, user.PasswordHash))
        {
            return Unauthorized(new { message = "Email veya şifre hatalı." });
        }

        // Token oluştur
        var token = _jwtService.GenerateToken(user.Id, user.Email);

        return Ok(new AuthResponse
        {
            User = new UserResponse
            {
                Id = user.Id.ToString(),
                Name = user.Name,
                Email = user.Email,
                Avatar = user.Avatar
            },
            Token = token
        });
    }

    // POST: api/auth/logout
    [HttpPost("logout")]
    [Microsoft.AspNetCore.Authorization.Authorize]
    public IActionResult Logout()
    {
        // JWT stateless olduğu için client-side token silinmeli
        // Bu endpoint sadece 200 OK döner
        return Ok(new { message = "Başarıyla çıkış yapıldı." });
    }

    // GET: api/auth/me
    [HttpGet("me")]
    [Microsoft.AspNetCore.Authorization.Authorize]
    public async Task<ActionResult<UserResponse>> GetMe()
    {
        var userIdClaim = User.FindFirst(System.Security.Claims.ClaimTypes.NameIdentifier);
        if (userIdClaim == null || !Guid.TryParse(userIdClaim.Value, out var userId))
        {
            return Unauthorized();
        }

        var user = await _context.Users.FindAsync(userId);
        if (user == null)
        {
            return NotFound();
        }

        return Ok(new UserResponse
        {
            Id = user.Id.ToString(),
            Name = user.Name,
            Email = user.Email,
            Avatar = user.Avatar
        });
    }

    // PUT: api/auth/profile
    [HttpPut("profile")]
    [Microsoft.AspNetCore.Authorization.Authorize]
    public async Task<ActionResult<UserResponse>> UpdateProfile([FromBody] UpdateProfileRequest request)
    {
        var userIdClaim = User.FindFirst(System.Security.Claims.ClaimTypes.NameIdentifier);
        if (userIdClaim == null || !Guid.TryParse(userIdClaim.Value, out var userId))
        {
            return Unauthorized();
        }

        var user = await _context.Users.FindAsync(userId);
        if (user == null)
        {
            return NotFound();
        }

        // Email değişikliği kontrolü
        if (!string.IsNullOrEmpty(request.Email) && request.Email != user.Email)
        {
            if (await _context.Users.AnyAsync(u => u.Email == request.Email && u.Id != userId))
            {
                return BadRequest(new { message = "Bu email adresi zaten kullanılıyor." });
            }
            user.Email = request.Email;
        }

        if (!string.IsNullOrEmpty(request.Name))
        {
            user.Name = request.Name;
        }

        if (request.Avatar != null)
        {
            user.Avatar = request.Avatar;
        }

        await _context.SaveChangesAsync();

        return Ok(new UserResponse
        {
            Id = user.Id.ToString(),
            Name = user.Name,
            Email = user.Email,
            Avatar = user.Avatar
        });
    }
}

