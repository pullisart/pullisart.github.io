/* =====================================================================
   PULLISART — CONTENT FILE
   This is the only file you need to edit to add or change artworks.

   HOW TO EDIT
   - Text goes between quotes: "like this".
   - Every item ends with a comma, like the examples below.
   - Leave a field as "" (empty quotes) if you don't know it yet:
     the website simply hides it.
   - After saving, refresh the website to see the change.
   ===================================================================== */

window.SITE = {
  artist: "Pullis",
  email: "pullisart@gmail.com",          // the address shown on every page
  instagram: "https://instagram.com/pullis.art",
  x: "https://twitter.com/PullisArt",
  city: "Taipei",                       // shown with the local time in the header ("" to hide)
  timeZone: "Asia/Taipei"
};

/* ---------------------------------------------------------------------
   ARTWORKS
   category: "painting", "paper" or "digital"
   status:   "available" | "reserved" | "sold" | "collection" | "nfs"
             (collection = "Private collection", nfs = "Not for sale")
   selected: true  → shown first on the homepage (12 works in all:
             the selected ones, then the others in this order)
   image:    the main photograph (upload the file next to this one).
             A small copy named "t-" + file name makes grids load faster;
             without it the site simply uses the full photo.
   more:     extra photographs: detail, installation, scale
   ------------------------------------------------------------------- */

