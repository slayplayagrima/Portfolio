import Link from "next/link";
import type { ReactNode } from "react";

type Props = {
  href: string;
  children: ReactNode;
  variant?: "dark" | "light" | "ghost";
  arrow?: boolean;
  external?: boolean;
};

// Rounded pill link-button. Dark by default, with an optional ↗ arrow.
export default function Button({
  href,
  children,
  variant = "dark",
  arrow = true,
  external = false,
}: Props) {
  const content = (
    <>
      <span>{children}</span>
      {arrow && (
        <span className="btn-arrow" aria-hidden="true">
          ↗
        </span>
      )}
    </>
  );
  const className = `btn btn-${variant}`;

  if (external) {
    return (
      <a href={href} className={className} target="_blank" rel="noreferrer">
        {content}
      </a>
    );
  }
  return (
    <Link href={href} className={className}>
      {content}
    </Link>
  );
}
