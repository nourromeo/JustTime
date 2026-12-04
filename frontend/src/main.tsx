import { createRoot } from "react-dom/client";
import { useState } from "react";
import App from "./App";
import "./styles.css";

const measurementId = "G-BGHBRPEZMY";
const consentKey = "justtime.analyticsConsent.v1";
const production = location.hostname === "justtime.se" || location.hostname === "www.justtime.se";
type Choice = "accepted" | "rejected";
type AnalyticsWindow = Window & { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void };
const analyticsWindow = window as AnalyticsWindow;
function readConsent(): Choice | null {
  try {
    const value = localStorage.getItem(consentKey);
    return value === "accepted" || value === "rejected" ? value : null;
  } catch { return null; }
}
function startAnalytics() {
  if (!production || document.getElementById("justtime-ga")) return;
  analyticsWindow.dataLayer = analyticsWindow.dataLayer || [];
  analyticsWindow.gtag = function () { analyticsWindow.dataLayer!.push(arguments); };
  analyticsWindow.gtag("js", new Date());
  analyticsWindow.gtag("config", measurementId, {
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
  });
  const script = document.createElement("script");
  script.id = "justtime-ga";
  script.async = true;
  script.src = "https://www.googletagmanager.com/gtag/js?id=" + measurementId;
  document.head.appendChild(script);
}
function stopAnalytics() {
  Object.assign(window, { ["ga-disable-" + measurementId]: true });
  analyticsWindow.gtag?.("consent", "update", { analytics_storage: "denied" });
  document.getElementById("justtime-ga")?.remove();
  for (const cookie of document.cookie.split(";")) {
    const name = cookie.split("=")[0].trim();
    if (name === "_ga" || name.startsWith("_ga_")) {
      for (const domain of ["", "; domain=" + location.hostname, "; domain=.justtime.se"]) {
        document.cookie = name + "=; Max-Age=0; path=/" + domain;
      }
    }
  }
}
const initialConsent = readConsent();
if (initialConsent === "accepted") startAnalytics();

function AnalyticsConsent() {
  const [choice, setChoice] = useState<Choice | null>(initialConsent);
  const [open, setOpen] = useState(initialConsent === null);
  if (!production) return null;
  function choose(next: Choice) {
    let saved = false;
    try { localStorage.setItem(consentKey, next); saved = true; } catch { /* session only */ }
    if (next === "accepted") {
      Object.assign(window, { ["ga-disable-" + measurementId]: false });
      analyticsWindow.gtag?.("consent", "update", { analytics_storage: "granted" });
      startAnalytics();
    } else {
      stopAnalytics();
      if (choice === "accepted" && saved) { location.reload(); return; }
    }
    setChoice(next);
    setOpen(false);
  }
  const buttonStyle = { background: "#20242c", color: "#fff", border: "1px solid #aab0bc", borderRadius: 6, padding: "8px 12px", cursor: "pointer", font: "inherit" };
  return <aside aria-label="Analytics privacy" style={{ position: "fixed", bottom: "max(12px, env(safe-area-inset-bottom))", left: "max(12px, env(safe-area-inset-left))", zIndex: 1000, font: "13px/1.5 system-ui, sans-serif", maxWidth: "min(360px, calc(100vw - 24px))", color: "#fff" }}>
    {open ? <section style={{ background: "#151922", border: "1px solid #aab0bc", borderRadius: 10, padding: 14 }}>
      <strong>Analytics preferences</strong>
      <p>With your permission, JustTime uses Google Analytics to measure visits and usage. Google may store analytics cookies. You can decline or change your choice at any time. The clock works either way. <a style={{ color: "#b9d8ff" }} href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer">How Google uses data</a>.</p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
        <button type="button" style={buttonStyle} onClick={() => choose("accepted")}>Accept analytics</button>
        <button type="button" style={buttonStyle} onClick={() => choose("rejected")}>Reject analytics</button>
        {choice !== null && <button type="button" style={buttonStyle} onClick={() => setOpen(false)}>Close</button>}
      </div>
    </section> : <button type="button" style={buttonStyle} onClick={() => setOpen(true)}>Privacy settings</button>}
  </aside>;
}

createRoot(document.getElementById("root")!).render(<><App /><AnalyticsConsent /></>);
