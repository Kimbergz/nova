/* ============================================================
   NOVA — site settings  (THIS FILE IS SAFE FOR YOU TO EDIT)

   Plain-English guide:
   - siteName ......... the name shown in the header and footer.
   - subjects ......... the order subjects appear in on the site.
                        A subject shows its notes once a folder with the
                        SAME name exists under content/lectures/, and shows
                        an exam-papers button once it has a link in
                        paperLinks below. Add or reorder lines freely.
   - defaultLang ...... "en" (English) or "ms" (Bahasa Melayu).
                        Visitors can switch anytime in Settings.
   - heroKicker ....... the tiny label at the very top of the homepage.
   - heroLines ........ the big statement lines on the homepage.
   - disclaimer ....... the unofficial-material notice. It appears as
                        a banner on the homepage AND in the footer of
                        every page. NEVER remove it — you may reword it.

   After editing this file, also bump the number in version.js
   (see the note inside that file).
   ============================================================ */
window.SITE_CONFIG = {
  siteName: "NOVA",

  subjects: [
    "Industri Pertanian dan Makanan",
    "Keusahawanan dan Pemasaran Produk Pertanian",
    "Biologi I",
    "Biologi II",
    "Kimia I",
    "Kimia II",
    "Matematik I",
    "Matematik II",
    "Fizik I",
    "Fizik II",
    "Foundation English",
    "Academic English Skills"
  ],

  // When the site language is ENGLISH, these Malay words inside subject
  // names are swapped for display only. Folder names on GitHub never change.
  // Add more lines freely, e.g. "Sejarah": "History",
  subjectTranslations: {
    "Biologi": "Biology",
    "Kimia": "Chemistry",
    "Matematik": "Mathematics",
    "Fizik": "Physics"
  },

  defaultLang: "en",

  heroKicker: {
    en: "STUDY ARCHIVE — UNOFFICIAL",
    ms: "ARKIB NOTA — TIDAK RASMI"
  },

  heroLines: {
    en: ["Student written notes.", "Transcribed for clarity.", "Published for everyone."],
    ms: ["Nota tulisan pelajar.", "Ditranskrip untuk kejelasan.", "Diterbit untuk semua."]
  },

  disclaimer: {
    en: "This is student-made, unofficial study material. It is not produced or endorsed by the college or its lecturers, and it may contain mistakes. Always verify against official materials.",
    ms: "Ini bahan belajar tidak rasmi yang dibuat oleh pelajar. Ia bukan keluaran pihak kolej atau pensyarah dan tidak disahkan oleh mereka, dan mungkin mengandungi kesilapan. Sila sahkan dengan bahan rasmi."
  },

  /* ==========================================================
     Exam papers — one Google Drive link per subject

     Papers are no longer hosted on this site. Each subject gets
     ONE button that opens that subject's Google Drive folder in
     a new tab. To turn a subject's button on, paste the folder's
     "Anyone with the link can view" share URL as the value below
     (right-click the folder in Drive -> Share -> copy link).

     Leave a subject as "" (empty quotes) to keep showing the
     normal "no papers yet" message for it.
     ========================================================== */
  paperLinks: {
    "Industri Pertanian dan Makanan": "https://drive.google.com/drive/folders/1lnFKGpiDTxlNaUvBaC4lOexJvVnGKxMa?usp=sharing",
    "Keusahawanan dan Pemasaran Produk Pertanian": "https://drive.google.com/drive/folders/1n0oKe5Z9TaSo4CveoS9k2KQp59K_kANh?usp=sharing",
    "Biologi I": "https://drive.google.com/drive/folders/155oI05C5y_dy6jFHi_BSoimzjsYDlyXr?usp=sharing",
    "Biologi II": "",
    "Kimia I": "https://drive.google.com/drive/folders/12SgQ87PiHJTtFgM5aw7_8stuQ8BGjUQh?usp=drive_link",
    "Kimia II": "https://drive.google.com/drive/folders/1k5g6lXe2Z2Zj7_3AZjG_PI0UXU2jyuik?usp=sharing",
    "Matematik I": "https://drive.google.com/drive/folders/1ZXyStT6AHEd3XNCm1Zm7mSTSIk3S8fzp",
    "Matematik II": "",
    "Fizik I": "https://drive.google.com/drive/folders/1c-nPkZefbqzRqV8oml3ozhkeeJX8VpCm?usp=drive_link",
    "Fizik II": "",
    "Foundation English": "",
    "Academic English Skills": ""
  },

  /* ==========================================================
     Google Analytics (optional)

     1. Go to analytics.google.com and create a GA4 property for
        this site (free). It will give you a "Measurement ID"
        that looks like G-XXXXXXXXXX.
     2. Paste that ID below between the quotes.
     3. Bump the number in version.js (same as any other engine
        change) and publish.
     Leave it as "" to keep analytics off completely — nothing
     extra loads and no visitor data is collected.
     ========================================================== */
  analyticsId: "G-XEWBC8WBFT",

  // Shown as a small line in the footer, but ONLY once analyticsId
  // above is filled in. Keep it honest about what's actually running.
  analyticsNote: {
    en: "This site uses Google Analytics to see which pages get visited. No personal data is sold or shared.",
    ms: "Laman ini menggunakan Google Analytics untuk melihat halaman yang dilawati. Tiada data peribadi dijual atau dikongsi."
  },

  /* ==========================================================
     "Ask" page — academic help form

     THIS WHOLE SECTION IS YOURS. Every line of text below is a
     first-draft placeholder — rewrite it in your own words before
     (or after) you launch it. Nothing here is code; it's just text
     inside quotes, same as heroLines/disclaimer above.

     - enabled ......... set to false to hide the feature completely
                          (nav link + homepage banner both disappear)
                          without deleting any of this.
     - formEndpoints ... where submissions actually go. These come
                          from your Formspree account (formspree.io).
                          Do not share these
                          URLs publicly beyond what's already on this
                          public site; they only accept submissions,
                          they don't expose what's been sent.
     - confidentialNote  the promise shown right before someone
                          writes anything. Keep this true to what
                          Formspree actually does: only people with
                          your Formspree login can read submissions.
     ========================================================== */
  voice: {
    enabled: true,

    formEndpoints: {
      academic: "https://formspree.io/f/xnparozk"
    },

    navLabel: { en: "Ask", ms: "Tanya" },

    bannerKicker: { en: "ACADEMIC HELP", ms: "BANTUAN AKADEMIK" },
    bannerHeading: { en: "Stuck on a topic?", ms: "Tak faham sesuatu topik?" },
    bannerText: {
      en: "Tell us the subject and topic, and we'll help you get an explanation.",
      ms: "Beritahu kami subjek dan topiknya, dan kami akan bantu anda dapatkan penjelasan."
    },
    bannerCta: { en: "Ask for help", ms: "Minta bantuan" },

    confidentialNote: {
      en: "Your question is not posted on Nova. Only the people helping with it will see it.",
      ms: "Soalan anda tidak akan disiarkan di Nova. Hanya mereka yang membantu akan melihatnya."
    },

    academic: {
      formHeading: { en: "Ask for academic help", ms: "Minta bantuan akademik" },
      formIntro: {
        en: "Choose the subject and tell us which part you don't understand. You can also tell us if notes are missing.",
        ms: "Pilih subjek dan beritahu kami bahagian mana yang anda tak faham. Anda juga boleh beritahu jika ada nota yang tiada."
      },
      subjectLabel: { en: "Subject (optional)", ms: "Subjek (pilihan)" },
      subjectNoneOption: { en: "General / not sure", ms: "Umum / tidak pasti" },
      promptLabel: { en: "What are you stuck on?", ms: "Apa yang anda tak faham?" },
      promptPlaceholder: {
        en: "e.g. I don't understand how stoichiometry works, or there's no note yet for Chapter 6…",
        ms: "cth: Saya tak faham cara stoikiometri berfungsi, atau belum ada nota untuk Bab 6…"
      },
      thanksHeading: { en: "Got it.", ms: "Diterima." },
      thanksText: { en: "Thanks, your question has been sent.", ms: "Terima kasih, soalan anda telah dihantar." }
    },

    contactLabel: { en: "Want a reply? Leave your email or phone number (optional)", ms: "Nak balasan? Tinggalkan e-mel atau nombor telefon (pilihan)" },
    contactPlaceholder: { en: "email or phone number", ms: "e-mel atau nombor telefon" },

    submitLabel: { en: "Send", ms: "Hantar" },
    sendingLabel: { en: "Sending…", ms: "Menghantar…" },
    errorHeading: { en: "Couldn't send that", ms: "Tidak dapat menghantar" },
    errorText: { en: "Nothing was sent. Please check your connection and try again.", ms: "Tiada apa dihantar. Sila semak sambungan anda dan cuba lagi." }
  }
};
