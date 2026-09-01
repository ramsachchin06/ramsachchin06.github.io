/* ============================================================
   EDIT THIS FILE ONLY.
   Everything on the site is driven by the CONFIG object below.
   ============================================================ */

const CONFIG = {
  /* ---- The basics ---------------------------------------- */
  yourName: "Sachchin",
  herName: "Thilakshika",

  // The date your story started (YYYY-MM-DD). Used for the day counter.
  startDate: "2021-09-03",

  // Shown on the envelope before she opens it.
  gateHint: "A little something for My Panda Kutty",

  // Hero
  heroKicker: "Five years of us",
  heroSubtitle: "Every day since has been my favourite day.",

  /* ---- Background music (optional) ------------------------
     Drop an mp3 in assets/music/ and put the path here.
     Leave it as "" to hide the music button entirely.        */
  music: "assets/music/love.mp3",
  musicTitle: "Our song",

  /* ---- The timeline ---------------------------------------
     One entry per chapter. Add or remove freely.
     photo: path to an image in assets/photos/ (or "" for none)
     ------------------------------------------------------- */
  timeline: [
    {
      label: "Year One",
      date: "2021 – 2022",
      title: "The beginning",
      text: "The day everything quietly changed. I had no idea I was meeting the person I'd build a life around.",
      photo: "assets/photos/year-1.jpg"
    },
    {
      label: "Year Two",
      date: "2022 – 2023",
      title: "Finding our rhythm",
      text: "We learned each other's silences, favourite orders and worst jokes. Home stopped being a place.",
      photo: "assets/photos/year-2.jpg"
    },
    {
      label: "Year Three",
      date: "2023 – 2024",
      title: "Us against everything",
      text: "The year that tested us and lost. We came out of it closer than we went in.",
      photo: "assets/photos/year-3.jpg"
    },
    {
      label: "Year Four",
      date: "2024 – 2025",
      title: "Adventures",
      text: "New cities, terrible directions, the best food, and a camera roll neither of us can delete.",
      photo: "assets/photos/year-4.jpg"
    },
    {
      label: "Year Five",
      date: "2025 – 2026",
      title: "Here, now",
      text: "Five years in and I still look for you first in every room.",
      photo: "assets/photos/year-5.jpg"
    }
  ],

  /* ---- Gallery -------------------------------------------
     Just list your photos. Captions are optional.
     ------------------------------------------------------ */
  gallery: [
    { photo: "assets/photos/moment-1.jpg", caption: "That day" },
    { photo: "assets/photos/moment-2.jpg", caption: "Golden hour" },
    { photo: "assets/photos/moment-3.jpg", caption: "You, laughing" },
    { photo: "assets/photos/moment-4.jpg", caption: "Our table" },
    { photo: "assets/photos/moment-5.jpg", caption: "The trip" },
    { photo: "assets/photos/moment-6.jpg", caption: "Just us" },
    { photo: "assets/photos/moment-7.jpg", caption: "Sunday morning" },
    { photo: "assets/photos/moment-8.jpg", caption: "Forever this" },
    { photo: "assets/photos/moment-9.jpg", caption: "Still us" },
    { photo: "assets/photos/moment-10.jpg", caption: "My favourite" }
  ],

  /* ---- Reasons (tap to reveal cards) --------------------- */
  reasonsTitle: "Reasons, in no particular order",
  reasons: [
    "The way you laugh at your own jokes before you finish them.",
    "You make ordinary Tuesdays feel like something.",
    "You remember the small things I never said twice.",
    "How safe your silence feels.",
    "You are kind when no one is watching.",
    "Your hand always finds mine first.",
    "You believed in me before I did.",
    "Five years and you still make me nervous in the best way."
  ],

  /* ---- The letter ----------------------------------------
     Separate paragraphs with a blank line.
     ------------------------------------------------------ */
  letterGreeting: "My love,",
  letter: `Five years. I have been trying to write this for a week and everything I put down felt too small for what you are.

Thank you for the mornings, the arguments we solved at 1am, the food you stole off my plate, the way you show up for me without being asked. Thank you for choosing this, and me, over and over.

I don't need a grand promise for this. Just the next five. And the five after that.`,
  letterSignoff: "Always yours,",

  /* ---- Finale -------------------------------------------- */
  finaleTitle: "Happy 5th Anniversary",
  finaleText: "Here's to us, and to every year we haven't lived yet.",
  finaleButton: "Again ♥"
};
