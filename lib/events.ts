import { site } from "@/content/site";

export type SiteEvent = (typeof site.events)[number];

const DAY_MS = 24 * 60 * 60 * 1000;

/** Midnight today, so an event happening today still counts as upcoming. */
function startOfToday(): number {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
}

/** The date an event finishes — its endDate if given, otherwise its date. */
function eventEnd(event: SiteEvent): number {
  const raw = event.endDate || event.date;
  const t = new Date(raw).getTime();
  return Number.isNaN(t) ? 0 : t;
}

function eventStart(event: SiteEvent): number {
  const t = new Date(event.date).getTime();
  return Number.isNaN(t) ? 0 : t;
}

/** Events still to come, soonest first. Entries with unparseable dates are dropped. */
export function upcomingEvents(limit?: number): SiteEvent[] {
  const today = startOfToday();
  const list = site.events
    .filter((e) => eventStart(e) > 0 && eventEnd(e) + DAY_MS > today)
    .slice()
    .sort((a, b) => eventStart(a) - eventStart(b));

  return typeof limit === "number" ? list.slice(0, limit) : list;
}

/** Events that have already finished, most recent first. */
export function pastEvents(limit?: number): SiteEvent[] {
  const today = startOfToday();
  const list = site.events
    .filter((e) => eventStart(e) > 0 && eventEnd(e) + DAY_MS <= today)
    .slice()
    .sort((a, b) => eventStart(b) - eventStart(a));

  return typeof limit === "number" ? list.slice(0, limit) : list;
}

const dayMonth = new Intl.DateTimeFormat("en-GB", {
  weekday: "short",
  day: "numeric",
  month: "short",
});

const fullDate = new Intl.DateTimeFormat("en-GB", {
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric",
});

/** e.g. "Mon 5 Jan" — for compact cards. */
export function formatShortDate(iso: string): string {
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? iso : dayMonth.format(d);
}

/** e.g. "Monday 5 January 2026" — for full listings. */
export function formatLongDate(iso: string): string {
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? iso : fullDate.format(d);
}

/** Collapses a start/end pair into one readable range. */
export function formatDateRange(event: SiteEvent): string {
  if (!event.endDate || event.endDate === event.date) {
    return formatLongDate(event.date);
  }
  return `${formatShortDate(event.date)} – ${formatLongDate(event.endDate)}`;
}
