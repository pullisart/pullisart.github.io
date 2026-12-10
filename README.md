# PULLISART website

A free, static portfolio website for the artist Pullis. Plain HTML, CSS and JavaScript: no build tools, no database, no monthly fee.

## Preview it on your computer

Double-click `index.html`. It opens in your browser and works like the live site.

## What each file does

| File or folder | What it is | Do you edit it? |
| --- | --- | --- |
| `data/works.js` | All artworks and editions, your email and links | Yes, often |
| `images/works/` | Photographs of paintings and drawings | Yes, add photos here |
| `images/editions/` | Photographs of prints | Yes |
| `images/exhibitions/` | Installation photos | Yes |
| `index.html`, `about.html`, `contact.html`, `editions.html`, `exhibitions.html` | Page text | Sometimes |
| `works.html`, `work.html` | The catalogue pages, filled from `data/works.js` | Rarely |
| `css/style.css` | Colours, type and spacing (values at the top) | Rarely |
| `js/main.js` | Builds grids, artwork pages and zoom | No |
| `projects.html` | Ready for later; not in the menu yet | Later |
| `404.html` | "Page not found" page | No |
| `fonts/` | Instrument Sans and DM Mono (free, open licence) | No |

## Add a new artwork (about 5 minutes)

1. Prepare the photo: JPEG, about 2000–2500 px on the long side, under 1 MB, file name in lowercase with dashes, e.g. `blue-silence.jpg`.
2. Upload it to `images/works/`.
3. Open `data/works.js`, copy one artwork block from `{` to `}`, paste it, and change the details: `id`, `no`, `title`, `year`, `medium`, `size`, `status`, `image`.
4. Make sure there is a comma between blocks. Save (on GitHub: "Commit changes").
5. Wait a minute and refresh the site.

## Change the homepage painting

In `data/works.js`, change `hero: "duality"` to the `id` of another work.

## Change your email address

In `data/works.js`, change `email:`. It updates every page.

## Things to fill in

- Year, medium and size for each work (`data/works.js`)
- Edition details: size of edition, paper, technique (`data/works.js`, `editions.html`)
- Where you were born and where you live and work, if you want it shown (`about.html`)
- The Taipei opening date is set to 8 November 2025; change it in `index.html` and `exhibitions.html` if it was 24 November
- Replace every placeholder image with a real photograph, keeping the same file name, or update the name in `data/works.js`
- `images/og-image.jpg`: the picture shown when someone shares your link (1200 × 630 px)

## Publishing

See the guide "PullisArt free website: build and publish guide". In short: upload this folder to a public GitHub repository, turn on GitHub Pages (Settings → Pages), then connect www.pullisart.com.