window.WORKS = [
  /* ---------- PAINTINGS ---------- */
  {
    id: "duality",                       // used in the web address: work.html?id=duality
    no: "PA-001",                        // catalogue number
    title: "Duality",
    year: "",                            // e.g. "2024"
    category: "painting",            // painting | paper | digital
    medium: "Acrylic and markers on canvas",
    size: "50 × 70 cm",
    status: "available",
    selected: true,
    image: "duality.jpg",
    more: [],
    text: "",                            // optional: 2–4 sentences about the work
    exhibitions: ["taipei-2025"]
  },
  {
    id: "panorama",
    no: "PA-002",
    title: "Panorama",
    year: "",
    category: "painting",
    medium: "Acrylic and markers on canvas",
    size: "",
    status: "sold",
    selected: true,
    image: "panorama.jpg",
    more: [],
    text: "",
    exhibitions: []
  },
  {
    id: "inside-the-point",
    no: "PA-003",
    title: "Inside the Point",
    year: "",
    category: "painting",
    medium: "Acrylic and markers on canvas",
    size: "",
    status: "sold",
    selected: true,
    image: "inside-the-point.jpg",
    more: [],
    text: "",
    exhibitions: []
  },
  {
    id: "untitled-pullis",
    no: "PA-004",
    title: "Untitled Pullis",
    year: "",
    category: "painting",
    medium: "Oil on canvas",
    size: "",
    status: "available",
    selected: false,
    image: "untitled-pullis.jpg",
    more: [],
    text: "",
    exhibitions: []
  },

  /* ---------- DIGITAL WORKS (from your print files) ---------- */
  {
    id: "2", no: "", title: "2", year: "",
    category: "digital", medium: "Digital work", size: "", status: "",
    selected: false,
    image: "2.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "azure", no: "", title: "Azure", year: "",
    category: "digital", medium: "Digital work", size: "", status: "",
    selected: false,
    image: "azure.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "birth-of-doubts", no: "", title: "Birth of Doubts", year: "",
    category: "digital", medium: "Digital work", size: "", status: "",
    selected: false,
    image: "birth-of-doubts.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "brivido", no: "", title: "Brivido", year: "",
    category: "digital", medium: "Digital work", size: "", status: "",
    selected: false,
    image: "brivido.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "broken-tears", no: "", title: "Broken Tears", year: "",
    category: "digital", medium: "Digital work", size: "", status: "",
    selected: false,
    image: "broken-tears.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "danza-malinconica", no: "", title: "Danza Malinconica", year: "",
    category: "digital", medium: "Digital work", size: "", status: "",
    selected: false,
    image: "danza-malinconica.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "disordine", no: "", title: "Disordine", year: "",
    category: "digital", medium: "Digital work", size: "", status: "",
    selected: false,
    image: "disordine.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "distacco", no: "", title: "Distacco", year: "",
    category: "digital", medium: "Digital work", size: "", status: "",
    selected: false,
    image: "distacco.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "distract-yourself", no: "", title: "Distract Yourself", year: "",
    category: "digital", medium: "Digital work", size: "", status: "",
    selected: false,
    image: "distract-yourself.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "espressione", no: "", title: "Espressione", year: "",
    category: "digital", medium: "Digital work", size: "", status: "",
    selected: false,
    image: "espressione.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "fast-movement", no: "", title: "Fast Movement", year: "",
    category: "digital", medium: "Digital work", size: "", status: "",
    selected: false,
    image: "fast-movement.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "flusso-indefinito", no: "", title: "Flusso Indefinito", year: "",
    category: "digital", medium: "Digital work", size: "", status: "",
    selected: false,
    image: "flusso-indefinito.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "folies", no: "", title: "Folies", year: "",
    category: "digital", medium: "Digital work", size: "", status: "",
    selected: false,
    image: "folies.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "freedom", no: "", title: "Freedom", year: "",
    category: "digital", medium: "Digital work", size: "", status: "",
    selected: true,
    image: "freedom.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "generazione-di-colori", no: "", title: "Generazione di Colori", year: "",
    category: "digital", medium: "Digital work", size: "", status: "",
    selected: false,
    image: "generazione-di-colori.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "geometry-2", no: "", title: "Geometry 2", year: "",
    category: "digital", medium: "Digital work", size: "", status: "",
    selected: false,
    image: "geometry-2.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "geometry-3", no: "", title: "Geometry 3", year: "",
    category: "digital", medium: "Digital work", size: "", status: "",
    selected: false,
    image: "geometry-3.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "geometry-4", no: "", title: "Geometry 4", year: "",
    category: "digital", medium: "Digital work", size: "", status: "",
    selected: false,
    image: "geometry-4.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "geometry-1", no: "", title: "Geometry 1", year: "",
    category: "digital", medium: "Digital work", size: "", status: "",
    selected: false,
    image: "geometry-1.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "gioia", no: "", title: "Gioia", year: "",
    category: "digital", medium: "Digital work", size: "", status: "",
    selected: false,
    image: "gioia.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "graffio", no: "", title: "Graffio", year: "",
    category: "digital", medium: "Digital work", size: "", status: "",
    selected: false,
    image: "graffio.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "half", no: "", title: "Half", year: "",
    category: "digital", medium: "Digital work", size: "", status: "",
    selected: false,
    image: "half.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "hot-waves", no: "", title: "Hot Waves", year: "",
    category: "digital", medium: "Digital work", size: "", status: "",
    selected: false,
    image: "hot-waves.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "icy-heart", no: "", title: "Icy Heart", year: "",
    category: "digital", medium: "Digital work", size: "", status: "",
    selected: false,
    image: "icy-heart.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "immersion", no: "", title: "Immersion", year: "",
    category: "digital", medium: "Digital work", size: "", status: "",
    selected: false,
    image: "immersion.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "infinite-paths", no: "", title: "Infinite Paths", year: "",
    category: "digital", medium: "Digital work", size: "", status: "",
    selected: false,
    image: "infinite-paths.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "legame", no: "", title: "Legame", year: "",
    category: "digital", medium: "Digital work", size: "", status: "",
    selected: false,
    image: "legame.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "light-pink", no: "", title: "Light Pink", year: "",
    category: "digital", medium: "Digital work", size: "", status: "",
    selected: false,
    image: "light-pink.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "light-windy", no: "", title: "Light Windy", year: "",
    category: "digital", medium: "Digital work", size: "", status: "",
    selected: false,
    image: "light-windy.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "little-things", no: "", title: "Little Things", year: "",
    category: "digital", medium: "Digital work", size: "", status: "",
    selected: false,
    image: "little-things.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "loud", no: "", title: "Loud", year: "",
    category: "digital", medium: "Digital work", size: "", status: "",
    selected: true,
    image: "loud.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "miraggio", no: "", title: "Miraggio", year: "",
    category: "digital", medium: "Digital work", size: "", status: "",
    selected: false,
    image: "miraggio.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "mite", no: "", title: "Mite", year: "",
    category: "digital", medium: "Digital work", size: "", status: "",
    selected: false,
    image: "mite.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "nature-viva", no: "", title: "Nature Viva", year: "",
    category: "digital", medium: "Digital work", size: "", status: "",
    selected: false,
    image: "nature-viva.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "nuove-sensazioni", no: "", title: "Nuove Sensazioni", year: "",
    category: "digital", medium: "Digital work", size: "", status: "",
    selected: false,
    image: "nuove-sensazioni.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "passion", no: "", title: "Passion", year: "",
    category: "digital", medium: "Digital work", size: "", status: "",
    selected: false,
    image: "passion.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "pescatrice-di-sogni", no: "", title: "Pescatrice di Sogni", year: "",
    category: "digital", medium: "Digital work", size: "", status: "",
    selected: true,
    image: "pescatrice-di-sogni.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "red-passion", no: "", title: "Red Passion", year: "",
    category: "digital", medium: "Digital work", size: "", status: "",
    selected: false,
    image: "red-passion.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "rosso", no: "", title: "Rosso", year: "",
    category: "digital", medium: "Digital work", size: "", status: "",
    selected: false,
    image: "rosso.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "same-different", no: "", title: "Same Different", year: "",
    category: "digital", medium: "Digital work", size: "", status: "",
    selected: false,
    image: "same-different.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "seasons", no: "", title: "Seasons", year: "",
    category: "digital", medium: "Digital work", size: "", status: "",
    selected: false,
    image: "seasons.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "semplicita", no: "", title: "Semplicità", year: "",
    category: "digital", medium: "Digital work", size: "", status: "",
    selected: false,
    image: "semplicita.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "serenity-1", no: "", title: "Serenity 1", year: "",
    category: "digital", medium: "Digital work", size: "", status: "",
    selected: false,
    image: "serenity-1.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "serenity-2", no: "", title: "Serenity 2", year: "",
    category: "digital", medium: "Digital work", size: "", status: "",
    selected: false,
    image: "serenity-2.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "serenity-3", no: "", title: "Serenity 3", year: "",
    category: "digital", medium: "Digital work", size: "", status: "",
    selected: false,
    image: "serenity-3.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "serenity-4", no: "", title: "Serenity 4", year: "",
    category: "digital", medium: "Digital work", size: "", status: "",
    selected: false,
    image: "serenity-4.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "serenity-5", no: "", title: "Serenity 5", year: "",
    category: "digital", medium: "Digital work", size: "", status: "",
    selected: false,
    image: "serenity-5.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "sfumature", no: "", title: "Sfumature", year: "",
    category: "digital", medium: "Digital work", size: "", status: "",
    selected: false,
    image: "sfumature.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "sguardo-complice", no: "", title: "Sguardo Complice", year: "",
    category: "digital", medium: "Digital work", size: "", status: "",
    selected: false,
    image: "sguardo-complice.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "shock", no: "", title: "Shock", year: "",
    category: "digital", medium: "Digital work", size: "", status: "",
    selected: false,
    image: "shock.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "slow-creation", no: "", title: "Slow Creation", year: "",
    category: "digital", medium: "Digital work", size: "", status: "",
    selected: false,
    image: "slow-creation.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "slow-time", no: "", title: "Slow Time", year: "",
    category: "digital", medium: "Digital work", size: "", status: "",
    selected: false,
    image: "slow-time.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "soffice", no: "", title: "Soffice", year: "",
    category: "digital", medium: "Digital work", size: "", status: "",
    selected: false,
    image: "soffice.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "stelle-di-colori", no: "", title: "Stelle di Colori", year: "",
    category: "digital", medium: "Digital work", size: "", status: "",
    selected: false,
    image: "stelle-di-colori.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "sudden-coldness", no: "", title: "Sudden Coldness", year: "",
    category: "digital", medium: "Digital work", size: "", status: "",
    selected: false,
    image: "sudden-coldness.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "suoni-veloci", no: "", title: "Suoni Veloci", year: "",
    category: "digital", medium: "Digital work", size: "", status: "",
    selected: true,
    image: "suoni-veloci.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "suono-del-silenzio", no: "", title: "Suono del Silenzio", year: "",
    category: "digital", medium: "Digital work", size: "", status: "",
    selected: false,
    image: "suono-del-silenzio.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "sweet-dance", no: "", title: "Sweet Dance", year: "",
    category: "digital", medium: "Digital work", size: "", status: "",
    selected: false,
    image: "sweet-dance.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "taglio-indefinito", no: "", title: "Taglio Indefinito", year: "",
    category: "digital", medium: "Digital work", size: "", status: "",
    selected: true,
    image: "taglio-indefinito.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "tired", no: "", title: "Tired", year: "",
    category: "digital", medium: "Digital work", size: "", status: "",
    selected: false,
    image: "tired.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "unnecessary-suffering", no: "", title: "Unnecessary Suffering", year: "",
    category: "digital", medium: "Digital work", size: "", status: "",
    selected: false,
    image: "unnecessary-suffering.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "untitled-45", no: "", title: "Untitled 45", year: "",
    category: "digital", medium: "Digital work", size: "", status: "",
    selected: false,
    image: "untitled-45.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "untitled", no: "", title: "Untitled", year: "",
    category: "digital", medium: "Digital work", size: "", status: "",
    selected: false,
    image: "untitled.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "untitled-1", no: "", title: "Untitled 1", year: "",
    category: "digital", medium: "Digital work", size: "", status: "",
    selected: false,
    image: "untitled-1.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "untitled-2", no: "", title: "Untitled 2", year: "",
    category: "digital", medium: "Digital work", size: "", status: "",
    selected: false,
    image: "untitled-2.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "untitledd", no: "", title: "Untitledd", year: "",
    category: "digital", medium: "Digital work", size: "", status: "",
    selected: false,
    image: "untitledd.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "vento-pungente", no: "", title: "Vento Pungente", year: "",
    category: "digital", medium: "Digital work", size: "", status: "",
    selected: false,
    image: "vento-pungente.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "viaggio", no: "", title: "Viaggio", year: "",
    category: "digital", medium: "Digital work", size: "", status: "",
    selected: false,
    image: "viaggio.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "visione-contorta", no: "", title: "Visione Contorta", year: "",
    category: "digital", medium: "Digital work", size: "", status: "",
    selected: false,
    image: "visione-contorta.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "visual-silence", no: "", title: "Visual Silence", year: "",
    category: "digital", medium: "Digital work", size: "", status: "",
    selected: true,
    image: "visual-silence.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "vita", no: "", title: "Vita", year: "",
    category: "digital", medium: "Digital work", size: "", status: "",
    selected: false,
    image: "vita.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "wall", no: "", title: "Wall", year: "",
    category: "digital", medium: "Digital work", size: "", status: "",
    selected: false,
    image: "wall.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "who-is-watching", no: "", title: "Who Is Watching", year: "",
    category: "digital", medium: "Digital work", size: "", status: "",
    selected: false,
    image: "who-is-watching.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "yellow-dreams", no: "", title: "Yellow Dreams", year: "",
    category: "digital", medium: "Digital work", size: "", status: "",
    selected: false,
    image: "yellow-dreams.jpg", more: [], text: "", exhibitions: []
  }

  /* TO ADD A WORK: copy one block from { to }, paste it above this note,
     put a comma between blocks, and change the details. */
];

