import { createRoot } from "react-dom/client";
import App from "./App";
import "./styles.css";

// Remove identifiers left by the retired Google Analytics integration.
try { localStorage.removeItem("justtime.analyticsConsent.v1"); } catch { /* storage unavailable */ }
for (const cookie of document.cookie.split(";")) {
  const name = cookie.split("=")[0].trim();
  if (name === "_ga" || name === "_ga_BGHBRPEZMY") {
    for (const domain of ["", "; domain=" + location.hostname, "; domain=.justtime.se"]) {
      document.cookie = name + "=; Max-Age=0; path=/" + domain;
    }
  }
}

createRoot(document.getElementById("root")!).render(<App />);

// Vercel Web Analytics: first-party script, production only, no cookies.
if (location.hostname === "justtime.se" || location.hostname === "www.justtime.se") {
  const analytics = window as Window & { va?: (...args: unknown[]) => void; vaq?: unknown[][] };
  analytics.va = analytics.va || ((...args: unknown[]) => { (analytics.vaq ||= []).push(args); });
  const script = document.createElement("script");
  script.defer = true;
  script.src = "/_vercel/insights/script.js";
  document.head.appendChild(script);
}
