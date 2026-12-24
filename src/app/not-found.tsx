import Link from "next/link";
import HackerShell from "@/components/hacker/HackerShell";

export default function NotFound() {
  return (
    <HackerShell parent={{ href: "/", label: "Home" }}>
      <h1 className="hw-pixel-heading mb-3">404</h1>
      <p className="text-[var(--hw-muted)]">
        page not found. head back{" "}
        <Link href="/" className="hw-link">
          home
        </Link>
        .
      </p>
    </HackerShell>
  );
}

