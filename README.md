# Nodipaar

A demo clothing store for an invented Bangladeshi label. In Bangla, *paar* is the bank of a river and also the woven border of a sari, and the whole design grows from that border.

**Live:** https://shrohan2003.github.io/nodipaar/ (also at https://nodipaar.netlify.app)

![Home page](docs/home.jpg)

| Shop with filters | Product | Phone |
| --- | --- | --- |
| ![Shop](docs/shop.jpg) | ![Product](docs/product.jpg) | ![Phone](docs/phone.jpg) |

Nodipaar is a concept project, not a real shop. Checkout works from start to finish, but confirming shows a message instead of placing an order. Nothing typed into the form is sent or stored.

## What it does

- 35 products, 13 types and up to seven colours each, with stock per colour and size
- Search, filters and sorting that live in the address bar, so a filtered list can be shared
- "Start with a colour" on the home page: each band is as wide as the number of pieces in that colour
- Size guide in centimetres or inches that suggests a size from one measurement
- Wishlist and bag saved in the browser and kept in step across open tabs
- Lookbook with the pieces listed beside each photo
- Night mode by default, with a day mode one click away in the header. The choice is saved and applied before the page is drawn

## Main decisions

**Every page is real HTML.** After the build, `scripts/prerender.mjs` renders all 44 routes to files and React takes over in the browser. Pages show content before JavaScript runs, every URL survives a refresh, and an unknown URL returns a true 404. A small script was enough, so there is no framework on top of React.

**Rules live outside the components.** `src/lib/bag.ts` and `src/lib/filters.ts` are plain functions: data in, data out. The components only call them, which keeps the tests short.

**A filter must match one variant.** Choosing "red" and "L" finds products with a red L in stock, not products that have some red item and some L item.

**Saved data is not trusted.** Whatever is in localStorage is checked on load. Products that no longer exist or have sold out are dropped, and quantities are cut to the stock.

**The hero has no visible photo edge.** The page background continues the colour of the wall in the photo, so the picture blends into the layout at any width. At night one layer darkens the photo and the background together, which keeps the edge invisible.

## Structure

```
src/data        products, size guide
src/lib         bag, filters, form checks, saved state
src/components  shared parts
src/pages       one file per page
src/test        bag, filters, checkout and catalogue tests
scripts         prerendering
```

## Run it

Needs Node 22 or newer.

```bash
npm install
npm run dev        # development
npm test           # tests
npm run build      # production build in dist/
npm run preview    # view the build
```

## Credits

Every photo is listed with its source in [PHOTOS.md](PHOTOS.md). The typeface is [Anek Latin](https://github.com/EkType/Anek) by Ek Type (SIL Open Font License).

Designed and built by [Shanjidul Hasan Rohan](https://shanjidul-rohan.netlify.app/). Code under the MIT licence.
