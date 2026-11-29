import Link from "next/link";
import PageHero from "@/components/PageHero";

export default function NotFound() {
  return (
    <>
      <PageHero
        eyebrow="404"
        title="Page not found"
        lead="The page you were looking for does not exist, or has moved."
      />
      <section className="section">
        <div className="container">
          <Link href="/" className="btn btn--primary">
            Return to the home page
          </Link>
        </div>
      </section>
    </>
  );
}
