# Portfolio

Personal portfolio: a single static page (plain HTML, CSS and JavaScript, no build step, no external requests).

- **Edit content:** `assets/js/data.js` (experience, projects, stack, chat notes)
- **Email and résumé:** `assets/js/config.js`. Leave a value empty and its button stays hidden.
- **Run locally:** `python3 -m http.server 8000`, then open http://localhost:8000
- **Host:** GitHub Pages (this repo is named `<username>.github.io`), or any static host.

The "Lab" demos and the "Ask me" chat run entirely in the browser: a keyword/TF-IDF search over my own notes, no AI model and no network calls.
