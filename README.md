# Dipesh Poudel: portfolio site

Live at https://elexwizz447.github.io/dipesh_officialwebsite/ (GitHub Pages, served from `main`).

## Layout

- `index.html` holds the whole page: markup, the main styles and the script.
- `assets/css/site.css` holds the photo-layout fixes and the styles for the research blocks.
- `assets/css/tailwind.css` is the prebuilt Tailwind CSS. It replaces the Tailwind CDN script, which used to compile CSS in every visitor's browser.
- `assets/fonts/` has Orbitron and Rajdhani, self-hosted under the SIL Open Font License.
- `assets/Dipesh_Poudel_CV.pdf` is the CV behind the "CV" and "Download CV" buttons. In the public copy, referee emails read "Contact details on request".
- `assets/papers/` holds the papers behind the "Read article" buttons.
- `graphics/` keeps the original photos. `graphics/web/` holds the compressed WebP copies that the page actually loads.

## Adding a photo

1. Put the original in `graphics/`.
2. Make a WebP copy about 800 px wide as `graphics/web/<name>-800.webp`, and a 1600 px one as `graphics/web/<name>-1600.webp` for the zoomed view. Squoosh (https://squoosh.app) does this in the browser at quality 80.
3. Use it like this:

```html
<img loading="lazy" decoding="async"
     src="./graphics/web/name-800.webp"
     srcset="./graphics/web/name-800.webp 800w, ./graphics/web/name-1600.webp 1600w"
     sizes="(max-width: 640px) 92vw, 420px" width="800" height="600"
     alt="What the photo shows"
     onclick="openModal('./graphics/web/name-1600.webp', 'Caption')">
```

Set `width` and `height` to the real size of the 800 px file, so the page does not jump while it loads.

## Adding a slide to "Our researches" or "Outreach activities"

These two boxes in the battery research block are auto-sliding carousels (`id="research-carousel"` and `id="outreach-carousel"`). Each slide is one `<figure>`. Copy an existing one inside the carousel and change the picture and caption:

```html
<figure class="carousel-item">
  <img loading="lazy" decoding="async" src="./graphics/web/name-800.webp"
       srcset="./graphics/web/name-800.webp 800w, ./graphics/web/name-1600.webp 1600w"
       sizes="(max-width: 768px) 92vw, 50vw" width="800" height="600"
       alt="What the photo shows" onclick="openModal('./graphics/web/name-1600.webp', 'Caption')">
  <figcaption class="slide-cap">Caption shown under the picture.</figcaption>
</figure>
```

Use `class="carousel-item chart"` for a plot or a scanned page, which gives it a white background. The slides change every few seconds while the box is on screen, and stop once a visitor uses the arrows.

## Using a new Tailwind class

The Tailwind CSS is prebuilt from the classes found in `index.html`. If you add a Tailwind class that the page has not used before, rebuild it once:

```bash
npm install
npm run build:css
```

Then commit `assets/css/tailwind.css`. Classes that are already on the page work without a rebuild.
