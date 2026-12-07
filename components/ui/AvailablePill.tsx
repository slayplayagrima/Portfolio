import { site } from "@/content/site";

// Status pill with a softly pulsing green dot.
export default function AvailablePill() {
  if (!site.availability.open) return null;
  return (
    <span className="available">
      <span className="available-dot" aria-hidden="true" />
      {site.availability.label}
    </span>
  );
}
