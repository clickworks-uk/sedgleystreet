import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import { site, formattedAddress } from "@/content/site";
import styles from "./contact.module.css";

export const metadata: Metadata = {
  title: "Contact & Directions",
  description: `How to find and contact ${site.name} — address, telephone, email and travel directions.`,
};

export default function ContactPage() {
  const directionsUrl =
    "https://www.google.com/maps/dir/?api=1&destination=" +
    encodeURIComponent(formattedAddress());

  return (
    <>
      <PageHero
        eyebrow="Visit us"
        title="Contact & Directions"
        lead="Where to find us, how to get here and how to get in touch."
      />

      <section className="section">
        <div className={`container ${styles.split}`}>
          {/* ── Contact details ──────────────────────────────────── */}
          <div>
            <h2>Get in touch</h2>

            <dl className={styles.details}>
              <div className={styles.row}>
                <dt className={styles.label}>Address</dt>
                <dd>
                  <address className={styles.value}>
                    {site.address.line1}
                    {site.address.line2 && (
                      <>
                        <br />
                        {site.address.line2}
                      </>
                    )}
                    <br />
                    {site.address.city}
                    <br />
                    {site.address.postcode}
                  </address>
                </dd>
              </div>

              <div className={styles.row}>
                <dt className={styles.label}>Telephone</dt>
                <dd className={styles.value}>
                  <a href={`tel:${site.phone.replace(/\s+/g, "")}`}>{site.phone}</a>
                </dd>
              </div>

              <div className={styles.row}>
                <dt className={styles.label}>Email</dt>
                <dd className={styles.value}>
                  <a href={`mailto:${site.email}`}>{site.email}</a>
                </dd>
              </div>
            </dl>

            <p style={{ marginTop: "var(--space-6)" }}>
              <a
                className="btn btn--primary"
                href={directionsUrl}
                rel="noopener noreferrer"
                target="_blank"
              >
                Get directions
              </a>
            </p>
          </div>

          {/* ── Map ──────────────────────────────────────────────── */}
          <div className={styles.map}>
            {site.mapEmbedUrl ? (
              <iframe
                src={site.mapEmbedUrl}
                title={`Map showing the location of ${site.name}`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            ) : (
              <div className={styles.mapPlaceholder}>
                <p>
                  The map appears here once a Google Maps embed URL is added to{" "}
                  <code>content/site.ts</code>.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ── Travel ─────────────────────────────────────────────────── */}
      <section className="section section--subtle">
        <div className="container">
          <h2>Getting here</h2>
          <div className="grid grid--3">
            <div className="card">
              <h3>By car</h3>
              <p>
                TODO: Describe parking — on-site capacity, nearby streets, any
                restrictions on busy days.
              </p>
            </div>
            <div className="card">
              <h3>By bus</h3>
              <p>TODO: List the bus routes that stop nearby and the stop name.</p>
            </div>
            <div className="card">
              <h3>By train</h3>
              <p>
                TODO: Name the nearest railway station and how long the walk
                takes.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Group visits ───────────────────────────────────────────── */}
      <section className="section">
        <div className="container">
          <span className="eyebrow">Schools &amp; groups</span>
          <h2>{site.groupVisits.heading}</h2>
          <p>{site.groupVisits.intro}</p>
          <ul>
            {site.groupVisits.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
          <p>{site.groupVisits.notice}</p>
        </div>
      </section>

      {/* ── Visitor guidance ───────────────────────────────────────── */}
      <section className="section section--subtle">
        <div className="container">
          <h2>Before you visit</h2>
          <ul>
            {site.visitorGuidance.map((note, i) => (
              <li key={i}>{note}</li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
