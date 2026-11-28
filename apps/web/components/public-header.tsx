import Link from "next/link";
import type { Route } from "next";
import { HeardLogo } from "./heard-logo";

export function PublicHeader({ marketing = false }: { marketing?: boolean }) {
  return (
    <header className={`public-header hv-site-header ${marketing ? "public-header--marketing" : ""}`}>
      <div className="hv-site-header__inner">
        <Link aria-label="heard home" href="/"><HeardLogo /></Link>
        <nav className="public-header-nav hv-site-header__nav" aria-label="Primary navigation">
          <Link href={"/#how-it-works" as Route}>How it works</Link>
          <Link href={"/walkthrough" as Route}>Walkthrough</Link>
          <Link href="/f/demo-heard">Guest demo</Link>
          <Link href="/login">Sign in</Link>
          <Link className="public-header-cta" href={"/register?source=homepage" as Route}>Start using heard</Link>
        </nav>
        <details className="public-mobile-menu">
          <summary aria-label="Open navigation"><span className="public-menu-lines" aria-hidden="true" /></summary>
          <div className="public-mobile-panel">
            <Link href={"/#how-it-works" as Route}>How it works</Link>
            <Link href={"/walkthrough" as Route}>Walkthrough</Link>
            <Link href="/f/demo-heard">Guest demo</Link>
            <Link href="/login">Sign in</Link>
            <Link className="public-mobile-primary" href={"/register?source=homepage" as Route}>Start using heard</Link>
          </div>
        </details>
      </div>
    </header>
  );
}
