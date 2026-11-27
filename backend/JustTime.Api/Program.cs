using Npgsql;
var builder = WebApplication.CreateBuilder(args);
builder.Services.AddCors(o => o.AddDefaultPolicy(p => p.WithOrigins(builder.Configuration["FrontendOrigin"] ?? "http://localhost:5173").AllowAnyHeader().AllowAnyMethod()));
var connection = builder.Configuration.GetConnectionString("JustTime") ?? "Host=localhost;Database=justtime;Username=justtime;Password=localdev";
builder.Services.AddSingleton(NpgsqlDataSource.Create(connection));
var app = builder.Build();
app.UseCors();
app.MapGet("/health", () => Results.Ok(new { status = "ok" }));
app.MapPost("/api/designs", async (Design design, NpgsqlDataSource db, CancellationToken ct) => {
 if (!new[]{"auto","dusk","ocean","dawn","space","mono"}.Contains(design.Scene) || !new[]{"classic","full","minimal"}.Contains(design.Face) || string.IsNullOrWhiteSpace(design.Zone) || design.Zone.Length > 100 || !TimeZoneInfo.TryFindSystemTimeZoneById(design.Zone, out _)) return Results.BadRequest();
 var id = Guid.NewGuid();
 await using var cmd = db.CreateCommand("INSERT INTO designs (id, scene, face, zone) VALUES ($1,$2,$3,$4)");
 cmd.Parameters.AddWithValue(id);cmd.Parameters.AddWithValue(design.Scene);cmd.Parameters.AddWithValue(design.Face);cmd.Parameters.AddWithValue(design.Zone);
 await cmd.ExecuteNonQueryAsync(ct);return Results.Created($"/api/designs/{id}", new { id });
});
app.MapGet("/api/designs/{id:guid}", async (Guid id, NpgsqlDataSource db, CancellationToken ct) => {
 await using var cmd = db.CreateCommand("SELECT scene, face, zone FROM designs WHERE id=$1");cmd.Parameters.AddWithValue(id);
 await using var reader = await cmd.ExecuteReaderAsync(ct);
 return await reader.ReadAsync(ct) ? Results.Ok(new Design(reader.GetString(0),reader.GetString(1),reader.GetString(2))) : Results.NotFound();
});
app.Run("http://localhost:5080");
record Design(string Scene, string Face, string Zone);