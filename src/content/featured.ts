// Side projects shown in the landing-page hero filmstrip, in display order.
// Keep the count a multiple of four so the strip's vertical rhythm loops cleanly.
// `shot` picks which gallery image represents the project (default: first).
export const heroReel: { slug: string; shot?: number }[] = [
  { slug: "solvr-ai-product-design" },
  { slug: "briefwise-brief-refiner" },
  { slug: "devlens-design-handoff-clarity" },
  { slug: "curo-bookmark-manager" },
  { slug: "uxbeacon-ux-audit-tool" },
  { slug: "ratio-color-balance-tool" },
  { slug: "uxledger-ux-debt-tracker" },
  { slug: "ordo-product-roadmaps" },
  { slug: "aemora-figma-to-aem-dialogs" },
  { slug: "vizora-universal-visualisation", shot: 1 },
  { slug: "doxa-community-decisions" },
  { slug: "yedara-ux-research-workspace" },
];
