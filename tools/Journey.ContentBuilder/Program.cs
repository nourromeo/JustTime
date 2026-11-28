using System.Collections.Concurrent;
using System.Net;
using System.Text.Json;
using System.Text.Json.Serialization;

// Builds editorial candidates from reusable, attributed public sources. It deliberately
// leaves selection traceable: candidates live beside (and never overwrite) approved output.
var root = FindRepositoryRoot();
var candidateDirectory = Path.Combine(root, "tools", "Journey.ContentBuilder", "data", "candidates");
var approvedDirectory = Path.Combine(root, "frontend", "public", "history");
Directory.CreateDirectory(candidateDirectory);
Directory.CreateDirectory(approvedDirectory);

var validateOnly = args.Contains("--validate", StringComparer.OrdinalIgnoreCase);
if (validateOnly)
{
    var result = Validate(approvedDirectory);
    Console.WriteLine($"Validated {result.Files} day files. Missing: {result.Missing}. Unverified: {result.Unverified}.");
    return result.Missing + result.Unverified == 0 ? 0 : 2;
}

using var http = new HttpClient { Timeout = TimeSpan.FromSeconds(45) };
http.DefaultRequestHeaders.UserAgent.ParseAdd("JustTime-Journey-ContentBuilder/1.0 (https://github.com/justtime; educational content collector)");
var options = new JsonSerializerOptions { PropertyNamingPolicy = JsonNamingPolicy.CamelCase, PropertyNameCaseInsensitive = true, WriteIndented = true };
var dates = Enumerable.Range(1, 366).Select(day => new DateOnly(2024, 1, 1).AddDays(day - 1)).ToArray(); // 2024 supplies Feb 29.
var failures = new ConcurrentBag<string>();
using var gate = new SemaphoreSlim(6);
var tasks = dates.Select(async date =>
{
    await gate.WaitAsync();
    try { await CollectDay(date, http, candidateDirectory, approvedDirectory, options); }
    catch (Exception ex) { failures.Add($"{date:MM-dd}: {ex.Message}"); }
    finally { gate.Release(); }
});
await Task.WhenAll(tasks);
var checkedOutput = Validate(approvedDirectory);
Console.WriteLine($"Generated {checkedOutput.Files}/366 approved files. Missing: {checkedOutput.Missing}; unverified: {checkedOutput.Unverified}.");
foreach (var failure in failures.Order()) Console.Error.WriteLine($"FAILED {failure}");
return failures.IsEmpty && checkedOutput.Missing == 0 && checkedOutput.Unverified == 0 ? 0 : 1;

static async Task CollectDay(DateOnly date, HttpClient http, string candidatesDir, string approvedDir, JsonSerializerOptions json)
{
    var key = date.ToString("MM-dd");
    var requestUrl = $"https://en.wikipedia.org/api/rest_v1/feed/onthisday/events/{date.Month}/{date.Day}";
    using var response = await http.GetAsync(requestUrl);
    response.EnsureSuccessStatusCode();
    await using var stream = await response.Content.ReadAsStreamAsync();
    var feed = await JsonSerializer.DeserializeAsync<OnThisDayFeed>(stream, json) ?? new OnThisDayFeed();
    var candidates = feed.Events.Select(e => ToCandidate(e, key)).Where(e => e is not null).Cast<JourneyEvent>()
        .Concat(NasaMilestones(key)).GroupBy(e => Normalize(e.Title)).Select(g => g.OrderByDescending(e => e.Score).First())
        .OrderByDescending(e => e.Score).ThenBy(e => e.Year).Take(24).ToList();
    var approved = Diversify(candidates).Take(10).ToList();
    var candidateDocument = new HistoryDay(key, candidates, "candidate", DateTimeOffset.UtcNow.ToString("O"));
    var approvedDocument = new HistoryDay(key, approved, "approved", DateTimeOffset.UtcNow.ToString("O"));
    await File.WriteAllTextAsync(Path.Combine(candidatesDir, key + ".json"), JsonSerializer.Serialize(candidateDocument, json));
    await File.WriteAllTextAsync(Path.Combine(approvedDir, key + ".json"), JsonSerializer.Serialize(approvedDocument, json));
}

static JourneyEvent? ToCandidate(OnThisDayEvent item, string key)
{
    var page = item.Pages?.FirstOrDefault();
    if (string.IsNullOrWhiteSpace(item.Text) || page?.ContentUrls?.Desktop?.Page is not { Length: > 0 } url) return null;
    var category = Classify(item.Text + " " + page.Description);
    if (category == "conflict" || IsLowValue(item.Text)) return null;
    var score = Score(item.Text, item.Year, category, page.Coordinates);
    return new JourneyEvent($"wiki-{key}-{item.Year}-{Math.Abs(Normalize(item.Text).GetHashCode())}", item.Year, item.Text.Trim(), category,
        Region(page.Coordinates, item.Text), score, url, page.Thumbnail?.Source,
        "Wikimedia content: CC BY-SA 4.0 unless the linked page indicates otherwise; image licence must be checked at its Wikimedia file page.",
        "Wikipedia On This Day", true);
}

