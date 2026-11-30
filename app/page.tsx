import Link from "next/link";
import VideoBand from "@/components/VideoBand";
import { site } from "@/content/site";
import { upcomingEvents, formatShortDate } from "@/lib/events";
import styles from "./home.module.css";

// Re-render each hour so the "upcoming events" list does not go stale.
export const revalidate = 3600;

export default function HomePage() {
  const events = upcomingEvents(3);

  return (
    <>
      {/* ── Video band, as the design opens with ───────────────────── */}
      <VideoBand />

      {/* ── Hero ───────────────────────────────────────────────────── */}
      <section className={styles.hero}>
        <div className="container">
          <span className={`eyebrow ${styles.heroEyebrow}`}>
            Sat Sri Akal &mdash; Welcome
          </span>
          <h1 className={styles.heroTitle}>
            {site.name}
            <span className={styles.heroSub}>{site.shortName}, {site.address.city}</span>
          </h1>
          <p className={styles.heroLead}>{site.tagline}</p>
          <div className={styles.heroActions}>
            <Link href="/contact" className="btn btn--gold">
              Plan your visit
            </Link>
            <Link href="/services" className="btn btn--on-dark">
              Services &amp; programmes
            </Link>
          </div>
        </div>
      </section>

      {/* ── Timings and langar ─────────────────────────────────────── */}
      <section className="section">
        <div className={`container ${styles.split}`}>
          <div>
            <h2>Daily programme</h2>
            <table className="timings">
              <caption>
                Timings may vary on gurpurabs and sangrand. Please telephone
                to confirm before travelling.
              </caption>
              <thead>
                <tr>
                  <th scope="col">Programme</th>
                  <th scope="col">Time</th>
                  <th scope="col">Notes</th>
                </tr>
              </thead>
              <tbody>
                {site.dailyTimings.map((item) => (
                  <tr key={item.name}>
                    <th scope="row">{item.name}</th>
                    <td>{item.time}</td>
                    <td>{item.note || "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className={styles.panel}>
            <h3>Langar</h3>
            <p>{site.langar.summary}</p>
            <p>
              <strong>Served:</strong> {site.langar.times}
            </p>
            <Link href="/services" className="btn btn--outline">
              More about our services
            </Link>
          </div>
        </div>
      </section>

      {/* ── Upcoming events ────────────────────────────────────────── */}
      <section className="section section--subtle">
        <div className="container">
          <div className={styles.sectionHead}>
            <span className="eyebrow">What&rsquo;s on</span>
            <h2>Upcoming events</h2>
            <p>
              Gurpurabs, sangrand and community programmes at the gurdwara.
            </p>
          </div>

          {events.length > 0 ? (
            <>
              <ul className={styles.eventList}>
                {events.map((event) => (
                  <li key={`${event.title}-${event.date}`} className={styles.event}>
                    <time className={styles.eventDate} dateTime={event.date}>
                      {formatShortDate(event.date)}
                    </time>
                    <div>
                      <h3 className={styles.eventTitle}>{event.title}</h3>
                      <p className={styles.eventMeta}>
                        {event.time}
                        {event.location && ` · ${event.location}`}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
              <p style={{ marginTop: "var(--space-5)" }}>
                <Link href="/events" className="btn btn--outline">
                  See all events
                </Link>
              </p>
            </>
          ) : (
            <p>
              There are no events listed at the moment. Please{" "}
              <Link href="/contact">get in touch</Link> for the current programme.
            </p>
          )}
        </div>
      </section>

      {/* ── Visiting ───────────────────────────────────────────────── */}
      <section className="section">
        <div className="container">
          <div className={styles.sectionHead}>
            <span className="eyebrow">First time here?</span>
            <h2>Visiting the gurdwara</h2>
            <p>
              Everyone is welcome, of every faith and none. A few simple
              courtesies help everybody feel at ease.
            </p>
          </div>

          <div className="grid grid--3">
            {site.visitorGuidance.map((note, i) => (
              <div key={i} className="card">
                <h3>{i + 1}</h3>
                <p>{note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Closing call to action ─────────────────────────────────── */}
      <section className="section section--subtle">
        <div className={`container ${styles.cta}`}>
          <h2>Come and join us</h2>
          <p>
            Whether you wish to attend diwan, share in langar, or simply
            look around and ask questions &mdash; you are welcome.
          </p>
          <div className={styles.ctaActions}>
            <Link href="/contact" className="btn btn--primary">
              Contact &amp; directions
            </Link>
            <Link href="/about" className="btn btn--outline">
              About the gurdwara
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
