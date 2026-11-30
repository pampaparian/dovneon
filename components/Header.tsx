import Link from "next/link";
import { site } from "@/content/site";

export function Header() {
  return (
    <header className="header">
      <Link href="/" className="wordmark" aria-label={`${site.name}, home`}>
        {site.name}
      </Link>
      <nav className="nav" aria-label="Main">
        <Link href="/work">Work</Link>
        <Link href="/profile">Profile</Link>
        <a href="#contact">Contact</a>
      </nav>
    </header>
  );
}
