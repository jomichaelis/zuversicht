# zuversicht

Standalone, static Vue app for the Zuversicht photo gallery (formerly zuversicht.jomichaelis.de on Firebase).
No backend and no Firebase: posts live in `src/data/posts.json`, images in `public/img/`.
The project is finished, `dist/` contains the final build. It is published to GitHub Pages at
[zuversicht.jomichaelis.de](https://zuversicht.jomichaelis.de) by `.github/workflows/pages.yml` on every push to `main`.
`dist/404.html` is a copy of `index.html`, so deep links like `/about` work with the history-mode router.

```
npm install
npm run serve   # development
npm run build   # rebuild dist/
```
