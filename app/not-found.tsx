import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main" className="page">
      <section className="block">
        <h2>
          Page not found<span>.</span>
        </h2>
        <p>That page is not on the Quantara Social site.</p>
        <div className="actions">
          <Link className="pill" href="/">
            Back home
          </Link>
        </div>
      </section>
    </main>
  );
}
