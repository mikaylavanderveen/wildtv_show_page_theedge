# Wild TV header — Figma / share export

Use these files to preview or bring the header into Figma for people who do not have your local project folder.

## Which file to use?

| File | Best for |
|------|----------|
| **`wildtv-header-standalone.html`** | Email, Google Drive, one file to open in any browser (~69 KB). CSS, JS, and images are embedded. |
| **`wildtv-header-preview.html`** | Stays in sync with `../styles.css` and `../main.js` (smaller; needs parent folder + `assets/`). |
| **`design-tokens.json`** | Colours, breakpoint, file list — **reference only**. Figma cannot build the layout from this JSON alone. |

## Open in a browser

1. Double-click **`wildtv-header-standalone.html`**, or  
2. Right-click → Open with Live Server (if the project is open in Cursor).

Resize the window to compare **mobile** (narrow) vs **desktop** (1024px+ wide).

## Import into Figma

Figma does not import raw HTML/JSON natively. Common options:

### Option A — html.to.design (plugin)

1. Install the **[html.to.design](https://www.html.to.design/)** Figma plugin.
2. Host the standalone file at a **public URL** (Netlify Drop, GitHub Pages, etc.), **or** use the plugin’s file import if available.
3. Paste the URL → import → edit layers in Figma.

### Option B — Screenshot / reference frame

1. Open `wildtv-header-standalone.html` in the browser at desktop and mobile widths.
2. Capture screenshots (menu open and closed on mobile).
3. Place images in Figma as reference frames for design review.

### Option C — Share the HTML file

Send **`wildtv-header-standalone.html`** — recipients open it in Chrome/Safari/Firefox to see a live, interactive header (menu, search, hover states).

## What’s included

- Global **wildtv.ca** header (not show-page content only)
- Demo hero background (Unsplash image via CSS — loads online)
- Placeholder **The EDGE** page content below the header

## Updating the export

After you change `index.html`, `styles.css`, or `main.js`, regenerate by asking your dev assistant to refresh the `figma-export/` folder, or copy the standalone file again from the latest sources.
