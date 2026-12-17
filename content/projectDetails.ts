import type { ArchiveDetail } from "@/content/types";

// Long-form content for each of the 5 Work-page projects' own
// /projects/[slug] page — ported from the Figma "Page designs" file, mirrors
// content/archiveDetails.ts. A project with no entry here still gets its
// page (intro shell only, per app/projects/[slug]/page.tsx).
export const projectDetails: Record<string, ArchiveDetail> = {
  nlq: {
    slug: "nlq",
    recognition: [],
    blocks: [
      {
        type: "infoGrid",
        items: [
          {
            label: "Team",
            fields: [
              { label: "Design", value: "Will Crum" },
              {
                label: "Development",
                value: "Brian Cort, Mathew Maradin, Felipe Balduino Cassar",
              },
            ],
          },
          {
            label: "Background",
            paragraph:
              "Post-ChatGPT, UX expectations were evolving quickly. And Pienso\u2019s Explore MVP already had the vector architecture to run \u201c[RAG](https://en.wikipedia.org/wiki/Retrieval-augmented_generation)\u201d-powered LLM responses.",
          },
          {
            label: "Objective",
            paragraph:
              "Let users ask natural language questions about their data and **deliver accurate, document-anchored responses**.",
          },
          {
            label: "Process",
            paragraph:
              "Kicked off Jan 2024, MVP established by May 2024. First I confirmed the MVP question set and established Pienso\u2019s relevant design principles. Then it was: wireframe, iterate, build, test, and iterate some more.",
          },
          {
            label: "Challenges",
            list: [
              "**No false answers!** \u2013 Leadership was determined to limit hallucinations, to limit liability and build user trust.",
              "**Finite context window** \u2013 Besides the query, the LLM receives part/all of the relevant docs. How to constrain?",
              "**AI as a tool** \u2013 NLQ should empower human expertise, not replace it.",
            ],
          },
          {
            label: "Background",
            list: [
              "**Query templates** \u2013 Mad lib-style fill-in-the-blanks to constrain MVP users",
              "**One-shot responses** \u2013 No chatting back and forth, just a single Q&A",
              "**Cited sources, centralized docs** \u2013 NLQ\u2019s answers quote, cite, and highlight the source docs, which remain central in Explore\u2019s layout.",
            ],
          },
        ],
      },
    ],
  },
  metamorph: {
    slug: "metamorph",
    recognition: [],
    blocks: [
      {
        type: "infoGrid",
        items: [
          {
            label: "Team",
            fields: [
              { label: "Design", value: "Will Crum" },
              {
                label: "Development",
                value: "Jack Murphy, Brian Cort, Felipe Balduino Cassar",
              },
            ],
          },
          {
            label: "Background",
            paragraph:
              "We wanted to enable our users to turn labeled training data into accurate deep learning models for text classification.",
          },
          {
            label: "Objective",
            paragraph:
              "Provide a **descriptive, delightful** training UI that lets users **observe model quality in real time** — and spot issues early.",
          },
          {
            label: "Process",
            paragraph:
              "0-1 stand-up of a new feature MVP. I sketched, wireframed, mocked up, and refined in build with the dev team. Briefed in Oct 2021, MVP built by EOY, with further refinement in 2022.",
          },
          {
            label: "Challenges",
            list: [
              "**Hands-off UX** – Deep learning training is an automated, wait-and-see process.",
              "**Many metrics** – Performance stats are available, but technical. Which would actually inform users?",
              "**Delight them** – Could this slow, dry process be visually appealing?",
            ],
          },
          {
            label: "Background",
            list: [
              "**Capability, delivered** – Users could now convert their labeled data into more accurate deep learning models",
              "**Actionable info** – Our real-time metrics let users immediately spot if model was failing, and why.",
              "**Data viz delight** – Users enjoyed watching the charts warp and wiggle",
            ],
          },
        ],
      },
      {
        type: "image",
        src: "/images/projects/metamorph/workspace-1.jpg",
        width: 4032,
        height: 2268,
        alt: "Notebook sketches of the Metamorph training interface",
      },
      {
        type: "image",
        src: "/images/projects/metamorph/workspace-2.jpg",
        width: 2268,
        height: 4032,
        alt: "Desk with notebook sketches, pens, and a coffee mug",
      },
    ],
  },
  match: {
    slug: "match",
    recognition: [],
    blocks: [
      {
        type: "infoGrid",
        items: [
          {
            label: "Team",
            fields: [
              { label: "Design", value: "Will Crum" },
              {
                label: "Development",
                value: "Brian Cort, Felipe Balduino Cassar",
              },
            ],
          },
          {
            label: "Background",
            paragraph:
              "We were testing out a new architecture for training-free, “zero-shot” text classification — and it needed a UI.",
          },
          {
            label: "Objective",
            paragraph:
              "Develop the MVP for Explore, a **document discovery tool** built on a vector embedding-based architecture of **semantic similarity**.",
          },
          {
            label: "Process",
            paragraph:
              "This was a 0-1 flagship feature MVP stand-up. Briefed in May 2022, MVP in dev by EOY, with continued refinements into 2024, juggled with other priorities.",
          },
          {
            label: "Challenges",
            list: [
              "**Open-ended brief** – We were testing tech, not solving a user problem",
              "**Hidden complexity** – Everyone knows text search, but no one knows vector distance. Should they?",
              "**DistractGPT** – When ChatGPT came out, leadership's vision for *Explore*'s UX was shaken.",
            ],
          },
          {
            label: "Background",
            list: [
              "**Advanced but accessible** – It let users compose complex queries, but kept results digestible.",
              "**A testable MVP** – The search UX was crucial to understanding and debugging LLM vector embedding.",
              "**User adoption** – Existing customers used it to quickly query last week's customer calls for new issues",
            ],
          },
        ],
      },
    ],
  },
  "extraction-demo": {
    slug: "extraction-demo",
    recognition: [],
    blocks: [
      {
        type: "infoGrid",
        items: [
          {
            label: "Team",
            fields: [
              {
                label: "Design",
                value: "Will Crum (UX lead), Ennio Dybelli (UI lead), Sonia Wu (UX)",
              },
              { label: "Development", value: "Felipe Balduino Cassar" },
            ],
          },
          {
            label: "Background",
            paragraph:
              "We had the tech to compete in the big-money ‘intelligent document processing’ ([IDP](https://en.wikipedia.org/wiki/Document_processing#Automatic_document_processing)) market — if we moved quickly.",
          },
          {
            label: "Objective",
            paragraph:
              "Create a demo site that resellers can use to showcase Pienso's new invoice extraction capabilities.",
          },
          {
            label: "Process",
            list: [
              "**5-day sprint** – We went from brief to dev handoff in 1 week, and a working demo site in <6 weeks.",
              "**Phased MVPs** – We structured our hand-off designs so they could be built in stages.",
              "**Stakeholder reviews** – We consulted our reseller users before and after the sprint.",
            ],
          },
          {
            label: "Challenges",
            list: [
              "**Time crunch** – Leadership asked what we could design in one week.",
              "**Low bar for MVP** – Expectations were low, but design knew that a better UX would make for a stickier demo.",
              "**Partner buy-in** – Before we could impress customers, we needed to impress the resellers.",
            ],
          },
          {
            label: "Background",
            list: [
              "**Rapid delivery** – We went from brief to dev handoff in 1 week, with a working demo site 5 weeks later.",
              "**Nice-to-haves included** – The phased MVP approach got design's desired features into final scope.",
              "**Sales, enabled** – Pienso could now take center-stage in our resellers' IDP-related sales presentations.",
            ],
          },
        ],
      },
      {
        type: "image",
        src: "/images/projects/extraction-demo/extra-1.png",
        width: 3456,
        height: 1800,
        alt: "Invoice extraction demo tool interface",
      },
      {
        type: "image",
        src: "/images/projects/extraction-demo/extra-2.png",
        width: 3164,
        height: 1950,
        alt: "Invoice extraction demo tool showing a batch of scanned documents",
      },
    ],
  },
  reskin: {
    slug: "reskin",
    recognition: [],
    blocks: [
      {
        type: "infoGrid",
        items: [
          {
            label: "Team",
            fields: [
              {
                label: "Design",
                value: "Will Crum (UX lead), Ennio Dybelli (UI lead), Sonia Wu (UX)",
              },
              { label: "Development", value: "Brian Cort" },
            ],
          },
          {
            label: "Background",
            paragraph:
              "We'd never had a formal design system. UX baggage had piled up, the app looked dated, and UI dev work was slow.",
          },
          {
            label: "Objective",
            paragraph:
              "Develop a **custom design system** to standardize our UX, refresh our UI, and future-proof our brief-to-build process",
          },
          {
            label: "Process",
            list: [
              "**UX audit** – We reviewed every page and listed every pain point.",
              "**Scope triage** – We sorted our recommendations into four tiers of complexity. Tier 4 was off limits.",
              "**Divide & design** – Ennio built the component library, and Sonia and I tested it while redesigning pages. Constant reviews kept us in sync.",
            ],
          },
          {
            label: "Challenges",
            list: [
              "**Platform sprawl** – We had 20+ pages and 7 principal features to redesign, with more on the way.",
              "**UX baggage** – Interaction and hierarchy inconsistencies had cropped up over the years.",
              "**Open-ended scope** – Anything short of back-end refactoring was on the table. Where do we draw the line?",
            ],
          },
          {
            label: "Background",
            list: [
              "**Total app redesign** – Comprehensive mock-ups of the entire platform, UX-refined and UI-refreshed",
              "**From brief to dev, standardized** – We'd built our own UI library, with guidelines. And a component library in *Storybook* for faster dev work.",
            ],
          },
        ],
      },
      {
        type: "image",
        src: "/images/projects/reskin/extra-1.png",
        width: 2880,
        height: 1976,
        alt: "Pienso reskin: redesigned document explore page",
      },
      {
        type: "image",
        src: "/images/projects/reskin/extra-2.png",
        width: 2880,
        height: 1776,
        alt: "Pienso reskin: redesigned model overview page",
      },
      {
        type: "image",
        src: "/images/projects/reskin/extra-3.png",
        width: 2880,
        height: 1776,
        alt: "Pienso reskin: redesigned model deployment page",
      },
    ],
  },
  "mta-dashboard": {
    slug: "mta-dashboard",
    recognition: [],
    blocks: [
      {
        type: "imagePair",
        images: [
          {
            src: "/images/projects/mta-dashboard/grid-1.png",
            width: 2048,
            height: 1262,
            alt: "My Transit Dashboard code editor view",
          },
          {
            src: "/images/projects/mta-dashboard/grid-2.png",
            width: 3164,
            height: 1950,
            alt: "My Transit Dashboard station schedule list",
          },
        ],
      },
      {
        type: "imagePair",
        images: [
          {
            src: "/images/projects/mta-dashboard/grid-3.png",
            width: 3164,
            height: 1944,
            alt: "My Transit Dashboard map view of nearby stations",
          },
          {
            src: "/images/projects/mta-dashboard/grid-4.png",
            width: 3104,
            height: 2024,
            alt: "My Transit Dashboard account settings panel",
          },
        ],
      },
    ],
  },
  "wifc-kits": {
    slug: "wifc-kits",
    recognition: [],
    blocks: [
      {
        type: "infoGrid",
        items: [
          {
            label: "Team",
            fields: [
              {
                label: "Design",
                value: "Will Crum"
              }
            ]
          },
          {
            label: "Background",
            paragraph: "WIFC is a Brooklyn-based amateur adult soccer club that I joined in 2014. When membership grew, we needed new kits."
          },
          {
            label: "Objective",
            paragraph: "Produce **distinct home and away jerseys** within WIFC’s **established brand identity** for the club’s 5 teams."
          },
          {
            label: "Process",
            paragraph: "The away kits (white) were developed in 2023, the home kits (green) in 2025. Different vendors were used for each."
          },
          {
            label: "Outcomes",
            paragraph: "All kits were delivered as designed to all 5 teams and 140+ players... eventually."
          }
        ]
      },
      {
        type: "heading",
        level: 2,
        text: "Sketching"
      },
      {
        type: "paragraph",
        text: "Graphic design projects always start in the sketchbook."
      },
      {
        type: "image",
        src: "/images/projects/wifc/sketch-desk.webp",
        width: 2400,
        height: 1350,
        alt: "Sketchbook of green jersey concepts on a desk with coloured pencils"
      },
      {
        type: "imageGrid",
        columns: 4,
        images: [
          {
            src: "/images/projects/wifc/sketch-1.webp",
            width: 1600,
            height: 1600,
            alt: "Jersey sketch: pinstripe"
          },
          {
            src: "/images/projects/wifc/sketch-2.webp",
            width: 1599,
            height: 1600,
            alt: "Jersey sketch: chest band"
          },
          {
            src: "/images/projects/wifc/sketch-3.webp",
            width: 1599,
            height: 1600,
            alt: "Jersey sketch: wave pattern"
          },
          {
            src: "/images/projects/wifc/sketch-4.webp",
            width: 1599,
            height: 1600,
            alt: "Jersey sketch: collared, solid green"
          },
          {
            src: "/images/projects/wifc/sketch-5.webp",
            width: 1600,
            height: 1600,
            alt: "Jersey sketch: gold diagonal stripe"
          },
          {
            src: "/images/projects/wifc/sketch-6.webp",
            width: 1600,
            height: 1599,
            alt: "Jersey sketch: centre panel"
          },
          {
            src: "/images/projects/wifc/sketch-7.webp",
            width: 1600,
            height: 1599,
            alt: "Jersey sketch: gold with centre stripe"
          },
          {
            src: "/images/projects/wifc/sketch-8.webp",
            width: 1600,
            height: 1600,
            alt: "Jersey sketch: green pinstripe with collar"
          },
          {
            src: "/images/projects/wifc/sketch-9.webp",
            width: 1599,
            height: 1600,
            alt: "Jersey sketch: gold pinstripe"
          },
          {
            src: "/images/projects/wifc/sketch-10.webp",
            width: 1600,
            height: 1600,
            alt: "Jersey sketch: diagonal check"
          },
          {
            src: "/images/projects/wifc/sketch-11.webp",
            width: 1600,
            height: 1009,
            alt: "Jersey sketch: collar detail"
          },
          {
            src: "/images/projects/wifc/sketch-12.webp",
            width: 1600,
            height: 925,
            alt: "Jersey sketch: collar and sleeve studies"
          }
        ]
      },
      {
        type: "heading",
        level: 2,
        text: "Inspiration"
      },
      {
        type: "paragraph",
        text: "In search of a timeless look, I flipped through my mood board of classic kits."
      },
      {
        type: "imageGrid",
        columns: 4,
        images: [
          {
            src: "/images/projects/wifc/mood-1.webp",
            width: 1291,
            height: 1600,
            alt: "Model in a blue long-sleeve Versailles jersey"
          },
          {
            src: "/images/projects/wifc/mood-2.webp",
            width: 1455,
            height: 1600,
            alt: "Blue and black striped Inter jersey on a hanger"
          },
          {
            src: "/images/projects/wifc/mood-3.webp",
            width: 1281,
            height: 1600,
            alt: "Models in Kappa Genoa jerseys"
          },
          {
            src: "/images/projects/wifc/mood-4.webp",
            width: 1284,
            height: 1600,
            alt: "Player in a red and white striped Philips jersey"
          },
          {
            src: "/images/projects/wifc/mood-5.webp",
            width: 1288,
            height: 1600,
            alt: "Model in a gold collared Kappa jersey"
          },
          {
            src: "/images/projects/wifc/mood-6.webp",
            width: 1061,
            height: 1380,
            alt: "Blue and yellow Boca Juniors jersey"
          },
          {
            src: "/images/projects/wifc/mood-7.webp",
            width: 1276,
            height: 1600,
            alt: "Man reading in a pale green Kappa sweatshirt"
          },
          {
            src: "/images/projects/wifc/mood-8.webp",
            width: 1598,
            height: 1600,
            alt: "Green and white striped Real Betis jersey"
          }
        ]
      },
      {
        type: "heading",
        level: 2,
        text: "Mock-ups"
      },
      {
        type: "paragraph",
        text: "Final iterations are in Illustrator. I use presentations to get leadership consensus on important decisions, like evolutions to our crest and brand color palette."
      },
      {
        type: "image",
        src: "/images/projects/wifc/mockups-illustrator.webp",
        width: 2400,
        height: 1465,
        alt: "Adobe Illustrator file with rows of home and away jersey mock-ups"
      },
      {
        type: "imagePair",
        images: [
          {
            src: "/images/projects/wifc/mockups-colors.webp",
            width: 1920,
            height: 1080,
            alt: "Presentation slide comparing the club’s current palette with a brighter proposed green and gold"
          },
          {
            src: "/images/projects/wifc/mockups-context.webp",
            width: 1402,
            height: 1081,
            alt: "Presentation slide of context for the new home kit: team photo and reference jerseys"
          }
        ]
      },
      {
        type: "heading",
        level: 2,
        text: "Away kit"
      },
      {
        type: "paragraph",
        text: "WIFC was looking fresh and clean in new away whites by 2023."
      },
      {
        type: "imagePair",
        images: [
          {
            src: "/images/projects/wifc/away-jog.webp",
            width: 1366,
            height: 1364,
            alt: "Players jogging out in the white away kit"
          },
          {
            src: "/images/projects/wifc/away-night.webp",
            width: 1364,
            height: 1366,
            alt: "A match under evening light, WIFC in the away kit"
          }
        ]
      },
      {
        type: "imagePair",
        images: [
          {
            src: "/images/projects/wifc/away-huddle.webp",
            width: 2400,
            height: 1600,
            alt: "Women’s team listening in the away kit"
          },
          {
            src: "/images/projects/wifc/away-crest.webp",
            width: 2400,
            height: 1600,
            alt: "Player smiling and holding up the front of the away jersey"
          }
        ]
      },
      {
        type: "imagePair",
        images: [
          {
            src: "/images/projects/wifc/away-walk.webp",
            width: 2400,
            height: 1351,
            alt: "Four players walking across the pitch in the away kit"
          },
          {
            src: "/images/projects/wifc/away-back.webp",
            width: 2400,
            height: 1351,
            alt: "Back of the away jersey with number 22"
          }
        ]
      },
      {
        type: "imagePair",
        images: [
          {
            src: "/images/projects/wifc/away-celebrate.webp",
            width: 2400,
            height: 1600,
            alt: "Players in the away kit celebrating"
          },
          {
            src: "/images/projects/wifc/away-portrait.webp",
            width: 2048,
            height: 1366,
            alt: "Player in the long-sleeve away kit"
          }
        ]
      },
      {
        type: "heading",
        level: 2,
        text: "Home kit"
      },
      {
        type: "paragraph",
        text: "This design hit the field in 2025. It turns out that the women are better about getting photos taken. Who knew?"
      },
      {
        type: "image",
        src: "/images/projects/wifc/home-team.webp",
        width: 2400,
        height: 1600,
        alt: "Women’s team photo in the green home kit, a bridge behind them"
      },
      {
        type: "imagePair",
        images: [
          {
            src: "/images/projects/wifc/home-backs.webp",
            width: 1600,
            height: 2400,
            alt: "Players numbered 6 and 7 in the home kit"
          },
          {
            src: "/images/projects/wifc/home-story.webp",
            width: 816,
            height: 1434,
            alt: "Instagram story captioned “New kit check” showing the home jersey"
          }
        ]
      },
      {
        type: "heading",
        level: 2,
        text: "Bonus"
      },
      {
        type: "paragraph",
        text: "I designed the GK tops and team gear, too :)"
      },
      {
        type: "imagePair",
        images: [
          {
            src: "/images/projects/wifc/bonus-keeper.webp",
            width: 2400,
            height: 1600,
            alt: "Goalkeeper in the pink goalkeeper top"
          },
          {
            src: "/images/projects/wifc/bonus-tee.webp",
            width: 2400,
            height: 1600,
            alt: "Player in the grey club T-shirt"
          }
        ]
      },
      {
        type: "imagePair",
        images: [
          {
            src: "/images/projects/wifc/bonus-friends.webp",
            width: 1600,
            height: 2400,
            alt: "Outfield player and goalkeeper arm in arm"
          },
          {
            src: "/images/projects/wifc/bonus-back.webp",
            width: 1600,
            height: 2400,
            alt: "Club crest printed large on the back of a grey T-shirt"
          }
        ]
      }
    ]
  },
};
