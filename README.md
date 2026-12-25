# CargoIranTruck website

Static website files for CargoIranTruck, published through GitHub Pages at `https://cargoirantruck.com/`.

## Deployment

The `main` branch root is the GitHub Pages publishing source. No build command is required. The repository's `CNAME` file configures `cargoirantruck.com` as the custom domain.

The site supports English at `/en/`, Simplified Chinese at `/zh.html`, and retained Persian pages and the original article archive. The quote form opens a prefilled email to `sales@cargoirantruck.com`; it does not automatically send or store inquiries.

The approved logo, wordmark, favicon, and other brand artwork are included unchanged.

## SEO boundary

All 33 topics in each language are indexable on CargoIranTruck. Each page has a local canonical, Persian, English, Simplified Chinese and x-default alternates, and page-specific JSON-LD. Only error pages, the Chinese redirect and Google verification are excluded from the sitemap.

Use Node 22+ and a full checkout (fetch-depth: 0). Commit HTML changes first: lastmod is the last Git committer date for each tracked HTML file, not the checkout time. Keep the article indexes, topic count and llms.txt in sync when adding topics. Then run:

```sh
node scripts/seo-boundary.mjs
node scripts/seo-boundary.mjs --check
```

Commit the generated sitemap.xml separately. The generator never writes HTML. Pull requests run the read-only check; preserve HTML commit dates when merging (squashing on another day changes lastmod).
