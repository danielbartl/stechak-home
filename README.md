# stechak.dev

The website of stechak, a self-hosted file repository. The source code of stechak is not in this repository.

These are plain files without a build step. GitHub Pages serves the `main` branch as it is, so a push is a release.

| Path | Content |
| --- | --- |
| `index.html` | The start page |
| `story/` | How an application ends up with a file service of its own, one request at a time. Runs in the browser only |
| `impressum/`, `datenschutz/` | The legal pages, in German |
| `style.css`, `tabs.js` | The design, and the tabs of the start page |
| `images/`, `fonts/` | Everything the pages load. Nothing comes from other sites, and the privacy policy says so |

To look at the site locally:

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

## License

Copyright 2026 Daniel Bartl, all rights reserved. The fonts are under the SIL Open Font License, see `fonts/LICENSE-*.txt`.
