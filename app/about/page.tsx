import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "About & History",
  description: `The history of ${site.name}, the sangat it serves and the committee that runs it.`,
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title="About & History"
        lead={`How ${site.name} came to be, and the sangat it serves today.`}
      />

      <section className="section">
        <div className="container stack">
          <h2>Our story</h2>
          <p>
            {/* TODO: Replace the paragraphs below with the gurdwara's real
                history. Nothing here has been assumed — these are prompts
                for the committee to fill in. */}
            TODO: When was the gurdwara established, and by whom? What
            brought the founding families to the area?
          </p>
          <p>
            TODO: How has the building changed over the years — extensions,
            the opening of the current Darbar Hall, the langar hall?
          </p>
          <p>
            TODO: What does the gurdwara mean to the sangat today? How many
            families does it serve, and what does a typical week look like?
          </p>

          <hr />

          <h2>Our faith</h2>
          <p>
            Sikhi was revealed by Guru Nanak Dev Ji and carried forward
            through ten Gurus, culminating in the Guru Granth Sahib Ji &mdash;
            the eternal Guru and the living word that sits at the heart of
            every gurdwara.
          </p>
          <p>
            The gurdwara rests on three principles that shape everything we
            do: <strong>naam japna</strong> (remembrance of the Divine),{" "}
            <strong>kirat karni</strong> (honest work) and{" "}
            <strong>vand chhakna</strong> (sharing with others). Langar, served
            free to every visitor without exception, is that third principle
            made plain.
          </p>

          <hr />

          <h2>Management committee</h2>
          <p>
            {/* TODO: list the committee, or describe how it is elected. */}
            TODO: Name the current office holders (president, secretary,
            treasurer) or describe how the committee is elected and how
            often. Add contact routes for each role if appropriate.
          </p>
          <p>
            {site.legalName} is a registered charity, number{" "}
            {site.charityNumber}.
          </p>

          <hr />

          <h2>Seva &mdash; volunteering</h2>
          <p>
            The gurdwara runs on seva. Help is always needed in the langar
            hall, with cleaning, with the classes, and with maintaining the
            building.
          </p>
          <p>
            TODO: Describe how someone new can start doing seva, and who they
            should speak to.
          </p>
          <p>
            <Link href="/contact" className="btn btn--primary">
              Get in touch
            </Link>
          </p>
        </div>
      </section>
    </>
  );
}
