# Halfsun website

The website for Halfsun, an app of small quests for iPhone. Coming soon to the App Store.

See it at https://halfsun.asteriskcollective.co.uk/

## Changing it

- `src/App.jsx` is the page: its words, quests and examples.
- `src/site.css` is the page's layout. `src/ds.css` and `src/ds.js` are copied from the Halfsun design system, so change them there and copy them again.
- `src/pages/` holds the words of the privacy policy, terms and support page. Kelsey approves these, so don’t reword them.
- `public/` holds the icons, fonts and share image.

Then run `npm install` once and `npm run build`. That writes the finished site into `docs/`, which GitHub Pages publishes from the `main` branch. Commit `docs/` with the change, and never edit it by hand.

The site sets no cookies, has no analytics and loads nothing from other companies. Keep it that way, or say so in a privacy policy first.
