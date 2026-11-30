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
        "Sikh scripture, which Sikhs regard not as a book about the Guru " +
        "but as the living Guru itself. In the main hall everyone sits " +
        "together on the floor, because here there is no hierarchy of " +
        "rank, caste, wealth or gender.",
      "Alongside the hall is the langar, where a free vegetarian meal is " +
        "served to every person who comes through the door — Sikh or not, " +
        "in need or not. It has been part of Sikhi since Guru Nanak Dev Ji " +
        "established it over five hundred years ago.",
    ],
    // Photograph for this section. TODO: add a real image of the gurdwara.
    image: "",
    imageAlt: "",
  },

  // ── The Five Ks ───────────────────────────────────────────────────
  // The articles of faith worn by initiated Sikhs.
  fiveKs: {
    heading: "How to recognise a Sikh?",
    intro:
      "Sikhs who have taken amrit wear five articles of faith, each one a " +
      "daily reminder of the commitment they have made. Together they are " +
      "known as the Five Ks.",
    items: [
      {
        name: "Kes",
        title: "Uncut hair",
        body: "Hair is left uncut throughout life and kept covered, " +
          "usually by a turban or chunni, as an acceptance of the form " +
          "one was given rather than an attempt to improve on it.",
      },
      {
        name: "Kanga",
        title: "Wooden comb",
        body: "A small comb kept in the hair, used twice daily. It stands " +
          "for cleanliness and discipline — hair is kept tidy, not " +
          "neglected.",
      },
      {
        name: "Kara",
        title: "Steel bracelet",
        body: "A plain iron or steel band worn on the wrist. Its circle " +
          "has no beginning and no end, and it sits where the hand can " +
          "see it, as a restraint on wrongdoing.",
      },
      {
        name: "Kirpaan",
        title: "Ceremonial sword",
        body: "A blade carried as a duty to defend anyone who is " +
          "defenceless, of any faith. It is an article of faith and a " +
          "responsibility, never a weapon of aggression.",
      },
      {
        name: "Kachera",
        title: "Cotton undergarment",
        body: "A practical cotton garment, historically suited to riding " +
          "and movement, worn as a reminder of self-restraint and " +
          "readiness.",
      },
    ],
    note:
      "Not every Sikh wears all five. Those who have taken amrit commit " +
      "to them; others observe them in part. Nobody visiting is expected " +
      "to wear any of them.",
  },

  // ── History teaser ────────────────────────────────────────────────
  roots: {
    heading: "The roots of the Gurdwara",
    body:
      "TODO: two or three sentences on how this gurdwara began — the " +
      "families who founded it, when it opened on Sedgley Street, and how " +
      "it has grown since.",
    image: "",
    imageAlt: "",
    ctaLabel: "Learn more",
    ctaHref: "/about",
  },

  // ── Virtual tour ──────────────────────────────────────────────────
  // A Google Street View / Maps embed, or a Matterport tour URL.
  // In Google Maps: find the gurdwara, Share → Embed a map → copy the
  // src="..." value. Leave empty to show a placeholder.
  virtualTour: {
    heading: "Virtual tour",
    intro:
      "Have a look inside before you visit — the Darbar Sahib, the langar " +
      "hall and the entrance where shoes and head coverings are left.",
    embedUrl: "",
  },

  // ── Before you come ───────────────────────────────────────────────
  beforeYouCome: {
    heading: "Do I need to do anything before coming to the gurdwara?",
    intro:
      "Very little. Four simple courtesies, and all of them are easy to " +
      "do once you arrive — somebody will show you if you are unsure.",
    items: [
      {
        title: "Zero intoxicants",
        body: "Please do not bring tobacco, alcohol or any other " +
          "intoxicant onto the premises, and do not come having used them.",
      },
      {
        title: "Cover your head",
        body: "Everyone covers their head inside, regardless of gender or " +
          "faith. Head coverings are available at the entrance if you do " +
          "not have one.",
      },
      {
        title: "Take off your socks and shoes",
        body: "Shoes and socks come off before entering the hall. There " +
          "are racks by the door and the floors are carpeted.",
      },
      {
        title: "Wash your hands",
        body: "A washing area sits just inside the entrance. Wash your " +
          "hands, and your feet if you wish, before going through.",
      },
    ],
    note:
      "That is all. There is no dress code beyond modest clothing, no " +
      "charge, and no expectation that you take part in anything.",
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