/* ---------------------------------------------------------------------
   EDITIONS (limited prints)
   edition:   e.g. "Edition of 10"
   available: e.g. "4 available"  (or "" to hide)
   price:     optional, e.g. "€180"  (or "" to hide)
   Titles below come from your current print page: please confirm them.
   ------------------------------------------------------------------- */

/* ---------------------------------------------------------------------
   COLLECT — how each kind of work is offered.
   Shown on the Collect page, on every work's page and in the Studio.
   Every work is for sale unless its status says otherwise
   (status: "collection", "reserved" or "nfs").
   --------------------------------------------------------------------- */
window.COLLECT = {
  painting: "Original, one of a kind",
  paper: "Original drawing, 1/1",
  digital: "Signed print, 30 × 40 cm, edition of 2",
  prices: "Prices on request",
  price: "Price on request"          // shown on every work that is for sale
};
/* For new works on paper, use: medium: "Watercolour and markers on paper", size: "F4 (about 21 × 33 cm)" */

/* EDITIONS: digital works whose prints are already partly sold.
   "available" says how many of the two signed prints are left. */
window.EDITIONS = [
  { id: "sweet-dance", no: "PE-001", title: "Sweet Dance", year: "", edition: "Edition of 2", available: "1 available", price: "", image: "sweet-dance.jpg" },
  { id: "untitled-45", no: "PE-002", title: "Untitled 45", year: "", edition: "Edition of 2", available: "1 available", price: "", image: "untitled-45.jpg" },
  { id: "geometry-1", no: "PE-003", title: "Geometry 1", year: "", edition: "Edition of 2", available: "1 available", price: "", image: "geometry-1.jpg" },
  { id: "soffice", no: "PE-004", title: "Soffice", year: "", edition: "Edition of 2", available: "1 available", price: "", image: "soffice.jpg" },
  { id: "generazione-di-colori", no: "PE-005", title: "Generazione di Colori", year: "", edition: "Edition of 2", available: "1 available", price: "", image: "generazione-di-colori.jpg" }
];

