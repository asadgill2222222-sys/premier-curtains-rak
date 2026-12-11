# Premier Curtains

A static website for the curtain and blinds shop in Ras Al Khaimah.

## Pages

- Home — `index.html`
- About — `about.html`
- Contact — `contact.html`
- Fabrics — `fabrics.html`
- FAQ & booking — `faq.html`
- Style inspiration — `gallery.html`
- How we work — `how-we-work.html`
- Services — `services.html`
- Blinds — `services/blinds.html`
- Curtains — `services/curtains.html`
- Furniture & interiors — `services/furniture-interiors.html`

The custom error page is `404.html`. Search engines can discover the eleven public pages through `robots.txt` and `sitemap.xml`.

## Deploy on Vercel

Import the repository, select the **Other** framework preset and use the repository root. Leave the install and build commands empty. The output directory is `.`. Deploy the static files directly.

The initial site origin is `https://premier-curtains-rak-eqa8.vercel.app`. When the permanent domain is connected, run the following command from the repository, commit the updated HTML, sitemap and robots file, and redeploy.

```sh
node scripts/set-site-url.mjs https://real-domain
```

## Images

Serve responsive WebP photographs with explicit width and height on every image. Preload the matching hero candidate for each viewport. Lazy-load photographs below the hero. The shared social preview is a 1200 × 630 JPEG. Use a new filename when replacing an asset served with immutable caching.

## Owner checks

The owner still needs to confirm the WhatsApp number **052 384 8707**. The site omits a numeric rating because it could not be verified live. Gallery photographs are labelled **Style inspiration** and do not represent the client’s work.
