import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import { upcomingEvents, pastEvents, formatDateRange } from "@/lib/events";
import type { SiteEvent } from "@/lib/events";
import styles from "./events.module.css";

export const metadata: Metadata = {
  title: "Events",
  description:
    "Gurpurabs, sangrand, Akhand Path and community programmes at the gurdwara.",
};

// Re-render each hour so events move from "upcoming" to "past" on time.
export const revalidate = 3600;

function EventItem({ event }: { event: SiteEvent }) {
  return (
    <li className={styles.event}>
      <div className={styles.when}>
        <time dateTime={event.date}>{formatDateRange(event)}</time>
        {event.time && <span className={styles.time}>{event.time}</span>}
      </div>
      <div>
        <h3 className={styles.title}>{event.title}</h3>
        {event.location && <p className={styles.where}>{event.location}</p>}
        {event.description && <p>{event.description}</p>}
      </div>
    </li>
  );
}

export default function EventsPage() {
  const upcoming = upcomingEvents();
  const past = pastEvents(5);

  return (
    <>
      <PageHero
        eyebrow="What's on"
        title="Events"
        lead="Gurpurabs, sangrand and community programmes. All are welcome to attend."
      />

      <section className="section">
        <div className="container">
          <h2>Upcoming</h2>

          {upcoming.length > 0 ? (
            <ul className={styles.list}>
              {upcoming.map((event) => (
                <EventItem key={`${event.title}-${event.date}`} event={event} />
              ))}
            </ul>
          ) : (
            <div className={styles.empty}>
              <p>
                No events are listed at the moment. Please{" "}
                <Link href="/contact">contact the gurdwara</Link> for the
                current programme.
              </p>
            </div>
          )}
        </div>
      </section>

      {past.length > 0 && (
        <section className="section section--subtle">
          <div className={`container ${styles.past}`}>
            <h2>Recently held</h2>
            <ul className={styles.list}>
              {past.map((event) => (
                <EventItem key={`${event.title}-${event.date}`} event={event} />
              ))}
            </ul>
          </div>
        </section>
      )}
    </>
  );
}
