import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Services & Programmes",
  description:
    "Daily diwan, langar, Akhand Path, Anand Karaj, Antam Sanskar and " +
    "classes in Punjabi and kirtan.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="What we offer"
        title="Services & Programmes"
        lead="Daily worship, langar, ceremonies and classes — open to all."
      />

      {/* ── Services ───────────────────────────────────────────────── */}
      <section className="section">
        <div className="container">
          <div className="grid grid--3">
            {site.services.map((service) => (
              <article key={service.title} className="card">
                <h3>{service.title}</h3>
                <p>{service.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── Daily timings ──────────────────────────────────────────── */}
      <section className="section section--subtle">
        <div className="container">
          <h2>Daily timings</h2>
          <table className="timings">
            <caption>
              Timings may vary on gurpurabs and sangrand. Please telephone to
              confirm before travelling.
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
      </section>

      {/* ── Weekly programme ───────────────────────────────────────── */}
      <section className="section">
        <div className="container">
          <h2>Weekly programme</h2>
          <table className="timings">
            <thead>
              <tr>
                <th scope="col">Day</th>
                <th scope="col">Programme</th>
                <th scope="col">Time</th>
                <th scope="col">Notes</th>
              </tr>
            </thead>
            <tbody>
              {site.weeklyProgramme.map((item) => (
                <tr key={`${item.day}-${item.title}`}>
                  <th scope="row">{item.day}</th>
                  <td>{item.title}</td>
                  <td>{item.time}</td>
                  <td>{item.note || "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* ── Booking ────────────────────────────────────────────────── */}
      <section className="section section--subtle">
        <div className="container stack">
          <h2>Arranging a ceremony</h2>
          <p>
            For an Akhand Path, Sukhmani Sahib Path, Anand Karaj or Antam
            Sanskar, please contact the gurdwara office. TODO: state how much
            notice is needed, what the requirements are, and who to ask for.
          </p>
          <p>
            <Link href="/contact" className="btn btn--primary">
              Contact the office
            </Link>
          </p>
        </div>
      </section>
    </>
  );
}
