# Fonts

Katerina's font files belong here, named:

```
katerina-medium.woff2     # weight 500 — navigation, body emphasis
katerina-semibold.woff2   # weight 600 — headings, buttons
```

Then follow the four steps in the commented `@font-face` block at the top
of `app/globals.css` to switch them on.

Until those files are present the site falls back to Barlow Semi
Condensed, loaded through `next/font` in `app/layout.tsx`.
