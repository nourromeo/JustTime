import type { RefObject } from "react";
type Page = "clock" | "journey";
type Props = { page: Page; studio: boolean; studioToggleRef: RefObject<HTMLButtonElement | null>; onPage: (page: Page) => void; onStudio: () => void };
export default function Navigation({ page, studio, studioToggleRef, onPage, onStudio }: Props) {
  return (
    <header>
        <a href={location.pathname} className="brand">
          JUSTTIME
        </a>
        <nav aria-label="Experiences">
          <button
            aria-pressed={page === "clock"}
            onClick={() => onPage("clock")}
          >
            Clock
          </button>
          <button
            aria-pressed={page === "journey"}
            onClick={() => onPage("journey")}
          >
            Journey
          </button>
          <button
            ref={studioToggleRef}
            className="studio-toggle"
            aria-label="Open Studio"
            aria-expanded={studio}
            onClick={onStudio}
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <path d="M4 6h16M4 12h16M4 18h16" />
              <circle cx="8" cy="6" r="2" fill="#171a27" />
              <circle cx="16" cy="12" r="2" fill="#171a27" />
              <circle cx="10" cy="18" r="2" fill="#171a27" />
            </svg>
          </button>
        </nav>
      </header>
  );
}
