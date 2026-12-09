# Zahid Farooq Khan — Personal Website

A responsive personal profile website built with plain HTML, CSS, and JavaScript. It is ready to publish with GitHub Pages and does not require a build step or framework.

## Files

- `index.html` — page structure and content
- `styles.css` — layout, responsive styling, light/dark themes, and animations
- `script.js` — interactions and editable profile data
- `assets/learning-tech.svg` — original abstract learning/technology illustration
- `assets/favicon.svg` — site icon

## Personalize the website

Open `script.js` and edit the `PROFILE` object near the top. You can add:

- `email`: your public contact email
- `socialLinks`: public LinkedIn, GitHub, or other profile links
- `skills`: objects with `name`, `detail`, and optional `icon`
- `projects`: objects with `title`, `description`, optional `url`, and optional `icon`

Example:

```js
skills: [
  { name: "Project Coordination", detail: "Planning and coordinating activities", icon: "✦" }
],
projects: [
  { title: "Sample Project", description: "A short explanation of the work.", url: "https://example.com", icon: "◇" }
],
```

Also edit the About and Experience text in `index.html` to add your actual designation, department, duties, dates, education, and other professional information. Only publish information you are comfortable sharing publicly.

## Preview locally

Open `index.html` in a browser. For a local web server, run this command from the project folder:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Publish with GitHub Pages

1. Create a public repository named `YOUR-USERNAME.github.io`.
2. Upload the contents of this folder to the repository root (not the outer folder itself).
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch `main` and folder `/ (root)`, then save.
6. Your site will be available at `https://YOUR-USERNAME.github.io` after GitHub Pages finishes publishing.

## Included interactions

- Responsive mobile navigation
- Dark/light theme toggle (remembers the selected theme)
- Scroll progress indicator
- Scroll reveal animations
- Active navigation highlighting
- Back-to-top control
- Native share sheet where supported, with clipboard fallback
- Reduced-motion and print styles

No external JavaScript libraries are required. Google Fonts are loaded over the internet; system font fallbacks are included.
