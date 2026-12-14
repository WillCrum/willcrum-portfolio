// One entry per case-study deck. Run `npm run deck -- <slug>` after exporting.
//   file      – PDF name inside the exports folder (see build-deck.mjs)
//   jumps     – make on-slide button text jump to another slide (Figma does
//               not export these as links)
//   redirects – replace a link found in the PDF: { "old URL": "new URL" }
export const decks = {
  nlq: {
    file: "Pienso NLQ Case Study.pdf",
    jumps: [
      { slide: 2, text: "Keep reading", to: 3 },
      { slide: 6, text: "See process", to: 7 },
      { slide: 15, text: "See undeveloped features", to: 16 },
    ],
    redirects: {},
  },
};
