# Coffee Space

A concept landing page for a Lisbon-style city café, where a coffee bean turns into a cappuccino as you scroll.

**Live site:** https://codeproject25.github.io/coffee-space/

> This is a personal concept project. The café, address, prices and reviews are examples, not real.

## Stack

- Vite
- TypeScript (strict)
- HTML
- CSS custom properties
- ESLint and Prettier
- GitHub Pages, deployed with GitHub Actions

## How it works

The scroll position drives an animation drawn on a `<canvas>`: 244 WebP frames take the cup from bean to cappuccino. The frames are split into four clips, and each clip loads only when it is needed. Visitors who prefer reduced motion, or whose screen is narrower than 1024 px, see still photos instead.

## Run locally

You need Node.js 20.19+, 22.13+ or 24+.

```bash
git clone https://github.com/codeproject25/coffee-space.git
cd coffee-space
npm install
npm run dev
```

Then open http://localhost:5173/coffee-space/.

| Command           | What it does                                  |
| ----------------- | --------------------------------------------- |
| `npm run dev`     | Starts the development server                 |
| `npm run build`   | Checks types and builds the site into `dist/` |
| `npm run preview` | Serves the built site locally                 |
| `npm run lint`    | Checks the code with ESLint                   |
| `npm run format`  | Formats the files with Prettier               |

## Built with

Designed by [Yana Pastushok](https://yanapastushok.com) in Figma. Built with Claude as an AI assistant and mentor.

## Credits

**Photos** from [Unsplash](https://unsplash.com/?utm_source=coffee-space&utm_medium=referral):

- [Café interior with a long bar and white tables](https://unsplash.com/photos/6lpikFFzyd4?utm_source=coffee-space&utm_medium=referral) by [Aleksandra Dementeva](https://unsplash.com/@alexphotogram?utm_source=coffee-space&utm_medium=referral) (edited: furniture recoloured to bottle green)
- [Black coffee in a white cup with green leaves](https://unsplash.com/photos/yRH0JI2S2KA?utm_source=coffee-space&utm_medium=referral) by [Brigitte Tohm](https://unsplash.com/@brigittetohm?utm_source=coffee-space&utm_medium=referral)

**Coffee stage images** generated with Figma AI. The first two transitions generated with Figma Weave (Kling).

**Fonts:** Cormorant Garamond, Manrope and Courier Prime (SIL Open Font License).
