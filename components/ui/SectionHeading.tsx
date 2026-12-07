import type { ReactNode } from "react";

// Section title with a "/LABEL" tag, a serif heading and a giant faded
// word behind it. Reused by every section on the site.
export default function SectionHeading({
  label,
  ghost,
  children,
  aside,
}: {
  label: string;
  ghost: string;
  children: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <header className="section-head">
      <span className="section-ghost" aria-hidden="true">
        {ghost}
      </span>
      <p className="t-label section-label">/{label}</p>
      <div className="section-head-row">
        <h2 className="t-h2 section-title">{children}</h2>
        {aside && <div className="section-aside">{aside}</div>}
      </div>
    </header>
  );
}
