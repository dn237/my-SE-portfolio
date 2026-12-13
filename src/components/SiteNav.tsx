import { Link } from "@tanstack/react-router";

export function SiteNav() {
  return (
    <header className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-6 py-6 sm:py-7">
      <Link to="/" className="inline-flex min-h-11 min-w-0 items-center font-display text-sm sm:text-lg font-semibold tracking-tight">
        Diana Nichvolodova
      </Link>
      <nav aria-label="Main navigation" className="flex shrink-0 gap-3 text-xs text-muted-foreground sm:gap-6 sm:text-sm">
        <Link to="/" hash="work" className="inline-flex min-h-11 min-w-11 items-center justify-center px-1 hover:text-foreground">Work</Link>
        <Link to="/" hash="about" className="inline-flex min-h-11 min-w-11 items-center justify-center px-1 hover:text-foreground">About</Link>
        <Link to="/" hash="contact" className="inline-flex min-h-11 min-w-11 items-center justify-center px-1 hover:text-foreground">Contact</Link>
      </nav>
    </header>
  );
}
