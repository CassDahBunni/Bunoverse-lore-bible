# the globdish lore bible

standalone web app for the globdish lore bible, with the gdv bible as its own section.

- lore bible: chapters 1–8 (plus mini books), word for word from the canvas export
- the gdv bible: genesis 1 through ecclesiastes 1 (660 / 1,189 chapters), loaded by book from `public/gdv-bible/`
- the outer scrolls: a separate section at `#/outer-scrolls`, loaded from `public/outer-scrolls/`, never counted in the canon total
- images live in `public/images/` so new art is just a file drop
- to add later canon books, drop `public/gdv-bible/<book-slug>.json` and add that book to `public/gdv-bible/index.json`

```bash
npm install
npm run dev
npm run verify
npm run build
```

hash routes:

- `#/lore` and `#/lore/<chapter-id>`
- `#/gdv`, `#/gdv/<book-slug>`, `#/gdv/<book-slug>/<chapter>`
- `#/outer-scrolls`, `#/outer-scrolls/<book-slug>`, `#/outer-scrolls/<book-slug>/<chapter>`
