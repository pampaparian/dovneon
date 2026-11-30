import Link from "next/link";

export default function NotFound() {
  return (
    <section className="hero hero-small">
      <p className="label">404</p>
      <h1 className="statement">This page does not exist.</h1>
      <p className="more">
        <Link href="/">Return to the index</Link>
      </p>
    </section>
  );
}
