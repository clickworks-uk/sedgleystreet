/**
 * ─────────────────────────────────────────────────────────────────────
 *  SINGLE SOURCE OF TRUTH FOR SITE CONTENT
 * ─────────────────────────────────────────────────────────────────────
 *  Everything the committee is likely to change lives in this one file.
 *  No real details have been invented — every value marked TODO must be
 *  replaced with the gurdwara's actual information before going live.
 */

export const site = {
  // ── Identity ──────────────────────────────────────────────────────
  // Taken from the gurdwara's own logo.
  name: "Guru Nanak Sikh Gurdwara",
  shortName: "Sedgley Street",
  tagline: "TODO: a short line, e.g. “A place of worship, learning and seva”",
  // Full legal / registered name, if different from the above.
  legalName: "TODO: registered charity name",
  charityNumber: "TODO: registered charity number",

  // ── Contact ───────────────────────────────────────────────────────
  address: {
    line1: "TODO: house number + Sedgley Street",
    line2: "",
    city: "Wolverhampton",
    postcode: "TODO: postcode",
    country: "United Kingdom",
  },
  phone: "TODO: +44 ...",
  email: "TODO: info@example.org",

  // ── Home page video ───────────────────────────────────────────────
  // The design opens with a full-width video band. Provide either a
  // YouTube/Vimeo embed URL, or a self-hosted file placed in /public.
  // Leaving both empty shows a titled placeholder band.
  video: {
    embedUrl: "",          // e.g. "https://www.youtube.com/embed/XXXXXXXXXXX"
    fileUrl: "",           // e.g. "/video/gurdwara.mp4"
    posterUrl: "",         // still image shown before playback
    title: "Video of Gurdwara",
  },

  // Paste the Google Maps "embed" URL here to switch the map on.
  // Google Maps → Share → Embed a map → copy the src="..." value.
  mapEmbedUrl: "",

  social: {
    facebook: "",
    instagram: "",
    youtube: "",
    whatsapp: "",
  },

  // ── Daily programme ───────────────────────────────────────────────
  // TODO: replace with the gurdwara's real daily timings.
  dailyTimings: [
    { name: "Prakash / Opening", time: "TODO", note: "Guru Granth Sahib Ji prakash" },
    { name: "Nitnem & Asa Di Var", time: "TODO", note: "" },
    { name: "Morning Diwan", time: "TODO", note: "" },
    { name: "Rehras Sahib", time: "TODO", note: "" },
    { name: "Kirtan Sohila & Sukhasan", time: "TODO", note: "Closing" },
  ],

  // ── Weekly programme ──────────────────────────────────────────────
  weeklyProgramme: [
    { day: "Sunday", title: "TODO: Weekly Diwan", time: "TODO", note: "Kirtan, katha and langar" },
    { day: "Wednesday", title: "TODO: Sukhmani Sahib Path", time: "TODO", note: "" },
    { day: "Saturday", title: "TODO: Punjabi & Kirtan classes", time: "TODO", note: "Children and adults" },
  ],

  // ── Langar ────────────────────────────────────────────────────────
  langar: {
    summary:
      "Langar — a free vegetarian meal — is served to every visitor, " +
      "regardless of background or belief. All are welcome.",
    times: "TODO: langar serving times",
  },

  // ── Services offered ──────────────────────────────────────────────
  services: [
    {
      title: "Daily Diwan",
      body: "TODO: describe the daily service — kirtan, katha, ardas and hukamnama.",
    },
    {
      title: "Langar",
      body: "TODO: describe langar provision and how sangat can contribute.",
    },
    {
      title: "Akhand Path & Sukhmani Sahib",
      body: "TODO: explain how families can arrange a path, and who to contact.",
    },
    {
      title: "Anand Karaj",
      body: "TODO: explain the process and requirements for booking a Sikh marriage ceremony.",
    },
    {
      title: "Antam Sanskar",
      body: "TODO: describe the support offered to bereaved families.",
    },
    {
      title: "Punjabi & Kirtan Classes",
      body: "TODO: describe classes for children and adults, ages and how to enrol.",
    },
  ],

  // ── Upcoming events ───────────────────────────────────────────────
  // Add or remove entries freely. Dates use ISO format: YYYY-MM-DD.
  events: [
    {
      title: "TODO: Gurpurab celebration",
      date: "2027-01-05",
      endDate: "",
      time: "TODO",
      location: "Main Darbar Hall",
      description: "TODO: a sentence or two about the programme for the day.",
    },
    {
      title: "TODO: Monthly Sangrand",
      date: "2027-01-14",
      endDate: "",
      time: "TODO",
      location: "Main Darbar Hall",
      description: "TODO: details.",
    },
  ],

  // ── Visitor guidance ──────────────────────────────────────────────
  visitorGuidance: [
    "Cover your head before entering the Darbar Hall — head coverings are available at the entrance.",
    "Remove your shoes and wash your hands in the area provided.",
    "Please do not bring tobacco, alcohol or any intoxicants onto the premises.",
    "Dress modestly. There is no requirement to be Sikh — visitors of all faiths are welcome.",
    "Photography inside the Darbar Hall is discouraged; please ask before taking pictures.",
  ],
} as const;

export type SiteConfig = typeof site;

/** Address as a single line, skipping any empty parts. */
export function formattedAddress(): string {
  const a = site.address;
  return [a.line1, a.line2, a.city, a.postcode].filter(Boolean).join(", ");
}
