import Link from "next/link";

export default function NotFound() {
  return (
    <section className="status-page">
      <h1>404</h1>
      <p>We couldn&apos;t find the page or event you were looking for.</p>
      <Link href="/events">Browse all events</Link>
    </section>
  );
}
