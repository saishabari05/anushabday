# Birthday Surprise — Static HTML/CSS

This is a lightweight, beautiful, and emotional birthday surprise site built with plain HTML, CSS, and small vanilla JavaScript — no frameworks.

Quick notes:
- Edit images and text inside `d:/anusha/index.html` to personalize photos and messages.
- To add background music, set the `src` on the `<audio id="bg-music">` element in `index.html` to a valid audio file URL or local path.

Local preview (recommended):
```bash
# From this folder run a simple static server. Example with Python 3:
python -m http.server 8000
# Then open http://localhost:8000 in a browser
```

Deployment:
- Drop these files into any static host: GitHub Pages, Netlify, Vercel (static), or your own web server.

Customization tips:
- Replace gallery images in the `.polaroid img` tags.
- Edit the message text in the `#message` section.
- Reduce animations on older devices by adjusting CSS animations in `styles.css`.

Enjoy — and happy birthday to your sister-in-law! 💖
