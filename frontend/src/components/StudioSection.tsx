import type { ReactNode } from "react";
export default function StudioSection({ id, title, summary, active, onToggle, children }: {
  id: string; title: string; summary: string; active: string; onToggle: (id: string) => void; children: ReactNode;
}) {
  const open = active === id;
  return <section className="studio-section">
    <h3><button type="button" className="studio-section-toggle" aria-expanded={open} aria-controls={"studio-panel-" + id} onClick={() => onToggle(id)}>
      <span>{title}<small>{summary}</small></span>
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
    </button></h3>
    <div id={"studio-panel-" + id} hidden={!open} className="studio-section-content">{children}</div>
  </section>;
}
