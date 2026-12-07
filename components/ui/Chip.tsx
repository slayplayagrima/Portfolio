import type { ReactNode } from "react";

// Small outlined pill for tags like "Next.js" or "Quant".
export default function Chip({ children }: { children: ReactNode }) {
  return <span className="chip">{children}</span>;
}
