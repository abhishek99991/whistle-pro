# Whistle Frontend Assessment

React/Vite implementation of the Whistle page section from the supplied Figma/screenshot reference.

## Setup

```bash
npm install
npm run dev
```

Then open the local URL printed by Vite.

## API Used

This project uses the Fake Store API endpoint:

```text
https://fakestoreapi.com/products?limit=8
```

The fetched data is mapped into the aligner offer card so the section has a real loading, success, and error lifecycle using `useEffect` and `useState`.

## Approach

I recreated the Whistle landing-page structure as a single responsive React page with small functional components for each visual section. The styling is written in plain CSS, matching the provided design direction with soft blue sections, purple CTAs, product cards, comparison rows, testimonials, and a sticky bottom action bar. The FAQ area provides the intentional interaction through an expand/collapse accordion, while cards and CTAs include hover states consistent with the design.
