# cutbg

Free image and PDF tools that run entirely in your browser — https://www.cutbg.org

Files are processed on your own device and never uploaded: background removal (an AI model downloaded once and run locally), compress to an exact file size, HEIC → JPG, convert, resize, crop, remove metadata, QR codes, and PDF merge / split / compress / sign. No account, no watermark, no limits. 17 languages.

**Stack:** Nuxt 3 (static, prerendered) · Tailwind · `@nuxtjs/i18n` · `@nuxtjs/sitemap` · PWA · `@imgly/background-removal` · `pdf-lib` + `pdfjs-dist` · `libheif-js`.

## Develop

```bash
npm install
npm run dev        # http://localhost:3000
npm run generate   # static build → .output/public
npm test           # unit tests (vitest)
npm run test:e2e   # e2e against the prerendered build (playwright)
```

The background-removal model is downloaded at build time by `scripts/fetch-bg-model.mjs` into `public/bg-model` (not committed).

## Privacy

Your files stay in the browser. The site sends anonymous usage events (tool name, file type and size — never file contents) to a self-hosted Umami instance, without cookies.

## License

cutbg is released under the GNU Affero General Public License v3.0 — see [LICENSE](LICENSE).

It uses third-party libraries under their own licences, including `@imgly/background-removal` (AGPL-3.0) and `libheif-js` (LGPL-3.0).
