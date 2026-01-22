using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.ChangeTracking;
using ZamanYonetimi.API.Models;
using TaskModel = ZamanYonetimi.API.Models.Task;
using TimeEntry = ZamanYonetimi.API.Models.TimeEntry;
using Project = ZamanYonetimi.API.Models.Project;
using Goal = ZamanYonetimi.API.Models.Goal;
using TimeBlock = ZamanYonetimi.API.Models.TimeBlock;

namespace ZamanYonetimi.API.Data;

public class ApplicationDbContext : DbContext
{
    public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options)
        : base(options)
    {
    }

    public DbSet<User> Users { get; set; }
    public DbSet<Note> Notes { get; set; }
    public DbSet<CalendarEvent> CalendarEvents { get; set; }
    public DbSet<Habit> Habits { get; set; }
    public DbSet<Meeting> Meetings { get; set; }
    public DbSet<TaskModel> Tasks { get; set; }
    public DbSet<Category> Categories { get; set; }
    public DbSet<TimeEntry> TimeEntries { get; set; }
    public DbSet<Project> Projects { get; set; }
    public DbSet<Goal> Goals { get; set; }
    public DbSet<TimeBlock> TimeBlocks { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        // Habit için Marks dictionary'yi PostgreSQL JSONB olarak sakla
        modelBuilder.Entity<Habit>()
            .Property(h => h.Marks)
            .HasColumnType("jsonb")
            .HasConversion(
                v => System.Text.Json.JsonSerializer.Serialize(v, (System.Text.Json.JsonSerializerOptions?)null),
                v => System.Text.Json.JsonSerializer.Deserialize<Dictionary<string, bool>>(v, (System.Text.Json.JsonSerializerOptions?)null) ?? new Dictionary<string, bool>()
            );

        // Note için CategoryIds listesini PostgreSQL JSONB olarak sakla
        modelBuilder.Entity<Note>()
            .Property(n => n.CategoryIds)
            .HasColumnType("jsonb")
            .HasConversion(
                v => System.Text.Json.JsonSerializer.Serialize(v, (System.Text.Json.JsonSerializerOptions?)null),
                v => System.Text.Json.JsonSerializer.Deserialize<List<Guid>>(v, (System.Text.Json.JsonSerializerOptions?)null) ?? new List<Guid>()
            );
    }

    public override int SaveChanges()
    {
        ConvertDateTimeToUtc();
        return base.SaveChanges();
    }

    public override Task<int> SaveChangesAsync(CancellationToken cancellationToken = default)
    {
        ConvertDateTimeToUtc();
        return base.SaveChangesAsync(cancellationToken);
    }

    private void ConvertDateTimeToUtc()
    {
        var entries = ChangeTracker.Entries()
            .Where(e => e.State == EntityState.Added || e.State == EntityState.Modified);

        foreach (var entry in entries)
        {
            foreach (var property in entry.Properties)
            {
                if (property.Metadata.ClrType == typeof(DateTime) || property.Metadata.ClrType == typeof(DateTime?))
                {
                    if (property.CurrentValue is DateTime dateTime && dateTime.Kind == DateTimeKind.Unspecified)
                    {
                        property.CurrentValue = DateTime.SpecifyKind(dateTime, DateTimeKind.Utc);
                    }
                    else if (property.CurrentValue is DateTime dateTime2 && dateTime2.Kind == DateTimeKind.Local)
                    {
                        property.CurrentValue = dateTime2.ToUniversalTime();
                    }
                }
            }
        }
    }
}