/* ---------------------------------------------------------------------
   EXHIBITIONS — newest first, one block per show.
   kind:   "Solo exhibition" or "Group exhibition" (the CV groups them)
   onView: text shown under "On view now" while works are still there
           (leave "" when the show is over)
   about:  one sentence about the venue (shown with "On view now")
   address: street address; a "Map" link is made from it automatically
   poster: file name of the exhibition poster (or "" for none)
   link:   "#taipei-2025" opens the full exhibition section on the page
   ------------------------------------------------------------------- */

window.EXHIBITIONS = [
  { year: "2026", title: "Italian Aperitivo", place: "Infinito Cucina", city: "Taipei", dates: "Sunday 6 December 2026", kind: "Solo exhibition",
    onView: "Four major works on permanent display",
    about: "An intimate Italian omakase restaurant by chef Francesco Stagliano, open by reservation.",
    address: "No. 138-3, Section 4, Civic Boulevard, Da\u2019an District, Taipei", poster: "poster-infinito-cucina-2026.jpg", link: "" },
  { year: "2026", title: "Back to the Beginning (\u56de\u5230\u521d\u5fc3)", place: "CHiA Caf\u00e9 \u5609\u9ede\u5496\u5561", city: "Taipei", dates: "13\u201330 August 2026", kind: "Solo exhibition",
    onView: "", about: "", address: "No. 291, Section 1, Dihua Street, Taipei", poster: "poster-chia-cafe-2026.jpg", link: "" },
  { year: "2026", title: "Drubiaglissima", place: "", city: "Avigliana, Turin", dates: "25 July 2026", kind: "Solo exhibition",
    onView: "", about: "", address: "", poster: "poster-drubiaglissima-2026.jpg", link: "" },
  { year: "2025\u201326", title: "Pullis \u2014 Solo Exhibition", place: "\u5927\u6a4b\u753a Ohashicho", city: "Taipei", dates: "8 November 2025 \u2013 4 January 2026", kind: "Solo exhibition",
    onView: "Major works on permanent display",
    about: "A select shop for trend pieces and vintage finds in the old Dadaocheng neighbourhood.",
    address: "No. 172, Anxi Street, Datong District, Taipei", poster: "poster-taipei-2025.jpg", link: "#taipei-2025" },
  { year: "2023", title: "Sharewood", place: "", city: "Turin", dates: "5\u201317 June 2023", kind: "Solo exhibition",
    onView: "", about: "", address: "", poster: "", link: "" }
];
