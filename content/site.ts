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
    // Shown over the footage. Leave caption empty for no overlay text.
    caption: "Guru Nanak Sikh Gurdwara",
    subCaption: "Sedgley Street, Wolverhampton — all are welcome",
  },

  // ── YouTube ───────────────────────────────────────────────────────
  // The live stream section needs the channel ID, which is the string
  // beginning "UC..." in the channel's URL. If the channel URL is a
  // handle (youtube.com/@name), open the channel, choose "Share
  // channel" → "Copy channel ID" to get it.
  youtube: {
    channelId: "",         // e.g. "UCxxxxxxxxxxxxxxxxxxxxxx"
    channelUrl: "",        // e.g. "https://www.youtube.com/@yourchannel"
    // Shown when nothing is streaming. Leave empty to hide the notice.
    offlineNote:
      "When there is no live programme, recordings of recent diwan are " +
      "available on our YouTube channel.",
  },

  // ── Welcome ───────────────────────────────────────────────────────
  // Written for visitors who are not Sikh and may never have been
  // inside a gurdwara. This describes Sikh practice generally, which
  // does not vary between gurdwaras, so it needs no local detail.
  welcome: {
    heading: "Welcome to the Gurdwara",
    intro:
      "A gurdwara is a Sikh place of worship. The word means “doorway to " +
      "the Guru”, and that is exactly what it is meant to be — a door that " +
      "is open to everyone. You do not need to be Sikh to come in, you do " +
      "not need to know anything about Sikhi, and you will not be asked to " +
      "take part in anything you are not comfortable with.",
    paragraphs: [
      "At the centre of every gurdwara is the Guru Granth Sahib Ji, the " +
        "Sikh scripture. Sikhs regard it not as a book about the Guru but " +
        "as the living Guru itself, which is why it is treated with such " +
        "care: placed on a raised platform beneath a canopy, attended at " +
        "all times, and why those entering the hall cover their heads, " +
        "remove their shoes and bow before it.",
      "The main hall is the Darbar Sahib. People sit on the floor — there " +
        "are no chairs at the front and nobody sits higher than anyone " +
        "else, because in the gurdwara there is no hierarchy of rank, " +
        "caste, wealth or gender. Kirtan, the singing of scripture set to " +
        "music, continues through the day, and visitors are welcome simply " +
        "to sit and listen for as long as they wish.",
      "Adjoining the hall is the langar, a kitchen and dining hall where a " +
        "free vegetarian meal is served to every single person who comes " +
        "through the door — Sikh or not, in need or not. Everyone sits " +
        "together in rows on the same floor and eats the same food. Langar " +
        "has been part of Sikhi since Guru Nanak Dev Ji established it " +
        "over five hundred years ago, as a practical rejection of the idea " +
        "that some people are too high or too low to eat beside others.",
    ],
    // Short answers to what newcomers most often want to know.
    faq: [
      {
        q: "Do I have to be Sikh to visit?",
        a: "No. Visitors of every faith and of none are genuinely welcome, " +
          "and have been for as long as gurdwaras have existed.",
      },
      {
        q: "What should I wear?",
        a: "Modest clothing that covers the legs and shoulders, and a head " +
          "covering for everyone regardless of gender. Scarves are " +
          "available at the entrance if you do not have one.",
      },
      {
        q: "Is there a charge?",
        a: "No. There is no charge to enter and no charge for langar. " +
          "Donations are welcome but never expected or solicited.",
      },
      {
        q: "How long should I stay?",
        a: "As long or as little as you like. People come and go " +
          "throughout the day; there is no set start or finish to attend.",
      },
      {
        q: "Can I take photographs?",
        a: "Please ask first, and avoid photographing inside the Darbar " +
          "Hall during worship.",
      },
      {
        q: "Will someone show me around?",
        a: "Yes — if you would like a short introduction, get in touch " +
          "beforehand and we will arrange for someone to meet you.",
      },
    ],
  },

  // ── Group visits ──────────────────────────────────────────────────
  // Schools, community groups and workplaces visiting together.
  groupVisits: {
    heading: "Bring your group",
    intro:
      "Schools, colleges, faith groups, workplaces and community " +
      "organisations are warmly welcome to visit together. A guided visit " +
      "usually includes an introduction to Sikhi, time in the Darbar " +
      "Sahib, a look around the langar hall, and as much time for " +
      "questions as you need.",
    points: [
      "Suitable for all ages, from primary school upwards",
      "Talks pitched to the age and background of the group",
      "Head coverings provided; no prior knowledge needed",
      "Langar can be arranged for the group if requested in advance",
    ],
    // TODO: confirm how much notice is needed and who coordinates visits.
    notice: "TODO: how much notice is needed, and who to contact to arrange a visit.",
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
