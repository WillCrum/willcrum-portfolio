// One entry per case-study deck. Run `npm run deck -- <slug>` after exporting.
//   file      – PDF name inside the exports folder (see build-deck.mjs)
//   figmaId   – the deck's own Figma file id. Links back to it ("back to
//               index") become jumps to the summary slide instead.
//   redirects – optional, replace a link found in the PDF:
//               { "old URL": "new URL" }
export const decks = {
  nlq: {
    file: "Pienso NLQ Case Study.pdf",
    figmaId: "9VRj7YDHc35insiIpw6fw2",
    redirects: {
      "https://www.figma.com/slides/UkeVFrc1JYDnx6vOAQpAJj": "/slides/nlq-presentation",
      "https://www.figma.com/slides/rcIfCxQv3khykyivRHNydG": "/slides/nlq-data-context",
    },
  },
  metamorph: {
    file: "Pienso Metamorph Case Study.pdf",
    figmaId: "lTENMJVJm78AlJZdRlTwx6",
  },
  match: {
    file: "Pienso Match Case Study.pdf",
    figmaId: "UkPMbG7q7lNxEU3AJqiVRT",
  },
  "extraction-demo": {
    file: "Pienso Extraction Demo Case Study.pdf",
    figmaId: "8v5EUyaPZdJariwZpRokns",
    redirects: {
      "https://www.figma.com/slides/aYHTezXVEryl6viw3LTlcN": "/slides/extraction-mockups",
    },
  },
  reskin: {
    file: "Pienso Reskin Case Study.pdf",
    figmaId: "2gUHRCuqu0ttuDYnMumjtm",
  },
  // Supporting decks linked from slides; shown at /slides/<slug>.
  "nlq-presentation": {
    file: "Pienso NLQ – Presentation slides.pdf",
    figmaId: "UkeVFrc1JYDnx6vOAQpAJj",
  },
  "nlq-data-context": {
    file: "Pienso – Data Context & NLQ.pdf",
    figmaId: "rcIfCxQv3khykyivRHNydG",
  },
  "extraction-mockups": {
    file: "Pienso Extraction Demo – Mock-ups.pdf",
    figmaId: "aYHTezXVEryl6viw3LTlcN",
  },
};
