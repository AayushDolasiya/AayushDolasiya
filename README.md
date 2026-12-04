# Aayush Dolasiya — Creative Developer Sketchbook

A tactile, sketchbook-inspired personal developer portfolio crafted with warm paper textures, hand-drawn SVG accents, continuous scroll-drawn ink lines, and editorial neo-brutalist cards.

## Preview

![Portfolio Preview](reference/screen.png)

## Tech Stack

- **HTML5** (`index.html`, `404.html`)
- **Tailwind CSS** (Play CDN) + custom CSS (`styles.css`)
- **Vanilla JavaScript** (`main.js`) — scroll-linked SVG path animation, `IntersectionObserver` navigation ovals, responsive custom pointer, mobile drawer
- **Typography:** Space Grotesk, Caveat, Kalam, Inter (via Google Fonts)

## Project Structure

- `index.html` — Main single-page portfolio (Home, About, Selected Work, Developer Toolbox, Connect)
- `styles.css` — Custom sketchbook utilities (paper grain, notebook margin line, dot grid, highlighter strokes, wavy borders, washi tape, hard ink shadows)
- `main.js` — Interactive behaviors (custom cursor, SVG scroll path, section observer, mobile menu, contact form handler)
- `404.html` — Custom sketchbook-themed 404 fallback page for GitHub Pages
- `favicon.svg` — Custom SVG monogram & crown favicon
- `.nojekyll` — Disables Jekyll processing on GitHub Pages
- `DESIGN.md` — Design system tokens and visual guidelines
- `reference/screen.png` — Visual layout reference

## Run Locally

```bash
python -m http.server 8000
```

Then open `http://localhost:8000` in your browser.

## Deploy on GitHub Pages

1. Push this repository to GitHub (e.g., `https://github.com/AayushDolasiya/sketch-portfolio`).
2. Open **Settings → Pages** in the repository.
3. Under **Build and deployment**, select **Deploy from a branch**.
4. Choose `main` and `/ (root)`, then click **Save**.
5. Once live, your site will be available at `https://aayushdolasiya.github.io/<repo-name>/`.

## Contact

- **Email:** aayushdolasiya226@gmail.com
- **GitHub:** [github.com/AayushDolasiya](https://github.com/AayushDolasiya)
- **LinkedIn:** [linkedin.com/in/aayush-dolasiya-498a2241a](https://www.linkedin.com/in/aayush-dolasiya-498a2241a/)
