import { timing, journeyLimit } from "../appConfig";
import { useEffect, useState } from "react";
type Article = {
  title?: string;
  normalizedtitle?: string;
  thumbnail?: { source: string };
  content_urls?: { desktop?: { page: string } };
};
type HistoricalEvent = {
  year: number;
  text?: string;
  title?: string;
  category?: string;
  region?: string;
  imageUrl?: string;
  sourceUrl?: string;
  sourceName?: string;
  license?: string;
  pages?: Article[];
};
const cache = new Map<string, HistoricalEvent[]>();
export default function Journey({
  now,
  zone,
  silent,
}: {
  now: Date;
  zone: string;
  silent: boolean;
}) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: zone,
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(now);
  const day = parts.find((p) => p.type === "day")!.value,
    month = parts.find((p) => p.type === "month")!.value,
    key = month + "/" + day;
  const [data, setData] = useState<{ key: string; events: HistoricalEvent[] }>({
    key: "",
    events: [],
  });
  const [index, setIndex] = useState(0),
    [error, setError] = useState(false),
    [retry, setRetry] = useState(0);
  useEffect(() => {
    const controller = new AbortController();
    setIndex(0);
    setError(false);
    const saved = cache.get(key);
    if (saved) {
      setData({ key, events: saved });
      return;
    }
    setData({ key, events: [] });
    async function load() {
      try {
        const response = await fetch(
          import.meta.env.BASE_URL + "history/" + month + "-" + day + ".json",
          { signal: controller.signal },
        );
        if (!response.ok) throw Error();
        const payload = await response.json();
        if (!Array.isArray(payload.events)) throw Error();
        const list: HistoricalEvent[] = payload.events.filter(
          (e: HistoricalEvent) =>
            Number.isFinite(e.year) &&
            typeof (e.title || e.text) === "string" &&
            (e.title || e.text)!.length > 0,
        );
        const events = list.slice(0, journeyLimit);
        if (!events.length) throw Error();
        if (controller.signal.aborted) return;
        cache.set(key, events);
        setData({ key, events });
      } catch {
        if (!controller.signal.aborted) setError(true);
      }
    }
    void load();
    return () => controller.abort();
  }, [key, retry]);
  const events = data.key === key ? data.events : [],
    count = events.length;
  useEffect(() => {
    if (count < 2) return;
    let timer: number;
    let lastMinute = Math.floor(Date.now() / timing.minuteMs);
    const sync = () => {
      const currentMinute = Math.floor(Date.now() / timing.minuteMs);
      const elapsed = currentMinute - lastMinute;
      lastMinute = currentMinute;
      if (elapsed > 0) setIndex((i) => (i + elapsed) % count);
      window.clearTimeout(timer);
      timer = window.setTimeout(sync, timing.minuteMs - (Date.now() % timing.minuteMs));
    };
    timer = window.setTimeout(sync, timing.minuteMs - (Date.now() % timing.minuteMs));
    document.addEventListener("visibilitychange", sync);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", sync);
    };
  }, [key, count]);
  const event = events[index % Math.max(1, count)];
  const article = event?.pages?.find((p) => p.thumbnail) || event?.pages?.[0];
  const [failedImage, setFailedImage] = useState("");
  const image = event?.imageUrl || article?.thumbnail?.source;
  return (
    <section className="journey" aria-label="On this day">
      <div className="journey-heading">
        <div className="journey-kicker">ON THIS DAY</div>
        <div
          className={
            "journey-controls" + (silent ? " journey-controls-hidden" : "")
          }
        >
          <button
            aria-label="Previous event"
            disabled={count < 2}
            onClick={() => setIndex((i) => (i + count - 1) % count)}
          >
            ‹
          </button>
          <span>
            {String(count ? (index % count) + 1 : 0).padStart(2, "0")} /{" "}
            {String(count).padStart(2, "0")}
          </span>
          <button
            aria-label="Next event"
            disabled={count < 2}
            onClick={() => setIndex((i) => (i + 1) % count)}
          >
            ›
          </button>
        </div>
      </div>
      {event ? (
        <article
          className={
            "journey-event" +
            (image && image !== failedImage ? "" : " journey-event-text-only")
          }
          key={key + "-" + index}
        >
          {image && image !== failedImage && (
            <img src={image} alt="" onError={() => setFailedImage(image)} />
          )}
          <div className="journey-copy">
            <div className="journey-year">
              {event.year < 0 ? Math.abs(event.year) + " BC" : event.year}
            </div>
            {event.category && (
              <div className="journey-category">
                {event.category.replace(/[-_]/g, " ")}
                {event.region && event.region !== "Global"
                  ? " · " + event.region
                  : ""}
              </div>
            )}
            {event.text && event.title && event.text !== event.title ? (
              <>
                <h2>{event.title}</h2>
                <p>{event.text}</p>
              </>
            ) : (
              <p>{event.title || event.text}</p>
            )}
            <div className="journey-attribution">
              {(event.sourceUrl || article?.content_urls?.desktop?.page) && (
                <a
                  className="journey-source"
                  href={event.sourceUrl || article?.content_urls?.desktop?.page}
                  target="_blank"
                  rel="noreferrer"
                >
                  Source · {event.sourceName || "Original article"}
                </a>
              )}
              <details className="journey-license">
                <summary>Licence</summary>
                <p>{event.license || "Attribution at source"}</p>
              </details>
            </div>
          </div>
        </article>
      ) : (
        <div className="journey-empty">
          {error ? (
            <>
              <p>Historical events are unavailable.</p>
              <button onClick={() => setRetry((i) => i + 1)}>Try again</button>
            </>
          ) : (
            <p>Discovering the past…</p>
          )}
        </div>
      )}
    </section>
  );
}
