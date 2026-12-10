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
  shop: "https://pullisart.bigcartel.com", // optional: link shown on Editions. Use "" to hide it.
  hero: "duality"                        // id of the painting shown first on the homepage
};

/* ---------------------------------------------------------------------
   ARTWORKS
   category: "painting", "paper" or "digital"
   status:   "available" | "reserved" | "collection" | "nfs"
             (collection = "Private collection", nfs = "Not for sale")
   selected: true  → also shown in "Selected works" on the homepage
             (choose 3, 6 or 9 works so the rows of three stay complete)
   image:    the main photograph (put the file in images/works/)
   more:     extra photographs: detail, installation, scale
   ------------------------------------------------------------------- */

window.WORKS = [
  {
    id: "duality",                       // used in the web address: work.html?id=duality
    no: "PA-001",                        // catalogue number
    title: "Duality",
    year: "",                            // e.g. "2024"
    category: "painting",            // painting | paper | digital
    medium: "Acrylic on canvas",
    size: "50 × 70 cm",
    status: "available",
    selected: true,
    image: "images/works/duality.svg",
    more: ["images/works/duality-detail.svg"],
    text: "",                            // optional: 2–4 sentences about the work
    exhibitions: ["taipei-2025"]
  },
  {
    id: "panorama",
    no: "PA-002",
    title: "Panorama",
    year: "",
    category: "painting",
    medium: "",
    size: "",
    status: "collection",
    selected: true,
    image: "images/works/panorama.svg",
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
    medium: "",
    size: "",
    status: "collection",
    selected: true,
    image: "images/works/inside-the-point.svg",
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
    medium: "",
    size: "",
    status: "collection",
    selected: false,
    image: "images/works/untitled-pullis.svg",
    more: [],
    text: "",
    exhibitions: []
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

window.EDITIONS = [
  { id: "sweet-dance", no: "PE-001", title: "Sweet Dance", year: "", edition: "", available: "", price: "", image: "images/editions/sweet-dance.svg" },
  { id: "untitled-45", no: "PE-002", title: "Untitled 45", year: "", edition: "", available: "", price: "", image: "images/editions/untitled-45.svg" },
  { id: "geometry-1", no: "PE-003", title: "Geometry 1", year: "", edition: "", available: "", price: "", image: "images/editions/geometry-1.svg" },
  { id: "soffice", no: "PE-004", title: "Soffice", year: "", edition: "", available: "", price: "", image: "images/editions/soffice.svg" },
  { id: "generazione-di-colori", no: "PE-005", title: "Generazione di Colori", year: "", edition: "", available: "", price: "", image: "images/editions/generazione-di-colori.svg" }
];
