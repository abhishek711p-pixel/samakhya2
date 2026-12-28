# Samkhya Technologies

React and TypeScript migration of the public SamkhyaTec website.

## Run locally
```sh
npm install
npm run dev
```

## Production
```sh
npm run build
npm run preview
```

The public pages are stored in `src/pages.json`. React renders their markup in
`src/main.tsx`. The original styles and interaction scripts are retained in
`public/legacy` for visual and behavior compatibility. The build creates HTML
entry points for the captured page paths.

## Integration notes
Google Forms, Maps, LinkedIn embeds, and external links remain connected to their
original providers. Their availability depends on those providers. The original
LinkedIn posts endpoint returned a file-not-found page during collection, so
the original script's embedded post list is used as a fallback. No private
backend or credentials were available. The original favicon URL returned 404;
the available logo icon is used instead.

`tools/mirror-report.json` records the initial crawl errors. The space-encoded
image URLs were recovered afterward. `tools/mirror.py` is a migration utility,
not required to run the app.
