# zuversicht

Standalone, static Vue app for the Zuversicht photo gallery (formerly zuversicht.jomichaelis.de on Firebase).
No backend and no Firebase: posts live in `src/data/posts.json`, images in `public/img/`.
The project is finished, `dist/` contains the final build and can be served by any static host
(use a rewrite of all paths to `/index.html`, the router uses history mode).

```
npm install
npm run serve   # development
npm run build   # rebuild dist/
```