static IEnumerable<JourneyEvent> NasaMilestones(string key) => key switch
{
    "01-31" => [Nasa("explorer-1", 1958, "Explorer 1, the first U.S. satellite, is launched and returns the first evidence of the Van Allen radiation belts.", "science", "North America", "https://www.nasa.gov/history/explorer-1/", "https://www.nasa.gov/multimedia/guidelines/index.html")],
    "07-20" => [Nasa("apollo-11", 1969, "Apollo 11 lands on the Moon, marking the first crewed lunar landing.", "exploration", "North America", "https://www.nasa.gov/mission/apollo-11/", "https://www.nasa.gov/multimedia/guidelines/index.html")],
    "10-04" => [Nasa("sputnik", 1957, "Sputnik 1 becomes the first artificial Earth satellite, beginning the space age.", "technology", "Europe & Central Asia", "https://www.nasa.gov/history/sputnik/", "https://www.nasa.gov/multimedia/guidelines/index.html")],
    _ => []
};
static JourneyEvent Nasa(string id, int year, string title, string category, string region, string source, string license) =>
    new($"nasa-{id}", year, title, category, region, 100, source, null, "NASA content is generally not subject to U.S. copyright; verify third-party material at the source.", "NASA History", true);

static IEnumerable<JourneyEvent> Diversify(IEnumerable<JourneyEvent> input)
{
    var usedCategories = new Dictionary<string, int>();
    foreach (var item in input.OrderByDescending(x => x.Score))
    {
        usedCategories.TryGetValue(item.Category, out var categoryCount);
        if (categoryCount >= 3) continue;
        usedCategories[item.Category] = categoryCount + 1;
        yield return item;
    }
}

static string Classify(string text)
{
    var t = text.ToLowerInvariant();
    if (Has(t, "discover", "scientist", "physics", "medicine", "vaccine", "dna", "astronom")) return "science";
    if (Has(t, "computer", "internet", "engine", "telephone", "satellite", "rocket", "aircraft", "invent")) return "technology";
    if (Has(t, "expedition", "explor", "first person", "lands on", "voyage", "summit")) return "exploration";
    if (Has(t, "museum", "novel", "film", "music", "opera", "art", "theatre", "literature")) return "culture";
    if (Has(t, "independence", "constitution", "rights", "abolish", "university", "treaty", "civilization")) return "civilization";
    if (Has(t, "war", "battle", "coup", "assassinat", "attack", "killed")) return "conflict";
    return "human-achievement";
}
static bool Has(string text, params string[] terms) => terms.Any(text.Contains);
static bool IsLowValue(string text) => Has(text.ToLowerInvariant(), "born", "dies", "elected", "resigns", "wins the", "football", "baseball");
static int Score(string text, int year, string category, Coordinates? coordinates)
{
    var baseScore = category switch { "science" => 82, "technology" => 80, "exploration" => 80, "civilization" => 78, "culture" => 72, _ => 64 };
    if (Has(text.ToLowerInvariant(), "first", "world", "international", "independence", "human")) baseScore += 8;
    if (year is > 1500 and < 2020) baseScore += 3;
    if (coordinates is not null) baseScore += 2;
    return baseScore;
}
static string Region(Coordinates? c, string text)
{
    if (c is null) return "Global";
    if (c.Lat >= 0 && c.Lon < -30) return "North America";
    if (c.Lat < 0 && c.Lon < -30) return "Latin America & Caribbean";
    if (c.Lat < 0 && c.Lon >= -30 && c.Lon < 60) return "Africa";
    if (c.Lat >= 0 && c.Lon is >= -30 and < 60) return "Europe & Central Asia";
    if (c.Lat >= 0 && c.Lon >= 60) return "Asia & Pacific";
    return "Oceania";
}
static string Normalize(string text) => new(text.ToLowerInvariant().Where(char.IsLetterOrDigit).ToArray());
static (int Files, int Missing, int Unverified) Validate(string dir)
{
    var files = 0; var missing = 0; var unverified = 0;
    foreach (var date in Enumerable.Range(1, 366).Select(i => new DateOnly(2024, 1, 1).AddDays(i - 1)))
    {
        var file = Path.Combine(dir, date.ToString("MM-dd") + ".json");
        if (!File.Exists(file)) { missing++; continue; }
        files++;
        try { var day = JsonSerializer.Deserialize<HistoryDay>(File.ReadAllText(file), new JsonSerializerOptions { PropertyNameCaseInsensitive = true }); if (day?.Events is not { Count: > 0 } || day.Events.Count > 10 || day.Events.Any(e => !e.Verified || string.IsNullOrWhiteSpace(e.SourceUrl))) unverified++; }
        catch { unverified++; }
    }
    return (files, missing, unverified);
}
static string FindRepositoryRoot()
{
    for (var directory = new DirectoryInfo(Environment.CurrentDirectory); directory is not null; directory = directory.Parent)
        if (File.Exists(Path.Combine(directory.FullName, "README.md")) && Directory.Exists(Path.Combine(directory.FullName, "frontend"))) return directory.FullName;
    throw new DirectoryNotFoundException("Run inside the JustTime repository.");
}

public record HistoryDay(string Date, List<JourneyEvent> Events, string Status, string GeneratedAt);
public record JourneyEvent(string Id, int Year, string Title, string Category, string Region, int Score, string SourceUrl, string? ImageUrl, string License, string SourceName, bool Verified);
public sealed class OnThisDayFeed { [JsonPropertyName("events")] public List<OnThisDayEvent> Events { get; init; } = []; }
public sealed class OnThisDayEvent { public int Year { get; init; } public string Text { get; init; } = ""; public List<WikiPage>? Pages { get; init; } }
public sealed class WikiPage { public string? Description { get; init; } [JsonPropertyName("content_urls")] public WikiUrls? ContentUrls { get; init; } public WikiImage? Thumbnail { get; init; } public Coordinates? Coordinates { get; init; } }
public sealed class WikiUrls { public WikiDesktop? Desktop { get; init; } }
public sealed class WikiDesktop { public string? Page { get; init; } }
public sealed class WikiImage { public string? Source { get; init; } }
public sealed class Coordinates { public double Lat { get; init; } public double Lon { get; init; } }
