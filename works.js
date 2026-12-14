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

  /* ---------- WORKS ON PAPER: original drawings, 1/1, newest first
     (date: the day the drawing was made, from the file name) ---------- */
  {
    id: "d-2023-10-15-coloured-shadows", no: "PD-106", title: "Coloured Shadows", date: "2023-10-15", year: "2023",
    category: "paper", medium: "Watercolour and markers on paper", size: "F4 (about 21 × 33 cm)", status: "available",
    selected: false,
    image: "d-2023-10-15-coloured-shadows.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "d-2023-03-16-untitled", no: "PD-105", title: "Untitled", date: "2023-03-16", year: "2023",
    category: "paper", medium: "Watercolour and markers on paper", size: "F4 (about 21 × 33 cm)", status: "available",
    selected: false,
    image: "d-2023-03-16-untitled.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "d-2022-12-25-impronta-di-colori", no: "PD-104", title: "Impronta di colori", date: "2022-12-25", year: "2022",
    category: "paper", medium: "Watercolour and markers on paper", size: "F4 (about 21 × 33 cm)", status: "available",
    selected: false,
    image: "d-2022-12-25-impronta-di-colori.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "d-2022-10-15-4", no: "PD-103", title: "4", date: "2022-10-15", year: "2022",
    category: "paper", medium: "Watercolour and markers on paper", size: "F4 (about 21 × 33 cm)", status: "available",
    selected: false,
    image: "d-2022-10-15-4.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "d-2022-10-06-cattura-di-colori", no: "PD-102", title: "Cattura di Colori", date: "2022-10-06", year: "2022",
    category: "paper", medium: "Watercolour and markers on paper", size: "F4 (about 21 × 33 cm)", status: "available",
    selected: false,
    image: "d-2022-10-06-cattura-di-colori.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "d-2022-10-02-ritmo", no: "PD-101", title: "Ritmo", date: "2022-10-02", year: "2022",
    category: "paper", medium: "Watercolour and markers on paper", size: "F4 (about 21 × 33 cm)", status: "available",
    selected: false,
    image: "d-2022-10-02-ritmo.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "d-2022-09-20-stickman-arso", no: "PD-100", title: "Stickman Arso", date: "2022-09-20", year: "2022",
    category: "paper", medium: "Watercolour and markers on paper", size: "F4 (about 21 × 33 cm)", status: "available",
    selected: false,
    image: "d-2022-09-20-stickman-arso.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "d-2022-09-16-gravita", no: "PD-099", title: "Gravità", date: "2022-09-16", year: "2022",
    category: "paper", medium: "Watercolour and markers on paper", size: "F4 (about 21 × 33 cm)", status: "available",
    selected: false,
    image: "d-2022-09-16-gravita.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "d-2022-09-09-intersezione-di-forme", no: "PD-098", title: "Intersezione di Forme", date: "2022-09-09", year: "2022",
    category: "paper", medium: "Watercolour and markers on paper", size: "F4 (about 21 × 33 cm)", status: "available",
    selected: false,
    image: "d-2022-09-09-intersezione-di-forme.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "d-2022-09-03-untitled", no: "PD-097", title: "Untitled", date: "2022-09-03", year: "2022",
    category: "paper", medium: "Watercolour and markers on paper", size: "F4 (about 21 × 33 cm)", status: "available",
    selected: false,
    image: "d-2022-09-03-untitled.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "d-2022-08-30-disordine-rosa", no: "PD-096", title: "Disordine Rosa", date: "2022-08-30", year: "2022",
    category: "paper", medium: "Watercolour and markers on paper", size: "F4 (about 21 × 33 cm)", status: "available",
    selected: false,
    image: "d-2022-08-30-disordine-rosa.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "d-2022-08-28-no", no: "PD-095", title: "No", date: "2022-08-28", year: "2022",
    category: "paper", medium: "Watercolour and markers on paper", size: "F4 (about 21 × 33 cm)", status: "available",
    selected: false,
    image: "d-2022-08-28-no.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "d-2022-07-20-urlo-profondo", no: "PD-094", title: "Urlo Profondo", date: "2022-07-20", year: "2022",
    category: "paper", medium: "Watercolour and markers on paper", size: "F4 (about 21 × 33 cm)", status: "available",
    selected: false,
    image: "d-2022-07-20-urlo-profondo.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "d-2022-07-08-3", no: "PD-093", title: "3", date: "2022-07-08", year: "2022",
    category: "paper", medium: "Watercolour and markers on paper", size: "F4 (about 21 × 33 cm)", status: "available",
    selected: false,
    image: "d-2022-07-08-3.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "d-2022-07-02-attesa", no: "PD-092", title: "Attesa", date: "2022-07-02", year: "2022",
    category: "paper", medium: "Watercolour and markers on paper", size: "F4 (about 21 × 33 cm)", status: "available",
    selected: false,
    image: "d-2022-07-02-attesa.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "d-2022-06-26-wild-colors", no: "PD-091", title: "Wild Colors", date: "2022-06-26", year: "2022",
    category: "paper", medium: "Watercolour and markers on paper", size: "F4 (about 21 × 33 cm)", status: "available",
    selected: false,
    image: "d-2022-06-26-wild-colors.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "d-2022-06-13-happy-memories", no: "PD-090", title: "Happy Memories", date: "2022-06-13", year: "2022",
    category: "paper", medium: "Watercolour and markers on paper", size: "F4 (about 21 × 33 cm)", status: "available",
    selected: false,
    image: "d-2022-06-13-happy-memories.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "d-2022-05-28-expression", no: "PD-089", title: "Expression", date: "2022-05-28", year: "2022",
    category: "paper", medium: "Watercolour and markers on paper", size: "F4 (about 21 × 33 cm)", status: "available",
    selected: false,
    image: "d-2022-05-28-expression.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "d-2022-05-17-forme-vive", no: "PD-088", title: "Forme Vive", date: "2022-05-17", year: "2022",
    category: "paper", medium: "Watercolour and markers on paper", size: "F4 (about 21 × 33 cm)", status: "available",
    selected: false,
    image: "d-2022-05-17-forme-vive.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "d-2022-05-09-scorcio-freddo", no: "PD-087", title: "Scorcio Freddo", date: "2022-05-09", year: "2022",
    category: "paper", medium: "Watercolour and markers on paper", size: "F4 (about 21 × 33 cm)", status: "available",
    selected: false,
    image: "d-2022-05-09-scorcio-freddo.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "d-2022-05-08-riflessioni", no: "PD-086", title: "Riflessioni", date: "2022-05-08", year: "2022",
    category: "paper", medium: "Watercolour and markers on paper", size: "F4 (about 21 × 33 cm)", status: "available",
    selected: false,
    image: "d-2022-05-08-riflessioni.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "d-2022-05-06-saturo", no: "PD-085", title: "Saturo", date: "2022-05-06", year: "2022",
    category: "paper", medium: "Watercolour and markers on paper", size: "F4 (about 21 × 33 cm)", status: "available",
    selected: false,
    image: "d-2022-05-06-saturo.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "d-2022-04-27-slegati", no: "PD-084", title: "Slegati", date: "2022-04-27", year: "2022",
    category: "paper", medium: "Watercolour and markers on paper", size: "F4 (about 21 × 33 cm)", status: "available",
    selected: false,
    image: "d-2022-04-27-slegati.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "d-2022-04-23-sguardi-molli", no: "PD-083", title: "Sguardi Molli", date: "2022-04-23", year: "2022",
    category: "paper", medium: "Watercolour and markers on paper", size: "F4 (about 21 × 33 cm)", status: "available",
    selected: false,
    image: "d-2022-04-23-sguardi-molli.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "d-2022-04-21-riflesso", no: "PD-082", title: "Riflesso", date: "2022-04-21", year: "2022",
    category: "paper", medium: "Watercolour and markers on paper", size: "F4 (about 21 × 33 cm)", status: "available",
    selected: false,
    image: "d-2022-04-21-riflesso.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "d-2022-04-15-untitled", no: "PD-081", title: "Untitled", date: "2022-04-15", year: "2022",
    category: "paper", medium: "Watercolour and markers on paper", size: "F4 (about 21 × 33 cm)", status: "available",
    selected: false,
    image: "d-2022-04-15-untitled.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "d-2022-04-09-stupore", no: "PD-080", title: "Stupore", date: "2022-04-09", year: "2022",
    category: "paper", medium: "Watercolour and markers on paper", size: "F4 (about 21 × 33 cm)", status: "available",
    selected: false,
    image: "d-2022-04-09-stupore.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "d-2022-04-07-fatica", no: "PD-079", title: "Fatica", date: "2022-04-07", year: "2022",
    category: "paper", medium: "Watercolour and markers on paper", size: "F4 (about 21 × 33 cm)", status: "available",
    selected: false,
    image: "d-2022-04-07-fatica.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "d-2022-04-05-verticale", no: "PD-078", title: "Verticale", date: "2022-04-05", year: "2022",
    category: "paper", medium: "Watercolour and markers on paper", size: "F4 (about 21 × 33 cm)", status: "available",
    selected: false,
    image: "d-2022-04-05-verticale.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "d-2022-04-01-vulnerabilita", no: "PD-077", title: "Vulnerabilità", date: "2022-04-01", year: "2022",
    category: "paper", medium: "Watercolour and markers on paper", size: "F4 (about 21 × 33 cm)", status: "available",
    selected: false,
    image: "d-2022-04-01-vulnerabilita.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "d-2022-03-21-visione-molle", no: "PD-076", title: "Visione Molle", date: "2022-03-21", year: "2022",
    category: "paper", medium: "Watercolour and markers on paper", size: "F4 (about 21 × 33 cm)", status: "available",
    selected: false,
    image: "d-2022-03-21-visione-molle.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "d-2022-03-14-caldo-scomposto", no: "PD-075", title: "Caldo Scomposto", date: "2022-03-14", year: "2022",
    category: "paper", medium: "Watercolour and markers on paper", size: "F4 (about 21 × 33 cm)", status: "available",
    selected: false,
    image: "d-2022-03-14-caldo-scomposto.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "d-2022-03-12-tensione", no: "PD-074", title: "Tensione", date: "2022-03-12", year: "2022",
    category: "paper", medium: "Watercolour and markers on paper", size: "F4 (about 21 × 33 cm)", status: "available",
    selected: false,
    image: "d-2022-03-12-tensione.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "d-2022-03-07-tratti", no: "PD-073", title: "Tratti", date: "2022-03-07", year: "2022",
    category: "paper", medium: "Watercolour and markers on paper", size: "F4 (about 21 × 33 cm)", status: "available",
    selected: false,
    image: "d-2022-03-07-tratti.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "d-2022-03-01-hug", no: "PD-072", title: "Hug", date: "2022-03-01", year: "2022",
    category: "paper", medium: "Watercolour and markers on paper", size: "F4 (about 21 × 33 cm)", status: "available",
    selected: false,
    image: "d-2022-03-01-hug.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "d-2022-02-19-far-door", no: "PD-071", title: "Far Door", date: "2022-02-19", year: "2022",
    category: "paper", medium: "Watercolour and markers on paper", size: "F4 (about 21 × 33 cm)", status: "available",
    selected: false,
    image: "d-2022-02-19-far-door.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "d-2022-02-13-not-hidden", no: "PD-070", title: "Not hidden", date: "2022-02-13", year: "2022",
    category: "paper", medium: "Watercolour and markers on paper", size: "F4 (about 21 × 33 cm)", status: "available",
    selected: false,
    image: "d-2022-02-13-not-hidden.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "d-2022-02-12-malinconia", no: "PD-069", title: "Malinconia", date: "2022-02-12", year: "2022",
    category: "paper", medium: "Watercolour and markers on paper", size: "F4 (about 21 × 33 cm)", status: "available",
    selected: false,
    image: "d-2022-02-12-malinconia.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "d-2022-02-10-forme-di-colori", no: "PD-068", title: "Forme di colori", date: "2022-02-10", year: "2022",
    category: "paper", medium: "Watercolour and markers on paper", size: "F4 (about 21 × 33 cm)", status: "available",
    selected: false,
    image: "d-2022-02-10-forme-di-colori.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "d-2022-02-09-chiuso-dentro", no: "PD-067", title: "Chiuso Dentro", date: "2022-02-09", year: "2022",
    category: "paper", medium: "Watercolour and markers on paper", size: "F4 (about 21 × 33 cm)", status: "available",
    selected: false,
    image: "d-2022-02-09-chiuso-dentro.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "d-2022-02-07-calma-lenta", no: "PD-066", title: "Calma Lenta", date: "2022-02-07", year: "2022",
    category: "paper", medium: "Watercolour and markers on paper", size: "F4 (about 21 × 33 cm)", status: "available",
    selected: false,
    image: "d-2022-02-07-calma-lenta.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "d-2022-02-05-2", no: "PD-065", title: "2", date: "2022-02-05", year: "2022",
    category: "paper", medium: "Watercolour and markers on paper", size: "F4 (about 21 × 33 cm)", status: "available",
    selected: false,
    image: "d-2022-02-05-2.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "d-2022-02-04-soft-scream", no: "PD-064", title: "Soft Scream", date: "2022-02-04", year: "2022",
    category: "paper", medium: "Watercolour and markers on paper", size: "F4 (about 21 × 33 cm)", status: "available",
    selected: false,
    image: "d-2022-02-04-soft-scream.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "d-2022-02-01-1", no: "PD-063", title: "1", date: "2022-02-01", year: "2022",
    category: "paper", medium: "Watercolour and markers on paper", size: "F4 (about 21 × 33 cm)", status: "available",
    selected: false,
    image: "d-2022-02-01-1.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "d-2022-01-30-stickman-progression", no: "PD-062", title: "Stickman progression", date: "2022-01-30", year: "2022",
    category: "paper", medium: "Watercolour and markers on paper", size: "F4 (about 21 × 33 cm)", status: "available",
    selected: false,
    image: "d-2022-01-30-stickman-progression.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "d-2022-01-28-untitled", no: "PD-061", title: "Untitled", date: "2022-01-28", year: "2022",
    category: "paper", medium: "Watercolour and markers on paper", size: "F4 (about 21 × 33 cm)", status: "available",
    selected: false,
    image: "d-2022-01-28-untitled.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "d-2022-01-21-infinito", no: "PD-060", title: "Infinito", date: "2022-01-21", year: "2022",
    category: "paper", medium: "Watercolour and markers on paper", size: "F4 (about 21 × 33 cm)", status: "available",
    selected: false,
    image: "d-2022-01-21-infinito.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "d-2022-01-19-sfogo", no: "PD-059", title: "Sfogo", date: "2022-01-19", year: "2022",
    category: "paper", medium: "Watercolour and markers on paper", size: "F4 (about 21 × 33 cm)", status: "available",
    selected: false,
    image: "d-2022-01-19-sfogo.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "d-2022-01-16-dream", no: "PD-058", title: "Dream", date: "2022-01-16", year: "2022",
    category: "paper", medium: "Watercolour and markers on paper", size: "F4 (about 21 × 33 cm)", status: "available",
    selected: false,
    image: "d-2022-01-16-dream.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "d-2022-01-13-vicinanza", no: "PD-057", title: "Vicinanza", date: "2022-01-13", year: "2022",
    category: "paper", medium: "Watercolour and markers on paper", size: "F4 (about 21 × 33 cm)", status: "available",
    selected: false,
    image: "d-2022-01-13-vicinanza.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "d-2022-01-11-untitled", no: "PD-056", title: "Untitled", date: "2022-01-11", year: "2022",
    category: "paper", medium: "Watercolour and markers on paper", size: "F4 (about 21 × 33 cm)", status: "available",
    selected: false,
    image: "d-2022-01-11-untitled.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "d-2022-01-08-incubi-molli", no: "PD-055", title: "Incubi Molli", date: "2022-01-08", year: "2022",
    category: "paper", medium: "Watercolour and markers on paper", size: "F4 (about 21 × 33 cm)", status: "available",
    selected: false,
    image: "d-2022-01-08-incubi-molli.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "d-2022-01-07-scomposto", no: "PD-054", title: "Scomposto", date: "2022-01-07", year: "2022",
    category: "paper", medium: "Watercolour and markers on paper", size: "F4 (about 21 × 33 cm)", status: "available",
    selected: false,
    image: "d-2022-01-07-scomposto.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "d-2022-01-04-not-pure", no: "PD-053", title: "Not pure", date: "2022-01-04", year: "2022",
    category: "paper", medium: "Watercolour and markers on paper", size: "F4 (about 21 × 33 cm)", status: "available",
    selected: false,
    image: "d-2022-01-04-not-pure.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "d-2021-12-29-rigido", no: "PD-052", title: "Rigido", date: "2021-12-29", year: "2021",
    category: "paper", medium: "Watercolour and markers on paper", size: "F4 (about 21 × 33 cm)", status: "available",
    selected: false,
    image: "d-2021-12-29-rigido.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "d-2021-12-26-out", no: "PD-051", title: "Out", date: "2021-12-26", year: "2021",
    category: "paper", medium: "Watercolour and markers on paper", size: "F4 (about 21 × 33 cm)", status: "available",
    selected: false,
    image: "d-2021-12-26-out.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "d-2021-12-25-smorfie", no: "PD-050", title: "Smorfie", date: "2021-12-25", year: "2021",
    category: "paper", medium: "Watercolour and markers on paper", size: "F4 (about 21 × 33 cm)", status: "available",
    selected: false,
    image: "d-2021-12-25-smorfie.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "d-2021-12-19-disordine", no: "PD-049", title: "Disordine", date: "2021-12-19", year: "2021",
    category: "paper", medium: "Watercolour and markers on paper", size: "F4 (about 21 × 33 cm)", status: "available",
    selected: false,
    image: "d-2021-12-19-disordine.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "d-2021-12-17-senza-titolo", no: "PD-048", title: "Senza titolo", date: "2021-12-17", year: "2021",
    category: "paper", medium: "Watercolour and markers on paper", size: "F4 (about 21 × 33 cm)", status: "available",
    selected: false,
    image: "d-2021-12-17-senza-titolo.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "d-2021-12-14-riflessi", no: "PD-047", title: "Riflessi", date: "2021-12-14", year: "2021",
    category: "paper", medium: "Watercolour and markers on paper", size: "F4 (about 21 × 33 cm)", status: "available",
    selected: false,
    image: "d-2021-12-14-riflessi.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "d-2021-12-08-quiete", no: "PD-046", title: "Quiete", date: "2021-12-08", year: "2021",
    category: "paper", medium: "Watercolour and markers on paper", size: "F4 (about 21 × 33 cm)", status: "available",
    selected: false,
    image: "d-2021-12-08-quiete.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "d-2021-12-07-untitled", no: "PD-045", title: "Untitled", date: "2021-12-07", year: "2021",
    category: "paper", medium: "Watercolour and markers on paper", size: "F4 (about 21 × 33 cm)", status: "available",
    selected: false,
    image: "d-2021-12-07-untitled.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "d-2021-12-05-near", no: "PD-044", title: "Near", date: "2021-12-05", year: "2021",
    category: "paper", medium: "Watercolour and markers on paper", size: "F4 (about 21 × 33 cm)", status: "available",
    selected: false,
    image: "d-2021-12-05-near.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "d-2021-12-02-forme-pigre", no: "PD-043", title: "Forme Pigre", date: "2021-12-02", year: "2021",
    category: "paper", medium: "Watercolour and markers on paper", size: "F4 (about 21 × 33 cm)", status: "available",
    selected: false,
    image: "d-2021-12-02-forme-pigre.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "d-2021-11-24-still-life", no: "PD-042", title: "Still life", date: "2021-11-24", year: "2021",
    category: "paper", medium: "Watercolour and markers on paper", size: "F4 (about 21 × 33 cm)", status: "available",
    selected: false,
    image: "d-2021-11-24-still-life.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "d-2021-11-22-tratti-veloci", no: "PD-041", title: "Tratti Veloci", date: "2021-11-22", year: "2021",
    category: "paper", medium: "Watercolour and markers on paper", size: "F4 (about 21 × 33 cm)", status: "available",
    selected: false,
    image: "d-2021-11-22-tratti-veloci.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "d-2021-11-20-colori-nel-buio", no: "PD-040", title: "Colori nel buio", date: "2021-11-20", year: "2021",
    category: "paper", medium: "Watercolour and markers on paper", size: "F4 (about 21 × 33 cm)", status: "available",
    selected: false,
    image: "d-2021-11-20-colori-nel-buio.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "d-2021-11-15-sensazioni", no: "PD-039", title: "Sensazioni", date: "2021-11-15", year: "2021",
    category: "paper", medium: "Watercolour and markers on paper", size: "F4 (about 21 × 33 cm)", status: "available",
    selected: false,
    image: "d-2021-11-15-sensazioni.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "d-2021-11-10-union", no: "PD-038", title: "Union", date: "2021-11-10", year: "2021",
    category: "paper", medium: "Watercolour and markers on paper", size: "F4 (about 21 × 33 cm)", status: "available",
    selected: false,
    image: "d-2021-11-10-union.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "d-2021-11-07-germoglio", no: "PD-037", title: "Germoglio", date: "2021-11-07", year: "2021",
    category: "paper", medium: "Watercolour and markers on paper", size: "F4 (about 21 × 33 cm)", status: "available",
    selected: false,
    image: "d-2021-11-07-germoglio.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "d-2021-11-04-stickman-serie-2", no: "PD-036", title: "Stickman Serie 2", date: "2021-11-04", year: "2021",
    category: "paper", medium: "Watercolour and markers on paper", size: "F4 (about 21 × 33 cm)", status: "available",
    selected: false,
    image: "d-2021-11-04-stickman-serie-2.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "d-2021-11-01-scream", no: "PD-035", title: "Scream", date: "2021-11-01", year: "2021",
    category: "paper", medium: "Watercolour and markers on paper", size: "F4 (about 21 × 33 cm)", status: "available",
    selected: false,
    image: "d-2021-11-01-scream.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "d-2021-10-28-pensieri", no: "PD-034", title: "Pensieri", date: "2021-10-28", year: "2021",
    category: "paper", medium: "Watercolour and markers on paper", size: "F4 (about 21 × 33 cm)", status: "available",
    selected: false,
    image: "d-2021-10-28-pensieri.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "d-2021-10-26-exp-1", no: "PD-033", title: "Exp 1", date: "2021-10-26", year: "2021",
    category: "paper", medium: "Watercolour and markers on paper", size: "F4 (about 21 × 33 cm)", status: "available",
    selected: false,
    image: "d-2021-10-26-exp-1.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "d-2021-10-22-sti3man", no: "PD-032", title: "Sti<3man", date: "2021-10-22", year: "2021",
    category: "paper", medium: "Watercolour and markers on paper", size: "F4 (about 21 × 33 cm)", status: "available",
    selected: false,
    image: "d-2021-10-22-sti3man.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "d-2021-10-18-untitled", no: "PD-031", title: "Untitled", date: "2021-10-18", year: "2021",
    category: "paper", medium: "Watercolour and markers on paper", size: "F4 (about 21 × 33 cm)", status: "available",
    selected: false,
    image: "d-2021-10-18-untitled.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "d-2021-10-16-sguardo", no: "PD-030", title: "Sguardo", date: "2021-10-16", year: "2021",
    category: "paper", medium: "Watercolour and markers on paper", size: "F4 (about 21 × 33 cm)", status: "available",
    selected: false,
    image: "d-2021-10-16-sguardo.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "d-2021-10-12-pain", no: "PD-029", title: "Pain", date: "2021-10-12", year: "2021",
    category: "paper", medium: "Watercolour and markers on paper", size: "F4 (about 21 × 33 cm)", status: "available",
    selected: false,
    image: "d-2021-10-12-pain.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "d-2021-10-08-elements", no: "PD-028", title: "Elements", date: "2021-10-08", year: "2021",
    category: "paper", medium: "Watercolour and markers on paper", size: "F4 (about 21 × 33 cm)", status: "available",
    selected: false,
    image: "d-2021-10-08-elements.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "d-2021-10-04-sides", no: "PD-027", title: "Sides", date: "2021-10-04", year: "2021",
    category: "paper", medium: "Watercolour and markers on paper", size: "F4 (about 21 × 33 cm)", status: "available",
    selected: false,
    image: "d-2021-10-04-sides.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "d-2021-09-30-carnival", no: "PD-026", title: "Carnival", date: "2021-09-30", year: "2021",
    category: "paper", medium: "Watercolour and markers on paper", size: "F4 (about 21 × 33 cm)", status: "available",
    selected: false,
    image: "d-2021-09-30-carnival.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "d-2021-09-25-games-party", no: "PD-025", title: "Games Party", date: "2021-09-25", year: "2021",
    category: "paper", medium: "Watercolour and markers on paper", size: "F4 (about 21 × 33 cm)", status: "available",
    selected: false,
    image: "d-2021-09-25-games-party.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "d-2021-09-23-lines", no: "PD-024", title: "Lines", date: "2021-09-23", year: "2021",
    category: "paper", medium: "Watercolour and markers on paper", size: "F4 (about 21 × 33 cm)", status: "available",
    selected: false,
    image: "d-2021-09-23-lines.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "d-2021-09-23-discomposed", no: "PD-023", title: "Discomposed", date: "2021-09-23", year: "2021",
    category: "paper", medium: "Watercolour and markers on paper", size: "F4 (about 21 × 33 cm)", status: "available",
    selected: false,
    image: "d-2021-09-23-discomposed.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "d-2021-09-21-stickman-serie", no: "PD-022", title: "Stickman Serie", date: "2021-09-21", year: "2021",
    category: "paper", medium: "Watercolour and markers on paper", size: "F4 (about 21 × 33 cm)", status: "available",
    selected: false,
    image: "d-2021-09-21-stickman-serie.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "d-2021-09-16-legame", no: "PD-021", title: "Legame", date: "2021-09-16", year: "2021",
    category: "paper", medium: "Watercolour and markers on paper", size: "F4 (about 21 × 33 cm)", status: "available",
    selected: false,
    image: "d-2021-09-16-legame.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "d-2021-09-14-ballet", no: "PD-020", title: "Ballet", date: "2021-09-14", year: "2021",
    category: "paper", medium: "Watercolour and markers on paper", size: "F4 (about 21 × 33 cm)", status: "available",
    selected: false,
    image: "d-2021-09-14-ballet.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "d-2021-09-11-vision", no: "PD-019", title: "Vision", date: "2021-09-11", year: "2021",
    category: "paper", medium: "Watercolour and markers on paper", size: "F4 (about 21 × 33 cm)", status: "available",
    selected: false,
    image: "d-2021-09-11-vision.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "d-2021-09-08-nimbleness", no: "PD-018", title: "Nimbleness", date: "2021-09-08", year: "2021",
    category: "paper", medium: "Watercolour and markers on paper", size: "F4 (about 21 × 33 cm)", status: "available",
    selected: false,
    image: "d-2021-09-08-nimbleness.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "d-2021-09-05-aeolic-vase", no: "PD-017", title: "Aeolic Vase", date: "2021-09-05", year: "2021",
    category: "paper", medium: "Watercolour and markers on paper", size: "F4 (about 21 × 33 cm)", status: "available",
    selected: false,
    image: "d-2021-09-05-aeolic-vase.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "d-2021-09-03-the-kiss", no: "PD-016", title: "The Kiss", date: "2021-09-03", year: "2021",
    category: "paper", medium: "Watercolour and markers on paper", size: "F4 (about 21 × 33 cm)", status: "available",
    selected: false,
    image: "d-2021-09-03-the-kiss.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "d-2021-09-01-more-emotions", no: "PD-015", title: "More Emotions", date: "2021-09-01", year: "2021",
    category: "paper", medium: "Watercolour and markers on paper", size: "F4 (about 21 × 33 cm)", status: "available",
    selected: false,
    image: "d-2021-09-01-more-emotions.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "d-2021-08-31-glances", no: "PD-014", title: "Glances", date: "2021-08-31", year: "2021",
    category: "paper", medium: "Watercolour and markers on paper", size: "F4 (about 21 × 33 cm)", status: "available",
    selected: false,
    image: "d-2021-08-31-glances.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "d-2021-08-04-listen-to-the-sounds", no: "PD-013", title: "Listen to the sounds", date: "2021-08-04", year: "2021",
    category: "paper", medium: "Watercolour and markers on paper", size: "F4 (about 21 × 33 cm)", status: "available",
    selected: false,
    image: "d-2021-08-04-listen-to-the-sounds.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "d-2021-07-30-thoughts", no: "PD-012", title: "Thoughts", date: "2021-07-30", year: "2021",
    category: "paper", medium: "Watercolour and markers on paper", size: "F4 (about 21 × 33 cm)", status: "available",
    selected: false,
    image: "d-2021-07-30-thoughts.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "d-2021-07-27-dance-of-lights", no: "PD-011", title: "Dance of lights", date: "2021-07-27", year: "2021",
    category: "paper", medium: "Watercolour and markers on paper", size: "F4 (about 21 × 33 cm)", status: "available",
    selected: false,
    image: "d-2021-07-27-dance-of-lights.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "d-2021-07-21-circular-slowness", no: "PD-010", title: "Circular Slowness", date: "2021-07-21", year: "2021",
    category: "paper", medium: "Watercolour and markers on paper", size: "F4 (about 21 × 33 cm)", status: "available",
    selected: false,
    image: "d-2021-07-21-circular-slowness.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "d-2021-07-19-curved-knight", no: "PD-009", title: "Curved Knight", date: "2021-07-19", year: "2021",
    category: "paper", medium: "Watercolour and markers on paper", size: "F4 (about 21 × 33 cm)", status: "available",
    selected: false,
    image: "d-2021-07-19-curved-knight.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "d-2021-07-14-twofold", no: "PD-008", title: "Twofold", date: "2021-07-14", year: "2021",
    category: "paper", medium: "Watercolour and markers on paper", size: "F4 (about 21 × 33 cm)", status: "available",
    selected: false,
    image: "d-2021-07-14-twofold.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "d-2021-07-13-stickman", no: "PD-007", title: "Stickman", date: "2021-07-13", year: "2021",
    category: "paper", medium: "Watercolour and markers on paper", size: "F4 (about 21 × 33 cm)", status: "available",
    selected: false,
    image: "d-2021-07-13-stickman.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "d-2021-07-11-sweet-heart", no: "PD-006", title: "Sweet Heart", date: "2021-07-11", year: "2021",
    category: "paper", medium: "Watercolour and markers on paper", size: "F4 (about 21 × 33 cm)", status: "available",
    selected: false,
    image: "d-2021-07-11-sweet-heart.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "d-2021-07-10-angry-mountain", no: "PD-005", title: "Angry Mountain", date: "2021-07-10", year: "2021",
    category: "paper", medium: "Watercolour and markers on paper", size: "F4 (about 21 × 33 cm)", status: "available",
    selected: false,
    image: "d-2021-07-10-angry-mountain.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "d-2021-07-08-color-palette", no: "PD-004", title: "Color Palette", date: "2021-07-08", year: "2021",
    category: "paper", medium: "Watercolour and markers on paper", size: "F4 (about 21 × 33 cm)", status: "available",
    selected: false,
    image: "d-2021-07-08-color-palette.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "d-2021-07-07-strange-reality", no: "PD-003", title: "Strange Reality", date: "2021-07-07", year: "2021",
    category: "paper", medium: "Watercolour and markers on paper", size: "F4 (about 21 × 33 cm)", status: "available",
    selected: false,
    image: "d-2021-07-07-strange-reality.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "d-2021-07-06-coral-tree", no: "PD-002", title: "Coral Tree", date: "2021-07-06", year: "2021",
    category: "paper", medium: "Watercolour and markers on paper", size: "F4 (about 21 × 33 cm)", status: "available",
    selected: false,
    image: "d-2021-07-06-coral-tree.jpg", more: [], text: "", exhibitions: []
  },
  {
    id: "d-2021-07-05-paper-wave", no: "PD-001", title: "Paper Wave", date: "2021-07-05", year: "2021",
    category: "paper", medium: "Watercolour and markers on paper", size: "F4 (about 21 × 33 cm)", status: "available",
    selected: false,
    image: "d-2021-07-05-paper-wave.jpg", more: [], text: "", exhibitions: []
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
