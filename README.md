# ePortfolio — Mathieu Brunot

Personal ePortfolio of an engineering student in Digital Sciences at INP-ENSEEIHT (Toulouse), apprenticeship track.

Six tabs: **Welcome · Projects · Career · Mobility · Passions · Civic Engagement**, in English and French (EN/FR switch at the top right, or `?lang=fr`).

## Tech

A hand-coded static site: plain HTML, CSS and JavaScript, no framework, no build step, no trackers. Fonts are self-hosted.

```
index.html     all the content (one <section class="panel"> per tab)
css/           design (automatic light / dark theme) and fonts
js/main.js     tabs, language, theme, animations, filters, lightbox
assets/        images, fonts and PDF documents
```

Run it locally:

```bash
python3 -m http.server 8000
```

## Credits

Mobility photos from Wikimedia Commons: Ivar Leidus (CC BY-SA 3.0 EE), Wilfredor (CC0), Basile Morin (CC BY-SA 4.0). Credits are also shown on each card.
