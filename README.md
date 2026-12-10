# PULLISART website

A free, static portfolio website for the artist Pullis. Every file sits in one single folder: no subfolders, so uploading to GitHub is simple.

## Preview it on your computer

Double-click `index.html`. It opens in your browser and works like the live site.

## What the files are

| File | What it is | Do you edit it? |
| --- | --- | --- |
| `works.js` | All artworks and editions, your email and links | Yes, often |
| `.jpg` / `.svg` image files | Photographs of works, prints and exhibitions | Yes, add photos |
| `index.html`, `about.html`, `contact.html`, `editions.html`, `exhibitions.html` | Page text | Sometimes |
| `works.html`, `work.html` | Catalogue pages, filled from `works.js` | Rarely |
| `style.css` | Colours, type and spacing (values at the top) | Rarely |
| `main.js` | Builds grids, artwork pages and zoom | No |
| `projects.html` | Ready for later; not in the menu yet | Later |
| `404.html` | "Page not found" page | No |
| `.woff2` files | Instrument Sans and DM Mono fonts (free, open licence) | No |

## Add a new artwork

1. Prepare the photo: JPEG, about 2000–2500 px on the long side, under 1 MB, name in lowercase with dashes, e.g. `blue-silence.jpg`.
2. On GitHub: Add file → Upload files, and upload the photo.
3. Open `works.js`, click the pencil icon, copy one artwork block from `{` to `}`, paste it, and change the details. The `image` line is just the file name: `image: "blue-silence.jpg"`.
4. Put a comma between blocks, then Commit changes.
5. Wait a minute and refresh the site.

## Change the homepage painting

In `works.js`, change `hero: "duality"` to the `id` of another work.
