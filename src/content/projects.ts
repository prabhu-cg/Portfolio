import type { LucideIcon } from "lucide-react";
import { Languages, ListChecks, Gauge, ClipboardCheck, Network, RefreshCw, ParkingSquare, FileEdit, Bookmark, FileText, Compass, ScanSearch, FileCode2, Scissors, Palette, ClipboardList, Type, MessagesSquare, Microscope, Route, Blocks, Shapes, Smartphone, Signpost, MessageCircleQuestion, SwatchBook, SearchCheck, FileOutput, BookOpenText, History, LayoutTemplate } from "lucide-react";
import type { GalleryImage } from "@/components/CaseStudyGallery";

export interface DesignStrategyStep {
  heading: string;
  body: string;
}

export interface Insight {
  title: string;
  description: string;
}

export interface SystemThinkingItem {
  label: string;
  description: string;
}

export const projectCategories = ["Side Projects", "Enterprise"] as const;
export type ProjectCategory = (typeof projectCategories)[number];

export const sideProjectCategories = ["Applications", "Tools", "Plugins"] as const;
export type SideProjectCategory = (typeof sideProjectCategories)[number];

export interface Project {
  slug: string;
  title: string;
  category: ProjectCategory;
  subcategory?: SideProjectCategory;
  industry: string;
  role: string;
  timeline: string;
  icon: LucideIcon;
  description: string;
  impact: string;
  tags: string[];
  context: string;
  challenge: string;
  research: { methods: string[]; summary: string };
  insights: Insight[];
  designStrategy: DesignStrategyStep[];
  solution: { summary: string; highlights: string[] };
  designSystemThinking: SystemThinkingItem[];
  outcome: string;
  metrics: { value: string; label: string }[];
  reflection: string;
  gallery?: GalleryImage[];
  liveUrl?: string;
  stack?: string[];
  /** Keeps the project in the data but off the site (grid, case study, hero reel). */
  hidden?: boolean;
}

const allProjects: Project[] = [
  {
    slug: "markly-document-to-markdown",
    title: "Markly — Document to Markdown Converter",
    category: "Side Projects",
    subcategory: "Tools",
    industry: "Developer Tools / Content Tools",
    role: "Designer & Builder",
    timeline: "Sep 2026",
    icon: FileCode2,
    description: "A converter that turns DOCX, TXT, JSON or messy Markdown into clean, normalized Markdown, then validates the result and flags exactly what still needs a fix.",
    impact: "Replaced copy-paste-and-hope document conversion with a client-side tool that cleans formatting as it converts and names what it couldn't fix automatically.",
    tags: ["Developer Tools", "Privacy-first"],
    liveUrl: "https://getmarkly.vercel.app/",
    stack: ["React", "Vite", "TypeScript", "Tailwind CSS", "unified (remark / rehype)", "Mammoth", "Zustand", "Claude Code", "Vercel"],
    context:
      "Turning a Word doc or a pasted block of inconsistent Markdown into something clean enough to commit to a repo or paste into a CMS usually means manual cleanup — fixing spacing, list markers and heading levels by hand. Markly set out to do that cleanup automatically, entirely in the browser, and to be honest about what it couldn't fix on its own.",
    challenge:
      "The product needed to auto-detect and normalize several very different input formats — DOCX, TXT, JSON, and already-written Markdown — into one consistent output, while clearly separating what got fixed automatically from what still needed a human decision.",
    research: {
      methods: ["Competitive audit of document-to-Markdown converters and pandoc-based tools", "Domain research into common Markdown formatting inconsistencies across editors", "Iterative testing of the auto-detection logic against real DOCX and JSON samples"],
      summary:
        "Collected inconsistently formatted Markdown from several real sources — exported docs, scraped content, hand-written notes — and used the recurring problems (double spacing, inconsistent list markers, missing blank lines) to define what 'clean' needed to mean.",
    },
    insights: [
      {
        title: "Format detection has to be automatic, not a dropdown",
        description:
          "Making someone specify whether their input is DOCX, JSON or Markdown before converting adds a decision nobody wants to make — detecting it from the content itself removes a step entirely.",
      },
      {
        title: "Cleaning and validating are two different jobs",
        description:
          "Auto-fixing spacing and list markers is safe to do silently; flagging a broken link or an ambiguous heading level needs a human decision — conflating the two would make either the fixes untrustworthy or the flags noisy.",
      },
      {
        title: "A validation list beats a single pass/fail",
        description:
          "Splitting results into errors, warnings and suggestions gives someone a prioritized list to work through, instead of a single red flag that doesn't say what to do next.",
      },
    ],
    designStrategy: [
      {
        heading: "Auto-detect format from content, not a picker",
        body: "Built detection around the input's own shape — a leading { or [ for JSON, a # for Markdown — so converting starts the moment something is pasted in.",
      },
      {
        heading: "Separate silent cleanup from flagged issues",
        body: "Let Format Mode silently normalize headings, lists and spacing on conversion, while routing anything genuinely ambiguous into the Validation panel instead of guessing.",
      },
      {
        heading: "Categorize validation by what it means for the user",
        body: "Split validation results into Errors, Warnings and Suggestions with a Fix All action, so a long list of issues still resolves down to a clear next step.",
      },
      {
        heading: "Keep every document entirely client-side",
        body: "Ran conversion and validation entirely in the browser with no upload step, since the documents people convert are often internal drafts nobody wants leaving their machine.",
      },
      {
        heading: "Build solo, with AI as the engineering partner",
        body: "Designed and built end-to-end using Claude Code as a development partner — from the format-detection logic to the validation engine — without a dedicated engineering team, while keeping every UX decision in my hands.",
      },
    ],
    solution: {
      summary:
        "A client-side document-to-Markdown converter that auto-detects DOCX, TXT, JSON or Markdown input, normalizes formatting on conversion, and validates the result across errors, warnings and suggestions.",
      highlights: [
        "Automatic format detection across DOCX, TXT, JSON and Markdown input",
        "Format Mode that normalizes headings, lists and spacing as it converts",
        "A Validation panel categorizing issues into Errors, Warnings and Suggestions with Fix All",
        "Live Markdown and HTML preview side by side with the source",
        "One-click copy or .md download, with nothing ever uploaded to a server",
      ],
    },
    designSystemThinking: [
      {
        label: "Components",
        description: "A shared dual-pane editor component (input, live output) reused identically regardless of which source format was detected.",
      },
      {
        label: "Tokens",
        description: "A consistent severity colour scale — error, warning, suggestion — applied across the validation panel and inline issue markers.",
      },
      {
        label: "Patterns",
        description: "A detect-then-clean-then-validate pattern applied to every input, so the interaction model stays the same whether the source was DOCX, JSON or Markdown.",
      },
      {
        label: "Governance",
        description: "100% client-side processing with no upload step, so documents never leave the browser, by architecture rather than policy.",
      },
    ],
    outcome:
      "Markly shipped as a free, account-less alternative to manually cleaning up document exports, giving anyone converting content to Markdown a validation pass most tools skip entirely.",
    metrics: [
      { value: "4", label: "Input formats supported" },
      { value: "3", label: "Validation categories: errors, warnings, suggestions" },
      { value: "0", label: "Documents uploaded to a server" },
    ],
    reflection:
      "The temptation was to let Format Mode silently fix everything. Drawing a hard line between what's safe to auto-fix and what needs a flagged decision took more iteration than the conversion logic itself, but it's the reason the tool feels trustworthy instead of just convenient.",
    gallery: [
      {
        src: "/case-studies/screenshots/markly-document-to-markdown/01-hero.jpg",
        alt: "Markly landing page hero showing the input and output editor panes",
        caption: "The live product at getmarkly.vercel.app.",
      },
      {
        src: "/case-studies/screenshots/markly-document-to-markdown/02-format-and-clean.jpg",
        alt: "Markly editor showing a pasted document normalized into clean Markdown in Format Mode",
        caption: "Format Mode in action — headings, lists and spacing normalized on conversion.",
      },
      {
        src: "/case-studies/screenshots/markly-document-to-markdown/03-validation.jpg",
        alt: "Markly validation panel showing errors, warnings and suggestions counts",
        caption: "The Validation panel — errors, warnings and suggestions, with Fix All and Undo.",
      },
    ],
  },
  {
    slug: "prompttrim-ai-prompt-optimizer",
    title: "PromptTrim — AI Prompt Optimiser",
    category: "Side Projects",
    subcategory: "Tools",
    industry: "AI Tools / Developer Tools",
    role: "Designer & Builder",
    timeline: "Sep 2026",
    icon: Scissors,
    description: "A tool that turns a rambling, conversational prompt into a short, direct instruction — keeping every requirement and exclusion, cutting only the fluff.",
    impact: "Replaced trial-and-error prompt editing with a one-paste optimiser that preserves intent while cutting prompt length dramatically.",
    tags: ["AI Tools", "Developer Tools"],
    liveUrl: "https://getprompttrim.vercel.app/",
    stack: ["React", "Vite", "TypeScript", "Tailwind CSS", "Radix UI", "Zod", "Groq", "Vercel Functions", "Claude Code", "Vercel"],
    context:
      "Prompts written the way people actually talk — polite framing, backstory, restated instructions — cost tokens and dilute the actual instruction inside them. PromptTrim set out to strip a prompt down to what an AI model actually needs, without quietly dropping a requirement or a constraint in the process.",
    challenge:
      "The hard part wasn't shortening text — it was shortening it safely. The tool needed to reliably tell the difference between conversational filler that's safe to cut and a specific requirement, constraint or exclusion that must survive the edit untouched.",
    research: {
      methods: ["Competitive audit of prompt-optimisation and token-reduction tools", "Domain research into prompt structure across dev briefs, meeting notes and marketing copy", "Iterative testing of the trimming model against prompts with deliberately embedded constraints"],
      summary:
        "Wrote test prompts with intentionally buried constraints — 'do NOT include X', specific tech requirements, tone notes — and used how often trimming preserved them to define what 'safe to cut' actually means for this tool.",
    },
    insights: [
      {
        title: "Politeness is safe to cut; constraints never are",
        description:
          "Framing like 'could you please' and 'thanks so much' carries no instruction — but a buried 'do NOT include billing features' is load-bearing, and trimming has to tell the two apart every time.",
      },
      {
        title: "Shorter isn't the goal — clearer is",
        description:
          "A shorter prompt that loses a requirement is worse than the original — the tool is judged on whether the optimised version still gets the same result, not on character count alone.",
      },
      {
        title: "People trust output they can immediately reuse",
        description:
          "Returning plain text with no formatting or commentary meant the result could be copied straight into any model or tool, which mattered more than presenting it inside the product itself.",
      },
    ],
    designStrategy: [
      {
        heading: "Frame the product as trim, not rewrite",
        body: "Positioned the tool explicitly around cutting fluff rather than rewriting intent, so the interaction model stays predictable — the output should still sound like an instruction the user meant to give.",
      },
      {
        heading: "Give people a way in without a real prompt to hand",
        body: "Shipped three example prompts — dev brief, meeting notes, marketing brief — so the value is obvious on the first visit, before anyone pastes their own text.",
      },
      {
        heading: "Show the result as plain text, ready to reuse",
        body: "Returned the optimised prompt as copyable plain text with no extra formatting, since the entire point is pasting it straight into another AI tool.",
      },
      {
        heading: "Say plainly where the prompt goes",
        body: "Stated directly that a submitted prompt is sent to Groq to generate the optimised version and is never logged or stored, instead of leaving that as an assumption.",
      },
      {
        heading: "Build solo, with AI as the engineering partner",
        body: "Designed and built end-to-end using Claude Code as a development partner — from the trimming prompt design to the interface — without a dedicated engineering team, while keeping every UX decision in my hands.",
      },
    ],
    solution: {
      summary:
        "A single-purpose tool that takes a messy, conversational prompt and returns a short, direct instruction — preserving every requirement, constraint and exclusion while cutting the surrounding fluff.",
      highlights: [
        "One-paste optimisation from messy prompt to short, direct instruction",
        "Three built-in examples — dev brief, meeting notes, marketing brief — to try before pasting a real prompt",
        "Explicit preservation of requirements, constraints and exclusions during trimming",
        "Plain-text output with one-click copy, ready to paste into any AI tool",
        "No account, no API key, and no logging of submitted prompts",
      ],
    },
    designSystemThinking: [
      {
        label: "Components",
        description: "A shared two-pane input/result layout reused across the empty state, populated input, and optimised result views.",
      },
      {
        label: "Tokens",
        description: "A consistent accent-scissors motif tying the trimming metaphor across the icon, empty state and loading indicator.",
      },
      {
        label: "Patterns",
        description: "An example-first onboarding pattern — try a real sample before pasting your own — reused from the same convention as other free, no-signup tools in this set.",
      },
      {
        label: "Governance",
        description: "Prompts are sent to Groq for processing and explicitly never logged or stored, stated directly in the product rather than buried in a privacy page.",
      },
    ],
    outcome:
      "PromptTrim shipped as a small, single-purpose tool that fixes a specific, recurring annoyance — a prompt that says the right thing in too many words — without needing an account or an API key to try it.",
    metrics: [
      { value: "10,000", label: "Character input limit" },
      { value: "3", label: "Built-in example prompts" },
      { value: "0", label: "Prompts logged or stored" },
    ],
    reflection:
      "It would have been easy to make this feel like a generic AI text shortener. Testing it specifically against prompts with buried constraints — and treating any dropped constraint as a failure, not an edge case — is what kept the tool honest about what it's actually for.",
    gallery: [
      {
        src: "/case-studies/screenshots/prompttrim-ai-prompt-optimizer/01-hero.jpg",
        alt: "PromptTrim landing page hero showing the prompt input and result panels",
        caption: "The live product at getprompttrim.vercel.app.",
      },
      {
        src: "/case-studies/screenshots/prompttrim-ai-prompt-optimizer/02-messy-prompt-input.jpg",
        alt: "PromptTrim with a messy, conversational dev brief example pasted into the input panel",
        caption: "A real example prompt loaded in — conversational, buried requirements and all.",
      },
      {
        src: "/case-studies/screenshots/prompttrim-ai-prompt-optimizer/03-optimized-result.jpg",
        alt: "PromptTrim showing the same dev brief trimmed to a short, direct instruction",
        caption: "The trimmed result — every requirement and exclusion preserved, the fluff gone.",
      },
    ],
  },
  {
    slug: "briefwise-brief-refiner",
    title: "BriefWise — UX Brief Refiner",
    category: "Side Projects",
    subcategory: "Tools",
    industry: "Design Tools / Productivity",
    role: "Designer & Builder",
    timeline: "Oct 2026",
    icon: ClipboardList,
    description: "A tool that turns a messy stakeholder request into a structured UX brief — problem, objectives, assumptions, potential requirements and the questions still unanswered.",
    impact: "Replaced the guesswork of reading a vague request with a one-paste brief that shows what is known, what is inferred and what still needs asking before design starts.",
    tags: ["Design Tools", "AI Tools"],
    liveUrl: "https://getbriefwise.vercel.app/refiner",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel AI SDK", "Groq", "Zod", "Claude Code", "Vercel"],
    context:
      "Design work often starts from a stakeholder request that is a few loose sentences — a problem, a wish, a deadline — with the real brief still missing. BriefWise set out to close that gap by structuring the request before work begins, so the open questions surface on day one instead of mid-project.",
    challenge:
      "The hard part was honesty. A tool that fills in a brief can easily present guesses as facts, so the output had to separate what the stakeholder actually said from what is inferred, and make the gaps as visible as the answers.",
    research: {
      methods: ["Review of how briefs and discovery notes are structured in UX practice", "Analysis of typical stakeholder requests and the information they leave out", "Iterative testing of the refiner against short, vague requests", "Prompt iteration with schema-validated output so every brief keeps the same shape"],
      summary:
        "Tested the refiner with short requests like 'we need a new website because the old one is outdated' and checked whether the output kept stated facts apart from inference — and whether the missing information showed up as questions rather than invented detail.",
    },
    insights: [
      {
        title: "A vague request hides more than it states",
        description:
          "Most requests name a problem and a solution but skip users, constraints and success measures — the gaps matter as much as the content, so they need to be shown, not smoothed over.",
      },
      {
        title: "Inference is useful only when it's labelled",
        description:
          "Potential requirements and assumptions help a designer move faster, but only if they are clearly marked as possibilities to confirm rather than agreed scope.",
      },
      {
        title: "A brief is a working document, not a verdict",
        description:
          "The generated brief is a first draft. Designers need to edit every section and carry it into their own process, so the output had to be editable and portable.",
      },
    ],
    designStrategy: [
      {
        heading: "Separate what was said from what was inferred",
        body: "Opened the brief with the stakeholder's words verbatim, then labelled every section — 'Based on what was stated', 'Possibilities to review, not confirmed requirements', 'Unconfirmed, validate before relying on' — so the evidence behind each line is clear.",
      },
      {
        heading: "Make the gaps the headline",
        body: "Added a Brief health summary that lists what is clear and what is missing — primary users, constraints, success measures — and highlighted the questions section so open items can't be overlooked.",
      },
      {
        heading: "Keep the designer in control",
        body: "Made every section editable and framed the page as 'Your working brief', so the AI draft is a starting point the designer owns rather than a finished answer.",
      },
      {
        heading: "Make the result easy to take with you",
        body: "Added one-click Copy brief, Markdown export and Print, with a sticky section index, so the brief can move straight into a doc, ticket or kickoff.",
      },
      {
        heading: "Say plainly where the text goes",
        body: "Stated on the About page that there are no accounts, nothing is stored on a server, drafts stay in the browser's local storage, and text is sent to an AI service only when you refine. The AI call runs server-side only, so no keys ever reach the browser.",
      },
      {
        heading: "Build solo, with AI as the engineering partner",
        body: "Designed and built end-to-end using Claude Code as a development partner — from the system prompt and output schema to the interface — while keeping every UX and product decision in my hands.",
      },
    ],
    solution: {
      summary:
        "A focused refinement tool: paste a stakeholder request, and BriefWise returns a structured, editable UX brief that separates stated facts from inference and lists exactly what still needs to be answered.",
      highlights: [
        "Nine-section brief — stakeholder request, problem, objectives, user problem, potential requirements, assumptions, open questions and next steps",
        "Brief health summary showing what is clear and what is still a gap",
        "Clear labels separating stated content from inferences to validate",
        "Every section editable, with Refine again to run the request through the tool once more",
        "Copy, Markdown and Print output, with a sticky section index",
        "Schema-validated AI output (Zod) so every brief has the same structure, with a rate limiter and input validation on the server",
        "No accounts and no server-side storage — drafts stay in the browser",
      ],
    },
    designSystemThinking: [
      {
        label: "Components",
        description: "A shared section pattern — heading, evidence label, editable content — reused across every part of the brief.",
      },
      {
        label: "Tokens",
        description: "A restrained warm gold accent reserved for primary actions and open questions, so attention goes to what needs a decision.",
      },
      {
        label: "Patterns",
        description: "An evidence-label convention — stated, inferred, unconfirmed — applied consistently so confidence is visible at a glance.",
      },
      {
        label: "Governance",
        description: "The system prompt enforces a know / assume / still-need-to-know split and forbids inventing facts, statistics or constraints. Privacy is stated in the product: nothing stored on a server, text sent to an AI service only when refining, and a confirmation step before a saved brief is discarded.",
      },
    ],
    outcome:
      "BriefWise shipped as a small, single-purpose tool that turns an unclear request into a structured starting point for design — one that is upfront about what is still unknown.",
    metrics: [
      { value: "9", label: "Structured brief sections" },
      { value: "8,000", label: "Character input limit" },
      { value: "0", label: "Accounts or server-side storage" },
    ],
    reflection:
      "The temptation was to make the brief look complete. Treating the gaps and open questions as the most important part of the output — and labelling every inference — is what keeps the tool useful instead of misleading.",
    gallery: [
      {
        src: "/case-studies/screenshots/briefwise-brief-refiner/01-hero.jpg",
        alt: "BriefWise refiner showing the working brief with a Brief health summary of clear items and gaps",
        caption: "The live product at getbriefwise.vercel.app — Brief health shows what is clear and what is missing.",
      },
      {
        src: "/case-studies/screenshots/briefwise-brief-refiner/02-brief-sections.jpg",
        alt: "BriefWise brief sections for problem, business objectives, user problem and potential requirements",
        caption: "Structured sections, each labelled by how much of it was actually stated.",
      },
      {
        src: "/case-studies/screenshots/briefwise-brief-refiner/03-open-questions.jpg",
        alt: "BriefWise highlighted questions requiring clarification and recommended next steps",
        caption: "Open questions are highlighted so the gaps are impossible to miss.",
      },
    ],
  },
  {
    slug: "ratio-color-balance-tool",
    title: "RATIO — 60–30–10 Color Balance Tool",
    category: "Side Projects",
    subcategory: "Tools",
    industry: "Design Tools / Visual Design",
    role: "Designer & Builder",
    timeline: "Sep 2026",
    icon: Palette,
    description: "A visual tool for exploring the 60–30–10 color principle — how much of an interface each color should occupy — with accessibility checks and real interface previews built in.",
    impact: "Replaced guesswork color-balancing with a deliberate, designer-led workspace that shows exactly where each color role belongs and whether it's accessible.",
    tags: ["Design Tools", "Accessibility"],
    liveUrl: "https://getratioapp.vercel.app/",
    stack: ["React", "Vite", "TypeScript", "Tailwind CSS", "React Router", "Vitest", "Claude Code", "Vercel"],
    context:
      "Most designers can shortlist colors that look good together — the harder question is how much space each one should occupy. RATIO set out to make the classic 60–30–10 interior-design color principle usable for interface work, deliberately without AI generating the palette for you.",
    challenge:
      "The product needed to make an abstract ratio feel concrete — showing not just percentages but where each color role actually belongs in a real interface — while staying strictly a decision-support tool rather than a generator that picks colors on someone's behalf.",
    research: {
      methods: ["Competitive audit of color-palette and accessibility-checking tools", "Domain research into the 60–30–10 principle's origins in interior design and its application to UI", "Iterative testing of the Interactive Color Inspector against real interface layouts"],
      summary:
        "Traced the 60–30–10 rule back to its interior-design origins — one dominant surface, one supporting color, one used sparingly — and used that as the frame for translating it into interface color roles rather than inventing a new model.",
    },
    insights: [
      {
        title: "Designers don't need colors generated — they need where clarified",
        description:
          "Most people opening a color tool already have candidate colors in mind; what's missing is a clear answer to how much space each one should take, not a fourth option to choose from.",
      },
      {
        title: "Balance and legibility are two separate questions",
        description:
          "A palette can be proportioned perfectly and still fail someone with a color-vision deficiency — the tool needed to check both independently instead of folding accessibility into a single 'looks good' score.",
      },
      {
        title: "Seeing colors in a real interface beats seeing swatches",
        description:
          "A color ratio means little as three flat blocks — the Interactive Color Inspector, letting someone click through a real Marketing, SaaS or Editorial layout, is what makes the abstraction concrete.",
      },
    ],
    designStrategy: [
      {
        heading: "Visualise the ratio before anything else",
        body: "Led with a direct 60/30/10 bar showing Dominant, Secondary and Accent proportions, so the core idea is legible in the first five seconds without any explanation needed.",
      },
      {
        heading: "Let people click through a real interface, not swatches",
        body: "Built an Interactive Color Inspector across five real contexts — General Product, Marketing, SaaS, Pricing, Editorial — so each color role is seen doing an actual job, not sitting in an isolated chip.",
      },
      {
        heading: "Separate balance from legibility, explicitly",
        body: "Ran WCAG contrast checks and protanopia, deuteranopia, tritanopia and grayscale simulation as a distinct pass from the ratio visualisation, so a well-balanced palette that fails accessibility can't hide behind a good-looking ratio.",
      },
      {
        heading: "Refuse to generate colors on the user's behalf",
        body: "Deliberately left color choice to the designer — RATIO explains and checks a palette rather than producing one, keeping the deliberate, designer-led decision at the center of the product.",
      },
      {
        heading: "Build solo, with AI as the engineering partner",
        body: "Designed and built end-to-end using Claude Code as a development partner — from the Color Inspector to the accessibility-simulation engine — without a dedicated engineering team, while keeping every design-principle decision in my hands.",
      },
    ],
    solution: {
      summary:
        "A browser-based color-balance workspace applying the 60–30–10 principle to interface design, with an interactive real-interface inspector, WCAG and color-vision accessibility checks, and export to CSS, JSON, SVG or PNG.",
      highlights: [
        "Live 60/30/10 ratio visualisation for any Dominant, Secondary and Accent palette",
        "Interactive Color Inspector across five real interface contexts — General Product, Marketing, SaaS, Pricing, Editorial",
        "Ratio Playground for testing alternative color distributions without changing the palette",
        "WCAG contrast checks plus protanopia, deuteranopia, tritanopia and grayscale simulation",
        "Plain-language Palette Insights and export to CSS variables, JSON, SVG or PNG",
      ],
    },
    designSystemThinking: [
      {
        label: "Components",
        description: "A shared ratio-bar component (role, percentage, color) reused across the hero, the workspace summary and every example palette.",
      },
      {
        label: "Tokens",
        description: "The Dominant/Secondary/Accent role language applied consistently across the inspector, the playground, the usage map and every export format.",
      },
      {
        label: "Patterns",
        description: "A context-switching pattern — the same palette previewed across five interface types — reused between the Color Inspector and the Color Usage Map.",
      },
      {
        label: "Governance",
        description: "Runs entirely in the browser with no account and no AI-generated colors, keeping every color decision attributable to the designer using it.",
      },
    ],
    outcome:
      "RATIO shipped as a free, deliberately non-generative alternative to AI palette generators, giving designers a way to test and defend a color balance rather than accept one a model produced.",
    metrics: [
      { value: "5", label: "Real interface contexts to inspect" },
      { value: "4", label: "Color-vision simulations: protanopia, deuteranopia, tritanopia, grayscale" },
      { value: "0", label: "AI-generated colors" },
    ],
    reflection:
      "The easiest version of this product would have generated palettes with AI, and that was a deliberate line I didn't cross. Staying a decision-support tool rather than a generator kept the scope honest, even though it meant more design work explaining the 'why' behind every panel.",
    gallery: [
      {
        src: "/case-studies/screenshots/ratio-color-balance-tool/01-hero.jpg",
        alt: "RATIO landing page hero showing the 60/30/10 Dominant, Secondary and Accent ratio bar",
        caption: "The live product at getratioapp.vercel.app.",
      },
      {
        src: "/case-studies/screenshots/ratio-color-balance-tool/02-workspace.jpg",
        alt: "RATIO full workspace showing the palette panel, live interface preview and balance, playground, usage and accessibility tabs",
        caption: "The full workspace — palette, live interface preview, and balance, playground, usage and accessibility tabs.",
      },
      {
        src: "/case-studies/screenshots/ratio-color-balance-tool/03-sixty-thirty-ten.jpg",
        alt: "RATIO explanation of the Dominant, Secondary and Accent color roles at 60, 30 and 10 percent",
        caption: "The 60–30–10 principle broken into Dominant, Secondary and Accent roles.",
      },
    ],
  },
  {
    slug: "solvr-ai-product-design",
    title: "Solvr — AI-Guided Product Design Workspace",
    category: "Side Projects",
    subcategory: "Tools",
    industry: "Product Design / Design Tools",
    role: "Designer & Builder",
    timeline: "Sep 2026",
    icon: Compass,
    description: "A guided workspace that takes a product problem through a full design process — Discover, Define, Ideate, Solution, Validate, Iterate — with AI drafting, critiquing and scoring readiness at every stage.",
    impact: "Replaced a single 'generate a spec' prompt with a seven-stage structured process that names its own gaps and assumptions before a team commits to a direction.",
    tags: ["Product Design", "AI Tools"],
    liveUrl: "https://getsolvr.vercel.app/",
    stack: ["React", "Vite", "TypeScript", "Tailwind CSS", "Radix UI", "React Router", "Zustand", "React Hook Form", "Zod", "Dexie (IndexedDB)", "Vercel AI SDK", "Groq", "Vercel Functions", "Claude Code", "Vercel"],
    context:
      "Most AI design tools compress a product problem straight into a finished-looking output — a generated spec, a set of screens — with no visible working. Solvr set out to do the opposite: guide a problem through the same stages a structured design process would use, keeping evidence, assumptions and gaps visible at every step instead of hiding them behind a single generate button.",
    challenge:
      "The product needed to feel like a design partner that pushes back, not a generator that produces a confident-sounding answer to whatever's typed in — while still being usable by someone who doesn't already know a formal UX methodology, and without ever letting the process feel like a rigid form to fill in.",
    research: {
      methods: ["Competitive audit of AI-assisted design and PRD-generation tools", "Domain research into structured design methodologies (Double Diamond, Discover-Define-Develop-Deliver)", "Iterative testing of the stage-readiness scoring model against sample project problems"],
      summary:
        "Reviewed how existing AI design tools collapse a problem straight into an output, and found almost none separated evidence from assumption — which became the central design bet for Solvr instead of a secondary feature.",
    },
    insights: [
      {
        title: "A generate button isn't a design partner",
        description:
          "Tools that produce a finished-looking spec from one prompt skip the part where a real design process would surface what's still unknown — Solvr needed to slow that down, not speed it up further.",
      },
      {
        title: "Evidence and assumption have to stay visibly separate",
        description:
          "The moment an assumption gets treated like a fact, every decision built on top of it inherits the risk — so every stage explicitly tags what's evidence, what's assumption, and what's still a gap.",
      },
      {
        title: "Readiness has to be scored per stage, not once at the end",
        description:
          "A single overall completeness score hides exactly where a project is weak — scoring each of the seven stages independently is what makes 'are we ready to move on' an answerable question.",
      },
    ],
    designStrategy: [
      {
        heading: "Structure the whole process around seven named stages",
        body: "Built Project Setup, Discover, Define, Ideate, Solution, Validate and Iterate as distinct, sequential stages, each with its own inputs and its own definition of done.",
      },
      {
        heading: "Separate evidence from assumption at every stage",
        body: "Gave every stage explicit Strengths, Gaps and Critical Assumptions panels, so a project's confidence level is always visible next to its content, not implied by how polished the output looks.",
      },
      {
        heading: "Score readiness per stage, not the project as a whole",
        body: "Attached a readiness percentage and a plain-language 'what's needed next' note to each stage individually, so moving forward is a decision backed by a specific gap list, not a vibe.",
      },
      {
        heading: "Make the AI challenge the framing, not just answer it",
        body: "Directed the AI to flag gaps and question assumptions at every stage rather than accept the first framing of a problem, so the tool behaves like a partner pushing back, not an assistant agreeing along.",
      },
      {
        heading: "Build solo, with AI as the engineering partner",
        body: "Designed and built end-to-end using Claude Code as a development partner — from the stage-readiness engine to the guidance panel — without a dedicated engineering team, while keeping every methodology and UX decision in my hands.",
      },
    ],
    solution: {
      summary:
        "A guided design workspace that takes a product problem through seven structured stages — Project Setup, Discover, Define, Ideate, Solution, Validate, Iterate — with AI drafting, critiquing and scoring readiness at each one.",
      highlights: [
        "Seven-stage guided process from problem framing through to an evidence-backed iteration plan",
        "Per-stage readiness scoring with named Strengths, Gaps and Critical Assumptions",
        "AI guidance panel that recommends what to resolve before advancing to the next stage",
        "Multi-concept ideation with side-by-side comparison before committing to a direction",
        "Structured, exportable product and UX specification generated from the Solution stage",
      ],
    },
    designSystemThinking: [
      {
        label: "Components",
        description: "A shared stage-card component (status, readiness percentage, gaps list) reused identically across all seven stages of the process.",
      },
      {
        label: "Tokens",
        description: "A consistent readiness colour scale — needs attention, on track, complete — applied across stage cards, the guidance panel and generated outputs.",
      },
      {
        label: "Patterns",
        description: "A three-column working pattern — content, AI guidance, readiness — repeated at every stage, so the interaction model stays constant as a project deepens.",
      },
      {
        label: "Governance",
        description: "All project data stays local to the browser in V1, so a product problem never leaves the device before it becomes a validated design.",
      },
    ],
    outcome:
      "Solvr shipped as a structured alternative to single-prompt AI design generators, giving anyone working through a product problem a process that names what it doesn't know yet instead of quietly skipping over it.",
    metrics: [
      { value: "7", label: "Guided design stages" },
      { value: "4", label: "Evidence categories tracked per stage" },
      { value: "0", label: "Accounts or servers required in V1" },
    ],
    reflection:
      "The easiest version of this product would have been a single well-crafted prompt. Resisting that — and building seven stages with their own readiness logic instead — was the harder, slower path, but it's the reason the tool argues back instead of just agreeing with the first idea typed into it.",
    gallery: [
      {
        src: "/case-studies/screenshots/solvr-ai-product-design/01-hero.jpg",
        alt: "Solvr landing page hero showing the Discover stage of a sample project",
        caption: "The live product at getsolvr.vercel.app.",
      },
      {
        src: "/case-studies/screenshots/solvr-ai-product-design/02-discover-readiness.jpg",
        alt: "Solvr Discover stage showing readiness score, strengths, gaps and critical assumptions",
        caption: "A stage in progress — readiness score, strengths, gaps and critical assumptions side by side.",
      },
      {
        src: "/case-studies/screenshots/solvr-ai-product-design/03-design-process.jpg",
        alt: "Solvr seven-stage design process grid from Project Setup to Iterate",
        caption: "The seven stages that structure every project, from Project Setup through to Iterate.",
      },
    ],
  },
  {
    slug: "devlens-design-handoff-clarity",
    title: "DevLens — Design-to-Development Handoff Tool",
    category: "Side Projects",
    subcategory: "Tools",
    industry: "Design Tools / Developer Handoff",
    role: "Designer & Builder",
    timeline: "Sep 2026",
    icon: ScanSearch,
    description: "A tool that documents the interactions, edge cases and responsive rules a Figma file alone can't explain, then scores how ready the result actually is to hand to a developer.",
    impact: "Replaced 'here's the Figma file' handoffs with a scored, question-driven documentation process that surfaces what a developer will ask before they ask it.",
    tags: ["Design Tools", "Developer Handoff"],
    liveUrl: "https://getdevlensapp.vercel.app/",
    stack: ["React", "Vite", "TypeScript", "Radix UI", "React Router", "Zustand", "React Hook Form", "Zod", "Dexie (IndexedDB)", "Vitest", "Playwright", "Claude Code", "Vercel"],
    context:
      "A Figma file communicates spacing, typography and layout well, and says almost nothing about what happens when a list is empty, a field fails validation, or a modal needs to respond to Escape. Those gaps usually surface mid-sprint, as a developer's Slack question. DevLens set out to catch them before handoff, by documenting intent alongside the pixels.",
    challenge:
      "The product needed to identify what's genuinely missing from a design — interactions, edge cases, responsive behaviour, accessibility — without requiring a Figma plugin or API access, and turn that into documentation a developer would actually read instead of a longer document nobody opens.",
    research: {
      methods: ["Competitive audit of design-handoff and Figma Dev Mode workflows", "Domain research into the questions developers most commonly ask during implementation", "Iterative testing of the handoff-readiness scoring model against a sample project"],
      summary:
        "Catalogued the kinds of questions that actually derail a sprint — empty states, loading behaviour, focus and keyboard handling — and used that list to define what 'documented' needed to mean, rather than treating documentation as a single yes/no checkbox.",
    },
    insights: [
      {
        title: "Figma explains what things look like, not what they do",
        description:
          "Spacing, colour and layout are well covered by a design file — interaction, validation and edge-case behaviour almost never are, and that gap is exactly where handoff friction comes from.",
      },
      {
        title: "The right output is a question list, not a document",
        description:
          "A generic 'add more detail' prompt doesn't help — surfacing specific, answerable developer questions per component is what actually gets a design finished before build starts.",
      },
      {
        title: "Readiness has to measure documentation, not design quality",
        description:
          "Conflating 'is this documented' with 'is this good design' would have made the score untrustworthy — the readiness score deliberately measures completeness only, leaving design judgement to the reviewer.",
      },
    ],
    designStrategy: [
      {
        heading: "Detect, document, handoff — as three distinct stages",
        body: "Structured the product around finding what's missing, capturing the intent behind it, and generating structured documentation, so a project's state is always legible as one of those three.",
      },
      {
        heading: "Ask the same questions a developer would",
        body: "Generated per-component developer questions — does this list paginate, what happens on zero results, does Escape dismiss this — instead of a generic 'incomplete' flag.",
      },
      {
        heading: "Score readiness across four independent dimensions",
        body: "Split the handoff-readiness score into Documentation, Interactions, Responsive and Accessibility, so a team can see exactly which dimension is dragging a project down.",
      },
      {
        heading: "Link back to Figma instead of replacing it",
        body: "Let every documented decision link to its corresponding Figma frame, positioning DevLens as the layer that explains intent rather than a competing source of truth for the visuals.",
      },
      {
        heading: "Build solo, with AI as the engineering partner",
        body: "Designed and built end-to-end using Claude Code as a development partner — from the gap-detection logic to the readiness-scoring engine — without a dedicated engineering team, while keeping every UX and scoring decision in my hands.",
      },
    ],
    solution: {
      summary:
        "A local-first handoff-documentation tool that detects undocumented interactions, edge cases and responsive rules in a design, turns them into developer questions, and scores overall handoff readiness across four dimensions.",
      highlights: [
        "Per-component developer questions surfaced automatically — loading states, empty states, validation, keyboard behaviour",
        "A four-dimension handoff-readiness score: Documentation, Interactions, Responsive, Accessibility",
        "Figma frame linking so every documented decision stays traceable to its source design",
        "A full worked sample handoff (a fictional banking dashboard) to show what 'ready' looks like",
        "Exportable, structured documentation in place of a raw Figma link at handoff",
      ],
    },
    designSystemThinking: [
      {
        label: "Components",
        description: "A shared readiness-bar component (dimension, percentage, open questions) reused across the dashboard summary and the per-page documentation views.",
      },
      {
        label: "Tokens",
        description: "A consistent status language — resolved, open question, needs attention — applied across developer questions, readiness bars and the sample handoff.",
      },
      {
        label: "Patterns",
        description: "A detect-then-document pattern — flagged gaps paired with a place to resolve them — reused across interactions, responsive rules and accessibility.",
      },
      {
        label: "Governance",
        description: "Projects are stored locally via IndexedDB with no account and no database, so unreleased design work never leaves the device, by architecture rather than policy.",
      },
    ],
    outcome:
      "DevLens shipped as a working alternative to handing over a Figma link and hoping the right questions get asked in time, giving a design a measurable readiness score before it reaches a developer.",
    metrics: [
      { value: "4", label: "Readiness dimensions scored" },
      { value: "0", label: "Accounts or servers required" },
      { value: "1", label: "Full worked sample handoff included" },
    ],
    reflection:
      "The hardest call was keeping the readiness score honest about what it measures — it would have been easy to let 'documented' quietly drift into 'good,' and the moment that line blurs, the score stops being something a team can trust.",
    gallery: [
      {
        src: "/case-studies/screenshots/devlens-design-handoff-clarity/01-hero.jpg",
        alt: "DevLens landing page hero showing handoff readiness and developer questions",
        caption: "The live product at getdevlensapp.vercel.app.",
      },
      {
        src: "/case-studies/screenshots/devlens-design-handoff-clarity/02-handoff-readiness.jpg",
        alt: "DevLens handoff readiness score broken down by documentation, interactions, responsive and accessibility, next to a developer questions list",
        caption: "Handoff readiness scored across four dimensions, alongside the developer questions it generated.",
      },
      {
        src: "/case-studies/screenshots/devlens-design-handoff-clarity/03-detect-document-handoff.jpg",
        alt: "DevLens project-notes workflow beside the developer questions it surfaces for buttons, search, forms, modals and tables",
        caption: "From project notes to implementation clarity — and the questions a developer would ask about each component.",
      },
    ],
  },
  {
    slug: "reqstudio-project-briefs",
    title: "ReqStudio — Project Brief & Requirements Tool",
    category: "Side Projects",
    subcategory: "Tools",
    industry: "Product Management / Design Tools",
    role: "Designer & Builder",
    timeline: "Aug 2026",
    icon: FileText,
    description: "A local-first tool that turns a scattered requirements document into a ten-section guided brief with a live readiness score — so nothing gets built against a brief with silent gaps.",
    impact: "Replaced ad hoc Word-doc briefs with a structured, scored format that names exactly what's missing before a project starts.",
    tags: ["Product Management", "Privacy-first"],
    liveUrl: "https://getreqstudio.vercel.app/",
    stack: ["React", "Vite", "TypeScript", "Tailwind CSS", "Radix UI", "React Router", "Zustand", "React Hook Form", "Zod", "Dexie (IndexedDB)", "pdf-lib", "docx", "Claude Code", "Vercel"],
    context:
      "Most project briefs live in a Word document that someone started once, half-filled in, and never went back to finish — which means the people building from it are often working from a brief with silent, undocumented gaps. ReqStudio set out to replace that with a guided, ten-section structure that always knows what's missing, without asking for an account or a server.",
    challenge:
      "The product needed to make an unstructured brief-writing process feel guided without being rigid — supporting unlimited pages and sections filled in any order, while still producing a single, meaningful completeness signal a stakeholder could trust.",
    research: {
      methods: ["Audit of real client briefs and RFP documents from past enterprise projects", "Competitive review of requirements-gathering and PRD tools", "Iterative testing of readiness-scoring weights against incomplete real briefs"],
      summary:
        "Reviewed how briefs actually get written in practice — rarely start-to-finish, usually revisited out of order across weeks — and used that to justify a section-by-section completion model instead of a linear wizard.",
    },
    insights: [
      {
        title: "Briefs get built out of order, not top to bottom",
        description:
          "Forcing a linear wizard would have fought how people actually write — stakeholders answer what they know first and leave gaps to fill later, so every section needed to be independently completable.",
      },
      {
        title: "A single readiness number needs to say what's missing, not just what's done",
        description:
          "A percentage alone invites arguments about the number; naming the specific missing sections next to the score is what actually gets a brief finished before it's sent.",
      },
      {
        title: "Per-page detail is where requirements actually break down",
        description:
          "The riskiest gaps weren't in the big-picture goals section — they were in unspecified individual pages, so page-level completeness needed its own bar, not just a rollup into one section.",
      },
    ],
    designStrategy: [
      {
        heading: "Structure the brief as ten independent sections, not a wizard",
        body: "Split the brief into overview, goals, audience, structure, pages, functional requirements, content, technical requirements, risks and approvals — each individually trackable, so a half-finished brief is still a usable brief.",
      },
      {
        heading: "Make the readiness score name its gaps",
        body: "Paired the weighted overall percentage with an explicit list of which sections are dragging it down, so 'send this brief' becomes a decision backed by specifics instead of a guess.",
      },
      {
        heading: "Give every page its own completeness bar",
        body: "Broke Page Requirements into per-page cards — purpose, CTA, content needs, components, dependencies, SEO, accessibility, analytics — each scored independently so gaps don't hide inside an aggregate.",
      },
      {
        heading: "Remove the save button entirely",
        body: "Wrote every keystroke to local storage moments after typing stops, and flushed on tab close, so the product never asks a user to remember to save a brief they were interrupted while writing.",
      },
      {
        heading: "Build solo, with AI as the engineering partner",
        body: "Designed and built end-to-end using Claude Code as a development partner — from the section-scoring engine to the printable report view — without a dedicated engineering team, while keeping every architectural and UX decision in my hands.",
      },
    ],
    solution: {
      summary:
        "A local-first project brief tool with ten guided sections, unlimited pages and projects, and a live, weighted readiness score that names exactly what's still missing before a brief goes out.",
      highlights: [
        "Ten guided brief sections completable in any order, each with its own completion bar",
        "Live, weighted readiness score naming the specific sections still missing",
        "Unlimited pages per project, each scored on purpose, CTAs, content, components, SEO, accessibility and analytics",
        "Autosave to local storage on every keystroke, with no save button anywhere",
        "A shareable report view with sticky table of contents, collapsible sections and a print stylesheet",
      ],
    },
    designSystemThinking: [
      {
        label: "Components",
        description: "A shared completion-bar component (label, percentage, missing-items list) reused across the sidebar outline, section headers and the readiness score.",
      },
      {
        label: "Tokens",
        description: "A single progress-color scale — from attention to in-progress to complete — applied consistently across sections, pages and the overall score.",
      },
      {
        label: "Patterns",
        description: "A detail-panel-plus-outline pattern shared between the Brief and Page Requirements views, so switching between a section list and its content stays consistent.",
      },
      {
        label: "Governance",
        description: "Fully client-side storage in IndexedDB — client budgets, deadlines and commercial goals never leave the device, by architecture rather than policy.",
      },
    ],
    outcome:
      "ReqStudio shipped as a structured alternative to the scattered brief documents most projects start from, giving anyone writing a brief a live signal for whether it's actually ready to hand off — not just a document that looks finished.",
    metrics: [
      { value: "10", label: "Guided brief sections" },
      { value: "Unlimited", label: "Projects and pages" },
      { value: "0", label: "Accounts or servers required" },
    ],
    reflection:
      "Designing the readiness score was a lesson in resisting false precision — early versions tried to be too clever about weighting, and the version that actually shipped is simpler and more legible because it names its gaps in plain language instead of just producing a number.",
    gallery: [
      {
        src: "/case-studies/screenshots/reqstudio-project-briefs/01-hero.jpg",
        alt: "ReqStudio landing page hero",
        caption: "The live product at getreqstudio.vercel.app.",
      },
      {
        src: "/case-studies/screenshots/reqstudio-project-briefs/02-brief-preview.jpg",
        alt: "ReqStudio brief view showing ten sections and a live readiness score",
        caption: "The Brief tab — ten guided sections with per-section completion and a live readiness score.",
      },
      {
        src: "/case-studies/screenshots/reqstudio-project-briefs/03-dashboard.jpg",
        alt: "ReqStudio feature grid covering guided sections, readiness score, search and reports",
        caption: "Everything a brief needs — guided sections, a meaningful readiness score, search, filter and a report to hand over.",
      },
    ],
  },
  {
    slug: "curo-bookmark-manager",
    title: "Curo — Local-First Bookmark Manager",
    category: "Side Projects",
    subcategory: "Tools",
    industry: "Productivity / Browser Tools",
    role: "Designer & Builder",
    timeline: "Jul – Aug 2026",
    icon: Bookmark,
    description: "A local-first bookmark manager that imports your browser's bookmarks, merges duplicates and dead links, and organizes what's left into a searchable library with its own health score — no account, no server.",
    impact: "Replaced an unsearchable bookmarks bar with a self-auditing library that scores its own health and tells you exactly what to fix.",
    tags: ["Productivity", "Privacy-first"],
    liveUrl: "https://getcuro.vercel.app/",
    stack: ["React", "Vite", "TypeScript", "Tailwind CSS", "shadcn/ui", "TanStack Table", "Dexie (IndexedDB)", "Fuse.js", "Zustand", "React Hook Form", "Zod", "Recharts", "Vitest", "Playwright", "Claude Code", "Vercel"],
    context:
      "Bookmarks accumulate for years across every browser a person has used, and most managers only ever add to that pile — they don't audit it. Curo set out to treat an unmanaged bookmarks bar as a data-quality problem: duplicates, dead folders and links nobody will ever find again, entirely inside the browser with no account and no server.",
    challenge:
      "The product needed to take a raw HTML bookmarks export from any browser and turn it into something a person could trust — deduplicated, organized and scored — without ever sending that browsing history anywhere, which ruled out any server-side processing or account system.",
    research: {
      methods: ["Competitive audit of bookmark managers and read-later tools", "Import-format research across Chrome, Firefox, Safari and Edge", "Iterative testing of fuzzy duplicate-matching thresholds"],
      summary:
        "Looked at how existing bookmark managers handle duplicates and found most only catch exact-URL matches — near-duplicates, like the same article with different tracking params, went untouched, which is why fuzzy grouping became the core of the product rather than a secondary feature.",
    },
    insights: [
      {
        title: "A pile of bookmarks isn't a library — it's an unaudited data set",
        description:
          "Users didn't need another place to save links; they needed something to tell them what was wrong with the links they'd already saved, which reframed the product from a save-tool to an audit-tool.",
      },
      {
        title: "Exact-match duplicate detection catches maybe half the problem",
        description:
          "Near-duplicates — the same article with different query params, or both the AMP and canonical URL bookmarked — needed fuzzy title and URL matching to actually surface, not just exact comparisons.",
      },
      {
        title: "A single health score is what makes 'good enough' visible",
        description:
          "Nobody was going to manually audit two thousand bookmarks; a configurable, weighted score across duplicates, organization, tags and freshness gave people a number to chase instead of an infinite backlog.",
      },
    ],
    designStrategy: [
      {
        heading: "Start from an import, not an empty state",
        body: "Built the first-run experience around dragging in an existing HTML bookmarks export, with a live preview of what will be added, so the product proves its value against a person's real, messy library on the first screen.",
      },
      {
        heading: "Separate detection from resolution",
        body: "Split duplicate handling into a detection pass — exact-URL and fuzzy-title grouping — and a resolution step, so bulk cleanup never silently merges or deletes anything without an explicit choice.",
      },
      {
        heading: "Make the score explain itself",
        body: "Broke the Knowledge Health Score into five weighted, individually adjustable factors — duplicate-free, organized, tagged, well-labeled, fresh — each with its own explanation of what's dragging it down.",
      },
      {
        heading: "Treat local storage as the entire architecture",
        body: "Designed every interaction — search, tagging, collections, export — around IndexedDB as the only datastore, which meant designing for what happens when a user clears their browser data, not just the happy path.",
      },
      {
        heading: "Build solo, with AI as the engineering partner",
        body: "Designed and built end-to-end using Claude Code as a development partner — from the import pipeline to the scoring engine — without a dedicated engineering team, while keeping every architectural and UX decision in my hands.",
      },
    ],
    solution: {
      summary:
        "A local-first bookmark manager that imports any browser's bookmarks export, detects exact and fuzzy duplicates, flags organizational gaps, and scores the whole library on a configurable Knowledge Health Score — entirely client-side.",
      highlights: [
        "HTML bookmarks import from Chrome, Firefox, Safari or Edge with a live preview before anything is written",
        "Exact-URL and fuzzy near-duplicate detection with one-click bulk merge",
        "Cleanup Engine flagging missing metadata, empty folders and broken hierarchies",
        "Configurable Knowledge Health Score across duplicate-free, organized, tagged, well-labeled and fresh",
        "Custom and automatic collections, fuzzy search, and export to HTML, CSV, JSON or Markdown",
      ],
    },
    designSystemThinking: [
      {
        label: "Components",
        description: "A reusable score-bar component (metric, weight, explanation) shared between the Dashboard summary and the full Health report.",
      },
      {
        label: "Tokens",
        description: "A single accent-driven progress scale used consistently across health scores, duplicate groups and growth charts.",
      },
      {
        label: "Patterns",
        description: "A detect-then-resolve pattern — grouped candidates with a clear default selection — reused across Duplicates and Cleanup.",
      },
      {
        label: "Governance",
        description: "Fully client-side storage in IndexedDB — bookmarks and browsing history never leave the device, by architecture rather than policy.",
      },
    ],
    outcome:
      "Curo shipped as a genuinely free, account-less alternative to bookmark managers that ask for an email address before doing anything — turning an unmanaged bookmarks bar into a searchable, self-scoring library without a single byte leaving the browser.",
    metrics: [
      { value: "9", label: "Built-in tools" },
      { value: "4", label: "Export formats" },
      { value: "0", label: "Accounts or servers required" },
    ],
    reflection:
      "The hardest design problem wasn't the interface — it was deciding what 'good' looks like for a library nobody had audited before. The five-factor health score took several iterations before it stopped feeling arbitrary and started feeling like something a person would trust enough to act on.",
    gallery: [
      {
        src: "/case-studies/screenshots/curo-bookmark-manager/01-hero.jpg",
        alt: "Curo landing page hero",
        caption: "The live product at getcuro.vercel.app.",
      },
      {
        src: "/case-studies/screenshots/curo-bookmark-manager/02-dashboard.jpg",
        alt: "Curo bookmarks view showing a searchable table of saved links",
        caption: "Every bookmark in one searchable table — search, filter and manage the whole library.",
      },
      {
        src: "/case-studies/screenshots/curo-bookmark-manager/03-health-score.jpg",
        alt: "Curo feature grid covering fuzzy search, duplicate detection, Cleanup Engine and Knowledge Health Score",
        caption: "Fuzzy search, duplicate detection, the Cleanup Engine and a Knowledge Health Score — what a library needs, nothing more.",
      },
    ],
  },
  {
    slug: "localens-localization-qa",
    title: "LocaLens — Localization QA Tool",
    category: "Side Projects",
    subcategory: "Applications",
    hidden: true,
    industry: "Localization / QA Tools",
    role: "Designer & Builder",
    timeline: "Jun – Jul 2026",
    icon: Languages,
    description: "A tool that measures how much translated UI text grows and flags exactly which strings will break their layout, before a translation ships.",
    impact: "Replaced manual, after-the-fact localization QA with an upfront layout-risk check that catches overflow before it reaches production.",
    tags: ["Localization", "Accessibility"],
    liveUrl: "https://localensapp.vercel.app/",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "shadcn/ui", "Supabase", "Tesseract.js", "Fabric.js", "TanStack Table", "Zustand", "React Hook Form", "Zod", "Recharts", "React-PDF", "Claude Code", "Vercel"],
    context:
      "Most translation tools stop at the text — they translate a string but say nothing about whether the translated version still fits the button, label or card it was designed for. Teams typically only discover layout breakage after a translated build ships. LocaLens set out to catch that earlier, from a screenshot alone.",
    challenge:
      "The product needed to go from a UI screenshot to a reliable overflow risk assessment — extracting text, translating it, and measuring whether the result still fits its original container — without requiring access to the actual codebase or design file.",
    research: {
      methods: ["Domain research into text expansion by language", "Competitive audit of translation and localization tools", "Iterative testing of OCR extraction accuracy"],
      summary:
        "Researched how much text length typically expands or contracts across common target languages — German and Finnish tend to expand, Japanese and Chinese often contract — and used that as the baseline for what counts as a meaningful overflow risk versus normal variation.",
    },
    insights: [
      {
        title: "Translation length, not translation quality, breaks layouts",
        description:
          "A perfectly accurate translation can still break a UI if it's 40% longer than the source string — length risk and translation quality are separate problems that most tools conflate.",
      },
      {
        title: "OCR position data is what makes the check useful",
        description:
          "Extracting the text alone isn't enough — knowing where each text block sits and how wide its container is is what turns a translation into an actual overflow measurement.",
      },
      {
        title: "Privacy was a precondition, not a feature",
        description:
          "Teams testing pre-release UI screenshots won't upload them to a third-party server — client-side OCR was the only way to make the tool usable for real, unreleased work.",
      },
    ],
    designStrategy: [
      {
        heading: "Start from a screenshot, not a codebase",
        body: "Built the tool around OCR extraction from a UI screenshot, so it works on any interface — shipped or in-progress — without needing design file or code access.",
      },
      {
        heading: "Measure expansion, not just translate",
        body: "Calculated a character-expansion percentage per text block and compared rendered width against the original container, turning 'is this translated' into 'does this still fit.'",
      },
      {
        heading: "Flag risk in three tiers",
        body: "Colour-coded every text block as Safe, Review or High-risk, so a team can triage a screen with dozens of strings in seconds instead of reading every translation.",
      },
      {
        heading: "Keep it client-side",
        body: "Ran OCR entirely in the browser so screenshots of unreleased UI never leave the user's machine, making the tool safe to use on pre-launch work.",
      },
      {
        heading: "Build solo, with AI as the engineering partner",
        body: "Designed and built end-to-end using Claude Code as a development partner — from the OCR extraction pipeline to the risk-scoring logic — without a dedicated engineering team, while keeping every architectural and UX decision in my hands.",
      },
    ],
    solution: {
      summary:
        "A client-side localization QA tool that extracts text from a UI screenshot via OCR, translates it into 10 languages, and flags exactly which strings risk breaking their original layout.",
      highlights: [
        "OCR extraction of text blocks with position data from PNG, JPG or WEBP screenshots",
        "Translation into 10 languages including French, German, Japanese and Arabic",
        "Character-expansion and container-overflow risk scoring per text block",
        "Side-by-side visual comparison with zoom and pan, exportable as PNG, PDF, CSV, XLSX or JSON",
      ],
    },
    designSystemThinking: [
      {
        label: "Components",
        description: "A reusable risk-badge component (Safe / Review / High-risk) applied consistently across the comparison view and exported reports.",
      },
      {
        label: "Tokens",
        description: "A three-tier risk colour scale shared between the live comparison view and every export format.",
      },
      {
        label: "Patterns",
        description: "A side-by-side comparison pattern with synchronized zoom and pan across source and translated versions.",
      },
      {
        label: "Governance",
        description: "Fully client-side processing — screenshots and extracted text never leave the browser, by design rather than by policy.",
      },
    ],
    outcome:
      "LocaLens shipped as a working QA step most localization workflows skip entirely, turning 'ship the translation and see what breaks' into a check a team can run before release.",
    metrics: [
      { value: "10", label: "Languages supported" },
      { value: "3", label: "Risk tiers: Safe, Review, High-risk" },
      { value: "100%", label: "Client-side — no server upload" },
    ],
    reflection:
      "This was the clearest case of a tool needing a genuinely different data model than I expected going in — I started thinking of it as a translation tool and only later realised the actual product was a measurement tool that happens to use translation as an input.",
    gallery: [
      {
        src: "/case-studies/screenshots/localens-localization-qa/01-hero.jpg",
        alt: "LocaLens landing page hero",
        caption: "The live product at localensapp.vercel.app.",
      },
      {
        src: "/case-studies/screenshots/localens-localization-qa/02-features.jpg",
        alt: "LocaLens feature grid showing OCR extraction, translation and export options",
        caption: "Core capabilities — OCR extraction, translation, side-by-side compare and multi-format export.",
      },
      {
        src: "/case-studies/screenshots/localens-localization-qa/03-risk-preview.jpg",
        alt: "LocaLens risk preview card showing Safe, Review and High-risk counts",
        caption: "The risk-scoring output a team actually sees — safe, review and high-risk blocks for a screenshot.",
      },
    ],
  },
  {
    slug: "uxledger-ux-debt-tracker",
    title: "UXLedger — UX Debt Register",
    category: "Side Projects",
    subcategory: "Applications",
    industry: "Design Tools / Product Management",
    role: "Designer & Builder",
    timeline: "Apr – May 2026",
    icon: ListChecks,
    description: "A living register for tracking UX debt — usability, accessibility and content issues — instead of letting them scatter across spreadsheets and get ignored.",
    impact: "Turned ad-hoc UX issue tracking into a scored, trackable register that teams can use to prioritise fixes and prove improvement over time.",
    tags: ["Design Tools", "Product Management"],
    liveUrl: "https://uxledger.vercel.app/",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "shadcn/ui", "Supabase", "TanStack Table", "Tiptap", "Recharts", "Zustand", "React Hook Form", "Zod", "ExcelJS", "Claude Code", "Vercel"],
    context:
      "UX debt — the small usability, accessibility and content issues that pile up in a product — usually lives in scattered spreadsheets, sticky notes or Slack threads. It rarely gets prioritised against feature work because there's no shared, visible record of how much of it exists or how severe it is. UXLedger set out to give that debt the same visibility a bug tracker gives engineering debt.",
    challenge:
      "The product needed to make UX debt feel measurable and prioritisable — not just a list — while staying lightweight enough that logging an issue takes seconds, not a form-filling exercise. It also needed to speak to two audiences: designers logging issues day-to-day, and stakeholders who only look at the dashboard.",
    research: {
      methods: ["Competitive audit of bug and issue trackers", "Domain research into UX debt as a concept", "Iterative prototyping of the scoring model"],
      summary:
        "Studied how engineering teams track technical debt and bugs, and adapted that model — severity, status, ownership — to the specific shape of UX issues, which don't always map cleanly onto a bug tracker's fields.",
    },
    insights: [
      {
        title: "A health score makes debt legible to non-designers",
        description: "A single 0–100 score, colour-coded by severity, gives stakeholders a number to track without needing to read every logged issue.",
      },
      {
        title: "Logging friction kills adoption faster than anything else",
        description: "If capturing a UX issue takes longer than noticing it, it never gets logged — the entry flow had to be closer to a quick note than a bug report form.",
      },
      {
        title: "Trends matter more than snapshots",
        description: "A single health score answers 'how bad is it now' — a 30-day trend answers the more useful question, 'is it getting better.'",
      },
    ],
    designStrategy: [
      {
        heading: "Borrow the bug-tracker mental model",
        body: "Structured debt items around severity, status, category and ownership — fields designers and engineers already understand from issue trackers.",
      },
      {
        heading: "Score for stakeholders, log for designers",
        body: "Built a weighted 0–100 health score as the stakeholder-facing summary, while keeping the underlying logging flow fast and low-friction for designers.",
      },
      {
        heading: "Make every project its own register",
        body: "Supported multiple projects with custom colour coding and row-level data isolation, so a register never mixes debt across unrelated products.",
      },
      {
        heading: "Design for the export, not just the dashboard",
        body: "Built CSV and Excel export from the start, since most stakeholder conversations about UX debt still happen in a roadmap doc or a review deck, not inside the tool.",
      },
      {
        heading: "Let AI own the scaffolding, not the scoring model",
        body: "Built the register and dashboard with Claude Code as a development partner, but treated the weighted health-score logic as a design decision I owned directly — AI accelerated the build, not the judgement calls that made the score trustworthy.",
      },
    ],
    solution: {
      summary:
        "A UX debt register combining fast issue logging with a scored, trend-tracked dashboard, so usability and accessibility issues get the same visibility as engineering bugs.",
      highlights: [
        "A full debt register with severity, status, category and ownership fields",
        "A weighted 0–100 health score, colour-coded and tracked over a 30-day trend",
        "Rich-text descriptions, file attachments and threaded comments per issue",
        "CSV and Excel export for roadmap and stakeholder reviews",
      ],
    },
    designSystemThinking: [
      {
        label: "Components",
        description: "A reusable issue-card and register-row component shared between the logging flow and the dashboard views.",
      },
      {
        label: "Tokens",
        description: "A severity colour scale applied consistently across the register, the health score and the trend chart.",
      },
      {
        label: "Patterns",
        description: "A filter-sort-search pattern that works identically across every project's register, so switching projects doesn't mean relearning the tool.",
      },
      {
        label: "Governance",
        description: "Row-level security isolating each project's data per account, with an audit trail on every comment and status change.",
      },
    ],
    outcome:
      "UXLedger shipped as a working register that replaces the spreadsheet-and-sticky-note approach most teams default to for tracking UX debt, with a health score that makes the backlog visible to people who never open the tool.",
    metrics: [
      { value: "0–100", label: "Weighted health score" },
      { value: "30-day", label: "Trend visualisation" },
      { value: "2", label: "Export formats: CSV & Excel" },
    ],
    reflection:
      "The hardest part wasn't the register — it was the scoring model. A health score is only useful if people trust the number, which meant the weighting had to be transparent enough that a sceptical stakeholder could see why a 62 wasn't just made up.",
    gallery: [
      {
        src: "/case-studies/screenshots/uxledger-ux-debt-tracker/01-hero.jpg",
        alt: "UXLedger landing page hero",
        caption: "The live product at uxledger.vercel.app.",
      },
      {
        src: "/case-studies/screenshots/uxledger-ux-debt-tracker/02-features.jpg",
        alt: "UXLedger feature grid showing debt register, health score and dashboards",
        caption: "The full register — debt logging, health score, dashboards and export in one tool.",
      },
      {
        src: "/case-studies/screenshots/uxledger-ux-debt-tracker/03-health-score.jpg",
        alt: "UXLedger debt register preview with severity and status tags",
        caption: "The debt register — severity, status and ownership in a living list rather than a spreadsheet.",
      },
    ],
  },
  {
    slug: "uxbeacon-ux-audit-tool",
    title: "UXBeacon — Automated UX Audit Tool",
    category: "Side Projects",
    subcategory: "Tools",
    industry: "Design Tools / Web Analysis",
    role: "Designer & Builder",
    timeline: "Mar 2026",
    icon: Gauge,
    description: "A free, no-login tool that scores any public website's UX across heuristics, accessibility, content and UX-law compliance in seconds.",
    impact: "Replaced black-box AI audit scores with a transparent, rule-based UX health score anyone can inspect and reproduce.",
    tags: ["Design Tools", "Accessibility"],
    liveUrl: "https://uxbeacon.vercel.app/",
    stack: ["Next.js", "NestJS", "TypeScript", "Turborepo", "Tailwind CSS", "shadcn/ui", "TanStack Query", "Zustand", "Recharts", "axe-core", "Playwright", "Tesseract.js", "Render", "Claude Code", "Vercel"],
    context:
      "Most quick UX-audit tools either require a login and a sales conversation, or they return an AI-generated score with no visibility into how it was calculated. UXBeacon set out to be the opposite: free, instant, and built entirely on rules a designer could actually inspect and argue with.",
    challenge:
      "The product needed to analyse a real website — crawling multiple pages — and turn that into a single trustworthy score, fast enough to feel instant, without hiding behind an opaque AI model or a sign-up wall.",
    research: {
      methods: ["Review of established UX heuristics and laws (Nielsen, Hick's, Fitts's, Miller's)", "Accessibility standards research (WCAG 2.2, axe-core)", "Competitive audit of existing AI-based audit tools"],
      summary:
        "Grounded every scoring engine in an established, citable framework — Nielsen's heuristics, WCAG 2.2, classic UX laws — specifically so the tool's output could be traced back to a rule, not a black-box model's opinion.",
    },
    insights: [
      {
        title: "Designers don't trust scores they can't trace",
        description: "A score is only useful if you can ask 'why' and get a concrete rule as the answer — deterministic, rule-based scoring builds more trust than a higher-sounding AI score.",
      },
      {
        title: "No login is a feature, not a compromise",
        description: "Removing the sign-up step wasn't just about lower friction — it changed how the tool got used, as a quick sanity-check rather than a formal audit process.",
      },
      {
        title: "One score isn't enough, but five is too many to act on",
        description: "A single composite score is useful for a first read, but only broken into heuristics, accessibility, content and UX-law categories does it tell you where to actually start fixing.",
      },
    ],
    designStrategy: [
      {
        heading: "Build on citable rules, not a model",
        body: "Implemented each analysis engine — heuristics, accessibility, content, UX laws — as a deterministic rule set that produces the same score for the same input every time.",
      },
      {
        heading: "Remove every barrier to a first scan",
        body: "Required no account and no setup — just a URL — so trying the tool costs nothing more than typing a website address.",
      },
      {
        heading: "Score in layers",
        body: "Combined five category scores into one weighted A–F health score, so the tool answers both 'how good is this site' and 'good at what, specifically.'",
      },
      {
        heading: "Make results portable",
        body: "Built PDF, CSV and JSON export from the start, since a UX audit is rarely useful only inside the tool that generated it.",
      },
      {
        heading: "Direct AI at the build, not the judgement",
        body: "Used Claude Code as a development partner to implement six parallel analysis engines and a full crawler, while every rule the engines score against was specified and reviewed by hand — deterministic scoring depends on it.",
      },
    ],
    solution: {
      summary:
        "A free, login-free UX audit tool that crawls up to 25 pages of a site and runs six deterministic analysis engines in parallel, producing a transparent, exportable health score.",
      highlights: [
        "Six analysis engines: heuristics, accessibility, content, UX laws, health score, exports",
        "Deterministic, rule-based scoring — reproducible and inspectable, not AI-generated",
        "Crawls up to 25 pages per site, running all engines in parallel",
        "PDF, CSV and JSON export for sharing results with a team",
      ],
    },
    designSystemThinking: [
      {
        label: "Components",
        description: "A shared score-card component reused across all six engines and the composite health-score summary.",
      },
      {
        label: "Tokens",
        description: "An A–F grading scale with consistent colour coding applied across every category and the composite score.",
      },
      {
        label: "Patterns",
        description: "A crawl-then-score pattern that runs all six engines in parallel against the same page set, rather than sequential single-page checks.",
      },
      {
        label: "Governance",
        description: "Every score traces back to a specific, inspectable rule — no engine outputs a number without a documented reason.",
      },
    ],
    outcome:
      "UXBeacon shipped as a free, instant alternative to sales-gated audit tools, giving any designer or developer a reproducible UX health score for a site in seconds.",
    metrics: [
      { value: "6", label: "Parallel analysis engines" },
      { value: "25", label: "Pages crawled per scan" },
      { value: "0", label: "Login required" },
    ],
    reflection:
      "Choosing deterministic rules over an AI model was the harder, slower path to build — every rule had to be defined and justified by hand. But it's also the reason someone can actually trust and act on the score, which was the entire point of the tool.",
    gallery: [
      {
        src: "/case-studies/screenshots/uxbeacon-ux-audit-tool/01-hero.jpg",
        alt: "UXBeacon landing page hero with URL input",
        caption: "The live product at uxbeacon.vercel.app.",
      },
      {
        src: "/case-studies/screenshots/uxbeacon-ux-audit-tool/02-engines.jpg",
        alt: "UXBeacon six analysis engines grid",
        caption: "The six parallel engines behind every scan — heuristics, accessibility, content, UX laws and more.",
      },
      {
        src: "/case-studies/screenshots/uxbeacon-ux-audit-tool/03-score-card.jpg",
        alt: "UXBeacon score card showing an A grade with category breakdown",
        caption: "A sample scan result — an A–F grade with a transparent, per-category breakdown.",
      },
    ],
  },
  {
    slug: "assessly-online-exams",
    title: "Assessly — Online Examination Platform",
    category: "Side Projects",
    subcategory: "Applications",
    industry: "EdTech",
    role: "Designer & Builder",
    timeline: "Feb 2026",
    icon: ClipboardCheck,
    description: "An exam platform that lets teachers create, share and auto-grade tests without the administrative busywork.",
    impact: "Replaced manual test administration with an invite-code flow and instant MCQ grading, cutting setup and grading friction to near zero.",
    tags: ["EdTech", "Product Design"],
    liveUrl: "https://assesslyapp.vercel.app/",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "shadcn/ui", "Supabase", "dnd kit", "Zustand", "React Hook Form", "Zod", "Playwright", "Claude Code", "Vercel"],
    context:
      "Teachers running tests in a classroom or remote setting typically juggle spreadsheets for rosters, paper or PDF exports for grading, and no easy way to see who has actually attempted a test. Assessly set out to replace that patchwork with a single, lightweight platform built around how a teacher actually runs a test day.",
    challenge:
      "The core tension was keeping setup effortless for teachers while keeping access frictionless for students, without requiring every student to create an account. Grading also needed to feel instant for objective questions while still leaving room for manual judgement on written answers.",
    research: {
      methods: ["Competitive audit of existing exam tools", "Workflow mapping for a typical test cycle", "Iterative prototyping"],
      summary:
        "Mapped the end-to-end lifecycle of a classroom test — creation, distribution, attempt, grading, review — and audited existing tools to find where they added friction teachers didn't need, like mandatory student sign-up before a test even started.",
    },
    insights: [
      {
        title: "Sign-up was the single biggest drop-off risk",
        description: "Requiring students to register before taking a test added friction at exactly the moment engagement mattered most — an invite code removed that step entirely.",
      },
      {
        title: "Grading needed two speeds",
        description: "Multiple-choice and short-answer questions can be scored the instant a student submits; long-answer questions need a teacher's judgement — the product had to support both without making either feel like an afterthought.",
      },
      {
        title: "Teachers and students needed different dashboards, not different apps",
        description: "The same underlying data — tests, attempts, results — needed to be scoped completely differently depending on who was looking at it.",
      },
    ],
    designStrategy: [
      {
        heading: "Design around the test lifecycle",
        body: "Structured the whole product around four stages — create, distribute, attempt, grade — so every screen maps to a moment a teacher actually experiences.",
      },
      {
        heading: "Remove sign-up from the critical path",
        body: "Replaced student registration with an 8-character invite code, so a class could start a test in seconds instead of managing a roster of accounts.",
      },
      {
        heading: "Grade what can be graded instantly",
        body: "Built automatic scoring for multiple-choice questions so results are ready the moment a student submits, while routing written answers to a clear manual review queue.",
      },
      {
        heading: "Scope every dashboard to its audience",
        body: "Gave teachers and students separate, purpose-built dashboards instead of one shared view with permission toggles, so neither audience sees controls that aren't theirs.",
      },
      {
        heading: "Ship the full stack solo, with AI as the build partner",
        body: "Used Claude Code as a development partner to take the invite-code auth flow and auto-grading logic from design to production, without a dedicated engineering team on the project.",
      },
    ],
    solution: {
      summary:
        "A lightweight exam platform where teachers create mixed-format tests and distribute them by invite code, with multiple-choice questions graded automatically and submissions organised clearly for manual review.",
      highlights: [
        "Invite-code access that skips student sign-up entirely",
        "Instant automated scoring for multiple-choice questions",
        "A submission tracker showing who's attempted, submitted, or still pending",
        "Separate role-scoped dashboards for teachers and students",
      ],
    },
    designSystemThinking: [
      {
        label: "Components",
        description: "A reusable set of question-builder components supporting multiple-choice, short-answer and long-answer formats in a single test.",
      },
      {
        label: "Tokens",
        description: "A consistent visual language for status — attempted, submitted, graded — reused across every dashboard and list view.",
      },
      {
        label: "Patterns",
        description: "An invite-code entry pattern that replaces traditional authentication for the student-facing side of the product.",
      },
      {
        label: "Governance",
        description: "A single source of truth for test state — draft, live, closed — that keeps teacher and student views from ever disagreeing.",
      },
    ],
    outcome:
      "Assessly shipped as a working platform that takes a teacher from writing a test to reviewing graded results without the spreadsheet-and-email workarounds most classrooms fall back on.",
    metrics: [
      { value: "3", label: "Question formats supported" },
      { value: "8-char", label: "Invite code, zero sign-up" },
      { value: "Instant", label: "MCQ grading" },
    ],
    reflection:
      "The biggest design decision wasn't a screen — it was deciding what not to require. Every piece of mandatory setup I removed, accounts, rosters, templates, made the product faster to trust on a first use.",
    gallery: [
      {
        src: "/case-studies/screenshots/assessly-online-exams/01-hero.jpg",
        alt: "Assessly landing page hero",
        caption: "The live product at assesslyapp.vercel.app.",
      },
      {
        src: "/case-studies/screenshots/assessly-online-exams/02-dashboard.jpg",
        alt: "Assessly teacher dashboard showing tests, students and pending review counts",
        caption: "The teacher dashboard — total tests, students and pending reviews at a glance.",
      },
      {
        src: "/case-studies/screenshots/assessly-online-exams/03-features.jpg",
        alt: "Assessly feature grid covering test building, invite codes and grading",
        caption: "Everything a classroom needs to run a test, from question to grade.",
      },
    ],
  },
  {
    slug: "sitenest-visual-sitemaps",
    title: "SiteNest — Visual Sitemap Builder",
    category: "Side Projects",
    subcategory: "Applications",
    industry: "Productivity / Design Tools",
    role: "Designer & Builder",
    timeline: "Jan 2026",
    icon: Network,
    description: "A visual, canvas-based tool for planning a site's structure — pages, links and wireframes — and testing the navigation before anything is built, without reaching for a slide deck.",
    impact: "Replaced static screenshots and slide decks with a living canvas that stays accurate as scope changes, then checks the navigation, lets a reviewer click through it and exports a PNG.",
    tags: ["Productivity", "Interaction Design"],
    liveUrl: "https://sitenestapp.vercel.app/",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Radix UI", "Supabase", "React Flow", "Dagre", "Framer Motion", "Zustand", "React Hook Form", "html-to-image", "Claude Code", "Vercel"],
    context:
      "Planning a site's structure usually ends up split across two disconnected tools — a diagramming tool for the sitemap and a slide deck or whiteboard for rough page layouts. Both go stale the moment scope changes. SiteNest set out to put structure and layout on the same canvas.",
    challenge:
      "The product needed to feel as fast and unstructured as a whiteboard while still producing something structured enough to export and hand off. It also had to work for both the big-picture view of the whole site and the detail view of one page's layout, without forcing a mode switch.",
    research: {
      methods: ["Competitive audit of diagramming and whiteboard tools", "Workflow mapping for site-planning sessions", "Iterative prototyping of canvas interaction"],
      summary:
        "Looked at how sitemaps actually get made in practice — usually starting from a blank page and growing organically — and audited existing diagramming tools to see where generic canvas tools broke down for this specific job.",
    },
    insights: [
      {
        title: "A blank canvas beats a template",
        description: "Templates assume a site structure before you know what you're planning — starting from nothing and letting structure emerge matched how sitemaps actually get built.",
      },
      {
        title: "Zoom is the real navigation model",
        description: "The same canvas needed to answer 'what does the whole site look like' and 'what does this one page look like' — infinite zoom did that better than switching views.",
      },
      {
        title: "A sitemap is a hypothesis to test",
        description: "A drawn structure only looks right. Letting a team check for unreachable pages, dead ends and buried pages, then click through it like a visitor, turns sign-off into a decision rather than a nod.",
      },
    ],
    designStrategy: [
      {
        heading: "Start from nothing",
        body: "Built an infinite canvas with no forced starting template, so a project begins exactly as empty as a new sitemap actually is.",
      },
      {
        heading: "Merge structure and layout",
        body: "Let pages carry both their position in the site structure and a rough wireframe of their layout, on the same canvas, instead of splitting them into separate tools.",
      },
      {
        heading: "Design for two zoom levels",
        body: "Made the canvas work equally well zoomed out for the full site structure and zoomed in for one page's wireframe blocks.",
      },
      {
        heading: "Make the sitemap testable",
        body: "Let any block link to any page, then derived Flow checks, a click-through Present mode and a read-only share link from that data, so a reviewer can test the structure without an account.",
      },
      {
        heading: "Treat AI as the pair, not the author",
        body: "Built the canvas, connection and wireframe-block logic with Claude Code as a development partner, while the interaction model itself — what infinite zoom needed to feel like — stayed a hands-on design call throughout.",
      },
    ],
    solution: {
      summary:
        "An infinite-canvas sitemap builder combining page structure, drag-to-link navigation and a library of wireframe blocks in one free tool, with flow analysis, a click-through preview and PNG export.",
      highlights: [
        "An infinite canvas for both site-wide structure and single-page layout",
        "55+ pre-built wireframe blocks in eight categories for fast page sketches",
        "Drag from any block to the page it opens, so navigation is drawn on the canvas",
        "Flow analysis that finds orphan pages, dead ends and pages buried too deep, with a plain-English reason for each",
        "Present mode and a read-only share link, so stakeholders can click through the plan without an account",
        "PNG export of the whole sitemap or a single page wireframe",
        "Light and dark themes that remember the user's preference",
      ],
    },
    designSystemThinking: [
      {
        label: "Components",
        description: "55+ wireframe blocks — heroes, forms, footers — built as reusable canvas primitives rather than one-off shapes.",
      },
      {
        label: "Tokens",
        description: "The Butter palette — pale butter surfaces with a single amber accent — in light and a warm-charcoal dark theme, applied consistently across canvas and panels.",
      },
      {
        label: "Patterns",
        description: "A block-to-page link pattern that doubles as navigation mapping and user-flow documentation, and feeds the Flow checks and Present mode.",
      },
      {
        label: "Governance",
        description: "Row-level data isolation per project, so every sitemap is private to its owner by default, and sharing is an explicit read-only link.",
      },
    ],
    outcome:
      "SiteNest shipped as a working alternative to the slide-deck-and-whiteboard combination most teams default to, with structure and layout on one canvas that can be tested, shared as a read-only link and exported.",
    metrics: [
      { value: "∞", label: "Canvas — no size limit" },
      { value: "55+", label: "Wireframe blocks" },
      { value: "5", label: "Navigation problems Flow flags" },
    ],
    reflection:
      "The temptation with a canvas tool is to add every feature a generic diagramming tool has. Staying narrowly focused on 'this is for planning a site' — not flowcharts, not org charts — is what kept the interaction model simple enough to actually feel fast.",
    gallery: [
      {
        src: "/case-studies/screenshots/sitenest-visual-sitemaps/01-hero.jpg",
        alt: "SiteNest landing page hero",
        caption: "The live product at sitenestapp.vercel.app.",
      },
      {
        src: "/case-studies/screenshots/sitenest-visual-sitemaps/02-canvas.jpg",
        alt: "SiteNest canvas editor showing a connected page structure with a properties panel",
        caption: "The canvas itself — connected pages, an editable structure, and a live properties panel.",
      },
      {
        src: "/case-studies/screenshots/sitenest-visual-sitemaps/03-how-it-works.jpg",
        alt: "SiteNest how-it-works steps and slide-deck comparison",
        caption: "From blank canvas to a tested, shareable plan in four steps.",
      },
    ],
  },
  {
    slug: "tynovo-brand-typography-studio",
    title: "Tynovo — Brand Typography & Typeface Studio",
    category: "Side Projects",
    subcategory: "Tools",
    industry: "Design Tools / Typography",
    role: "Designer & Builder",
    timeline: "Oct 2026",
    icon: Type,
    description: "A free, in-browser studio for building a brand's typography system and generating an original display typeface, with no account required.",
    impact: "Joined two normally separate jobs — choosing a brand's fonts and drawing its own — into one saved project, and labelled every capability with an honest status.",
    tags: ["Design Tools", "Typography"],
    liveUrl: "https://gettynovo.vercel.app/",
    stack: ["React", "Vite", "TypeScript", "Tailwind CSS", "React Router", "IndexedDB", "Zod", "Fontsource", "Vitest", "Playwright", "Claude Code", "Vercel"],
    context:
      "Brand typography usually lives in scattered places: a font picker here, a type-scale calculator there, a spec document somewhere else — and designing an original typeface is a separate specialist toolchain entirely. Tynovo set out to put the typography system and a custom display font in one studio that runs free in the browser.",
    challenge:
      "The product had to cover two very different modes — deciding which licensed fonts a brand uses and at what sizes, and procedurally generating a real typeface — inside one project, while being truthful about an early engine that supports Latin ASCII only and a catalog that is deliberately small.",
    research: {
      methods: ["Review of how brand typography specs are structured (roles, pairings, type scales)", "Font licensing and source research for the built-in catalog", "Scope study of what a procedural glyph engine can credibly produce"],
      summary:
        "Mapped the end-to-end job of a brand typographer — direction, fonts, roles, scale, preview, checks, export — and used it to define a single numbered workflow, then sized the typeface generator to what it could genuinely deliver rather than to the ideal.",
    },
    insights: [
      {
        title: "Typography decisions only make sense in context",
        description: "A font choice is hard to judge in a picker. Previewing the system on a website, an editorial page, a product screen, a poster and a printed page, in light and dark, makes the trade-offs visible.",
      },
      {
        title: "Licensing is part of the design decision",
        description: "Designers pick fonts they then can't legally ship. Keeping a licence note and source for every font in the catalog turns licensing from an afterthought into part of the choice.",
      },
      {
        title: "Early software earns trust by naming its limits",
        description: "Marking each feature as Available now or Early version, and stating the Latin-only, ASCII-only limits up front, sets expectations better than a polished claim that later breaks.",
      },
    ],
    designStrategy: [
      {
        heading: "One project, two modes",
        body: "Made the Brand Typography System and the Custom Typeface Creator edit the same saved project, so a generated typeface can be assigned to a display, heading, body or interface role and flow straight into previews and exports.",
      },
      {
        heading: "A workflow that stays in view",
        body: "Put a numbered step bar on every screen — brand direction, fonts, roles, scale, typeface, preview, checks, export — each with its own state, so progress and the next step are always visible.",
      },
      {
        heading: "Show real output, early and often",
        body: "Opened the landing page with a live generator: change family, stroke thickness and width and every glyph redraws, so the core idea is understood before any sign-up would have been.",
      },
      {
        heading: "Explain every refusal with numbers",
        body: "When a generated typeface lacks the characters or readability for a role, the tool says why with the underlying numbers rather than silently allowing or blocking the assignment.",
      },
      {
        heading: "Keep the work portable and the entry free",
        body: "Required no account, stored projects in the browser, and protected export, import and recovery from any future plan restriction so a project is never held hostage.",
      },
    ],
    solution: {
      summary:
        "A free, account-free studio that takes a brand from direction to specification, and optionally to its own typeface, in one project — with real TrueType, OpenType, WOFF and WOFF2 files at the end.",
      highlights: [
        "Brand typography system: brand direction, a 52-font licensed catalog, roles and pairing, and a fluid type scale",
        "Procedural typeface generator: three construction families drawing all 95 printable ASCII characters",
        "Glyph editor for points and quadratic curves, plus seeded variations, restore points and quality checks",
        "Previews across website, editorial, product screen, poster and print layouts in light and dark",
        "Export of specification, CSS, tokens, HTML and PDF specimens, a licence manifest and font files",
      ],
    },
    designSystemThinking: [
      {
        label: "Components",
        description: "A reusable status badge — Available now or Early version — applied to every feature and workflow step, plus a shared step-bar component present on every screen.",
      },
      {
        label: "Tokens",
        description: "A fluid type scale defined by a base size and ratio, exported as design tokens and CSS so the studio's output drops directly into a codebase.",
      },
      {
        label: "Patterns",
        description: "A read-only sample project that can be duplicated into an editable copy, so newcomers learn by exploring a complete example rather than a blank canvas.",
      },
      {
        label: "Governance",
        description: "A licence note kept for every font and a manifest exported with the project, so what a brand is allowed to ship is documented alongside what it chose.",
      },
    ],
    outcome:
      "Tynovo shipped as a free, in-browser studio that carries a brand from typographic direction to exportable specification and font files, with its limits stated plainly.",
    metrics: [
      { value: "52", label: "Licensed fonts in the catalog" },
      { value: "95", label: "ASCII glyphs per generated typeface" },
      { value: "0", label: "Accounts required" },
    ],
    reflection:
      "Labelling features as early was uncomfortable for a product page, but it forced sharper scoping — every claim on the page had to match what the tool could actually do. Next steps are broader character coverage beyond Latin ASCII and a larger font catalog.",
    gallery: [
      {
        src: "/case-studies/screenshots/tynovo-brand-typography-studio/01-hero.jpg",
        alt: "Tynovo landing page with a live typeface generator",
        caption: "The live product at gettynovo.vercel.app — a working generator right in the hero.",
      },
      {
        src: "/case-studies/screenshots/tynovo-brand-typography-studio/02-sample-project.jpg",
        alt: "Tynovo read-only sample project showing the brand workflow",
        caption: "The read-only sample project: one saved project with an eight-step brand workflow.",
      },
      {
        src: "/case-studies/screenshots/tynovo-brand-typography-studio/03-what-works-today.jpg",
        alt: "Tynovo What you can do today list with status badges",
        caption: "Every capability carries an honest status — Available now or Early version.",
      },
    ],
  },
  {
    slug: "ordo-product-roadmaps",
    title: "Ordo — Product Roadmap Planner",
    category: "Side Projects",
    subcategory: "Tools",
    industry: "Product Management / Planning Tools",
    role: "Designer & Builder",
    timeline: "Nov 2026",
    icon: Route,
    description: "A free, in-browser roadmap planner that takes a product from objective to initiative to feature, scores priorities, and shows the same plan as now-next-later, a timeline or a board.",
    impact: "Replaced framework-heavy product management software with one set of records and three views that always agree, and stated plainly what it does not do.",
    tags: ["Product Management", "Privacy-first"],
    liveUrl: "https://goordo.vercel.app/",
    stack: ["React", "Vite", "TypeScript", "Tailwind CSS", "Radix UI", "React Router", "Zustand", "Dexie (IndexedDB)", "dnd kit", "Zod", "Vitest", "Playwright", "Claude Code", "Vercel"],
    context:
      "Small teams and solo founders usually plan in a spreadsheet, a slide or a heavyweight product management suite built for larger organisations. The first is hard to keep consistent, the last asks for accounts, set-up and a framework before anything useful appears. Ordo set out to be the lightest credible way to decide what comes next and explain why.",
    challenge:
      "The product had to give a roadmap real structure — objectives, initiatives, features and scoring — without the complexity people were trying to escape, and without promising dates, collaboration or integrations it does not have.",
    research: {
      methods: ["Review of how solo founders, freelancers and small teams currently plan and present roadmaps", "Competitive audit of product management and roadmap tools", "Study of the common roadmap formats: now-next-later, timeline and status board"],
      summary:
        "Found that people rarely need a different plan for each audience — they need one plan shown in different ways. That became the core model: items stored once, with every view as a different lens on the same records.",
    },
    insights: [
      {
        title: "A roadmap should show its reasoning, not only its output",
        description: "Linking every feature to an initiative and every initiative to an objective gives a clear line from why to what, so a plan can be defended in a conversation and not merely displayed.",
      },
      {
        title: "Dates make early plans dishonest",
        description: "For early products, committing to dates invites false precision. Now, next and later groups work by when it will be tackled, with a timeline available only when something truly has to land by a date.",
      },
      {
        title: "Scoring works when it is quick",
        description: "Impact, confidence and effort on a one-to-five scale takes a minute per item and is still enough to argue from. A heavier model would simply not get used.",
      },
    ],
    designStrategy: [
      {
        heading: "Store the plan once, show it three ways",
        body: "Kept objectives, initiatives and features as a single set of records and rendered now-next-later, timeline and board from them, so a change made in one view is reflected in all of them.",
      },
      {
        heading: "Start from a template, never from a blank screen",
        body: "Offered six complete starter plans — startup MVP, SaaS, quarterly, feature development, redesign and solo founder — each with objectives, initiatives, features and milestones. Using one makes a copy and leaves the original unchanged.",
      },
      {
        heading: "Show a real screen before asking for anything",
        body: "Led the landing page with a real product screen and an explorable example, so the value is visible before any commitment, with the promise of no account stated directly under the main action.",
      },
      {
        heading: "Keep data on the device, and say so",
        body: "Stored everything in the browser, explained where data lives and what clearing it does, and made a full backup file the way to move or share a plan, since there is no sync.",
      },
      {
        heading: "Name what it does not do",
        body: "Wrote a plain statement of scope into the page: not a task tracker, time tracker or scheduler, no integrations and no AI. The limits are part of the interface copy.",
      },
    ],
    solution: {
      summary:
        "A free, account-free planner that carries a product from objective to initiative to feature, scores each item, and presents the plan in whichever of three views suits the audience.",
      highlights: [
        "Objectives, initiatives and features linked into a clear line from why to what",
        "Impact, confidence and effort scoring on a one-to-five scale",
        "Now-next-later, timeline with milestones and status board views over the same records",
        "Drag and drop with undo, dependencies between items, and six ready-made starter templates",
        "Export as image, PDF, spreadsheet or JSON, with import and restore from a single backup file",
        "Data stored in the browser, with nothing uploaded",
      ],
    },
    designSystemThinking: [
      {
        label: "Components",
        description: "A shared status badge — idea, planned, in progress, shipped — and a roadmap item card reused across the now-next-later view, the board and template previews.",
      },
      {
        label: "Tokens",
        description: "A warm, quiet palette with a single gold accent for primary actions and milestones, so status colour carries meaning instead of decoration.",
      },
      {
        label: "Patterns",
        description: "One data model with several views, and templates that copy rather than edit, so exploring an example can never damage a real plan.",
      },
      {
        label: "Governance",
        description: "Storage in IndexedDB with nothing uploaded, a backup file as the sharing mechanism, and published scope limits so claims on the page match the product.",
      },
    ],
    outcome:
      "Ordo shipped as a free planner that gives small teams and solo founders a structured, explainable roadmap in minutes, with its data on their own device and its limits stated plainly.",
    metrics: [
      { value: "3", label: "Views of one plan" },
      { value: "6", label: "Starter templates" },
      { value: "0", label: "Accounts required" },
    ],
    reflection:
      "The hardest decision was what to leave out. Every request for dates, assignees or integrations pulled toward the tool the product was meant to replace, so saying no in the interface copy became as much a design task as any screen. Next steps are a way to share a plan beyond sending a backup file, and keeping the page copy in step with a product that kept growing after launch.",
    gallery: [
      {
        src: "/case-studies/screenshots/ordo-product-roadmaps/01-hero.jpg",
        alt: "Ordo landing page with the headline Plan your product, Shape your roadmap and a real product screen",
        caption: "The live product at goordo.vercel.app — a real screen of the planner, shown before any sign-up.",
      },
      {
        src: "/case-studies/screenshots/ordo-product-roadmaps/02-three-views.jpg",
        alt: "Ordo now-next-later, timeline and board views of the same plan",
        caption: "Three views of one plan: now-next-later, timeline and board, all drawn from the same records.",
      },
      {
        src: "/case-studies/screenshots/ordo-product-roadmaps/03-templates.jpg",
        alt: "Ordo list of six starter templates with preview and use buttons",
        caption: "Six complete starter templates, each copied on use so the original is never changed.",
      },
    ],
  },
  {
    slug: "aemora-figma-to-aem-dialogs",
    title: "Aemora — Figma to AEM Authoring Dialogs",
    category: "Side Projects",
    subcategory: "Tools",
    industry: "Developer Tools / Content Management",
    role: "Designer & Builder",
    timeline: "Nov 2026",
    icon: Blocks,
    description: "A browser tool that turns a design component into a complete AEM as a Cloud Service authoring dialog, mapped to Granite UI fields and written out as XML, plus the HTL, CSS and Sling Model to match.",
    impact: "Replaced hand-written dialog XML and markup with a deterministic generator where the same design always gives the same files, and stated plainly what has and has not been verified on a live AEM instance.",
    tags: ["Developer Tools", "Design to Code"],
    liveUrl: "https://aemora.vercel.app/",
    stack: ["React", "Vite", "TypeScript", "Tailwind CSS", "React Router", "Dexie (IndexedDB)", "Zod", "dnd kit", "Vitest", "axe", "Claude Code", "Vercel"],
    context:
      "On an Adobe Experience Manager project, every component a designer draws has to be rebuilt by a developer as an authoring dialog, the markup and a Sling Model. The dialog is verbose XML, the field types are easy to get wrong, and the result drifts from the design. Aemora set out to produce all of it from the design itself.",
    challenge:
      "The tool had to read designs from several sources, decide which Granite UI field suits each property, let a person overrule every decision, and generate files that follow AEM conventions, all without a backend, without AI, and without claiming a certainty it could not prove.",
    research: {
      methods: ["Review of the Granite UI and Coral field types and how AEM authoring dialogs are structured", "Study of how component properties, variants and states are described in Figma and in the DesignMD plugin export", "Reading the HTL specification and Apache Sling documentation to check each generated file against its source"],
      summary:
        "Found that the mapping from a design property to a dialog field is mostly rule-based, so a fixed table can suggest it reliably. What needs a person is the judgement: which properties authors should control, and how the dialog is grouped. That split shaped the tool.",
    },
    insights: [
      {
        title: "Generated code is only trusted if it is repeatable",
        description: "Developers will not adopt a generator whose output changes between runs. Making the same input always give the same XML turned the tool from a suggestion into something that can be reviewed and committed.",
      },
      {
        title: "Anything dropped silently breaks trust",
        description: "A property the tool cannot map is more useful flagged than hidden. Keeping it in the list with a warning lets the person decide, instead of finding the gap in AEM weeks later.",
      },
      {
        title: "Honesty about verification is part of the product",
        description: "The output follows AEM conventions and passes structural checks, but has not been run on a live Cloud Service environment. Saying so on the page, with a checklist for doing it, is more credible than implying it works.",
      },
    ],
    designStrategy: [
      {
        heading: "Let every route in end at one model",
        body: "Accepted a DesignMD export, the Figma API or an annotated screenshot, and turned all of them into the same component model, so nothing after the first step depends on where the design came from.",
      },
      {
        heading: "Suggest, never impose",
        body: "Gave each property a suggested Granite field from a fixed rule table across fourteen field types, and made every suggestion editable. Show-only-when rules are proposed from the design and applied only on request.",
      },
      {
        heading: "Show the dialog before the code",
        body: "Built a simulated authoring dialog and a component preview in default, hover, active and disabled states, so the output can be judged visually before anyone reads XML.",
      },
      {
        heading: "Keep hand edits, and flag them",
        body: "Allowed any generated file to be edited by hand and kept those edits when the design changes, marking them as changed so a regeneration cannot quietly overwrite a developer's work.",
      },
      {
        heading: "Run in the browser and say what is checked",
        body: "Stored projects in the browser with no account or backend, held the Figma token in memory only, and separated three checks: XML syntax, the tool's own model and static AEM structure.",
      },
    ],
    solution: {
      summary:
        "A five-step workspace that carries a component from design properties to a mapped, arranged and previewed AEM dialog, then exports the XML and the matching HTL, CSS and Sling Model.",
      highlights: [
        "Import from a DesignMD export, a Figma file or component link, or an annotated screenshot",
        "Fourteen Granite UI field types suggested by a fixed rule table, with every choice editable",
        "Dialog arranged into tabs and sections by drag and drop, with fields left out rather than deleted",
        "HTL, CSS, Sling Model and component definition generated from the design's layers, options and states",
        "Simulated dialog and component previews, plus a consistency check against the design",
        "Export as a single XML file, an AEM-project-shaped ZIP, project JSON or a backup, with a built-in sample project",
      ],
    },
    designSystemThinking: [
      {
        label: "Components",
        description: "One property row, field card and tab used across the properties, mapping and dialog views, so the same item looks the same wherever it is edited.",
      },
      {
        label: "Tokens",
        description: "Inherited from the SiteNest design system: white paper on a pale butter desk, butter hairlines, a single amber accent, and Newsreader paired with DM Sans.",
      },
      {
        label: "Patterns",
        description: "One component model behind every input, and pure, UI-free modules for mapping, XML, markup and validation, so each can be tested on its own.",
      },
      {
        label: "Governance",
        description: "More than 800 automated tests, including contrast computed from the real tokens and accessibility checks on every screen, and a published list of what each AEM choice rests on.",
      },
    ],
    outcome:
      "Aemora shipped as a free, account-free generator that takes a design component to a ready-to-review AEM dialog and matching code in one workspace, with its limits and its unverified areas stated openly.",
    metrics: [
      { value: "14", label: "Granite field types" },
      { value: "800+", label: "Automated tests" },
      { value: "0", label: "Backend or AI" },
    ],
    reflection:
      "The hardest part was deciding how much to promise. Dialog XML can look right and still fail in AEM, so the honest position was to separate what the tool checks from what only a live instance can confirm, and to publish the steps for that. Next steps are running the output on a real Cloud Service environment and finishing the Figma plugin so exports carry exact layer detail.",
    gallery: [
      {
        src: "/case-studies/screenshots/aemora-figma-to-aem-dialogs/01-hero.jpg",
        alt: "Aemora landing page with the headline Design properties in, AEM dialog XML out and the tool shown on a laptop",
        caption: "The live product at aemora.vercel.app — design properties in, AEM dialog XML out.",
      },
      {
        src: "/case-studies/screenshots/aemora-figma-to-aem-dialogs/02-dialog.jpg",
        alt: "Aemora Dialog tab for the Card component, with fields grouped into Content, Media, Button and Style sections",
        caption: "The Dialog tab: a Card's fields arranged into tabs and sections, each mapped to a Granite UI field type.",
      },
      {
        src: "/case-studies/screenshots/aemora-figma-to-aem-dialogs/03-markup.jpg",
        alt: "Aemora Markup tab showing generated HTL for the Card component with copy and download buttons",
        caption: "Generated HTL for the same Card, alongside CSS, a Sling Model and the component definition.",
      },
    ],
  },
  {
    slug: "vizora-universal-visualisation",
    title: "Vizora — Universal Visualisation Platform",
    category: "Side Projects",
    subcategory: "Tools",
    industry: "Productivity / Data Visualisation",
    role: "Designer & Builder",
    timeline: "Nov 2026",
    icon: Shapes,
    description: "A local-first workspace that turns pasted text and spreadsheet data into flowcharts, mind maps, timelines, charts and dashboards, all fully editable and exportable, with nothing leaving the browser.",
    impact: "Replaced the choice between a heavy diagramming tool and a throwaway chart with one private workspace where generated output is always editable, nothing is lost, and every claim on the marketing site matches what is built.",
    tags: ["Data Visualisation", "Local-first"],
    liveUrl: "https://getvizora.vercel.app/",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "React Flow", "Apache ECharts", "IndexedDB", "Zod", "Vitest", "axe", "Claude Code", "Vercel"],
    context:
      "People who need to show something clearly usually start with notes, an outline or a spreadsheet. The options are a diagramming tool that takes time to learn, a charting tool that wants an account, or a screenshot of a table. Vizora set out to turn that raw material into something clear without a sign-up, and without sending the data anywhere.",
    challenge:
      "One product had to cover diagrams and data, generate a first draft from plain input without AI, keep the person in control of every result, and protect their work in a place where the browser is the only database, all while saying plainly what was and was not built.",
    research: {
      methods: ["Review of diagramming, charting and dashboard tools to see where each forces an account, a learning curve or a lock-in", "Study of the shapes real input arrives in: outlines, indented lists, pasted cells and spreadsheets with messy numbers and dates", "Reading of browser storage, file validation and export behaviour to decide what could be promised about data safety"],
      summary:
        "Found that most people already have the content and only lack the structure. A fixed set of reading rules turns an indented outline or a column of dates into a sound first draft, so the design effort belongs in editing and recovery rather than in clever generation.",
    },
    insights: [
      {
        title: "A first draft is only useful if it can be changed",
        description: "Generated output that is hard to edit gets thrown away. Making every diagram and chart a normal, editable document, with the same actions available from the keyboard, is what makes the draft worth starting from.",
      },
      {
        title: "Local-first makes losing work the biggest risk",
        description: "With no server copy, a closed tab or a second window can cost someone their work. Autosave with a visible status, a pause when two tabs disagree, and imports that never overwrite became core features, not extras.",
      },
      {
        title: "Saying what is not built builds trust",
        description: "Every capability is labelled available, in development or planned, and the site's tests fail if an unbuilt feature is marked available. The page admits what has not yet been checked in a real browser.",
      },
    ],
    designStrategy: [
      {
        heading: "Keep the stored document separate from how it is drawn",
        body: "Saved every visualisation in one renderer-independent format with a version number, so the drawing libraries can change without breaking anyone's saved work, and newer files are refused rather than downgraded.",
      },
      {
        heading: "Read the text by rules, and say what was missed",
        body: "Built the diagram and data readers as fixed, repeatable rules rather than AI, with each chart recommendation naming the columns behind it and each exclusion reported, so the same input gives the same result.",
      },
      {
        heading: "Make the keyboard do everything the pointer can",
        body: "Added an Inspector that edits anything on the canvas, shortcuts for undo, panels and full screen, and a live status announced to screen readers, so no task depends on dragging.",
      },
      {
        heading: "Protect work before it is lost",
        body: "Added autosave that never drops a failed edit, a stop when two tabs conflict, version history, and backups that preview and validate before anything is written, never overwriting what exists.",
      },
      {
        heading: "Borrow a calm design system",
        body: "Reused the warm, paper-and-butter system from the Yedara research workspace, with one amber accent and tested contrast in light and dark, so the canvas stays the loudest thing on screen.",
      },
    ],
    solution: {
      summary:
        "A workspace of projects that hold diagrams, charts, tables and dashboards, created from pasted text or imported data and edited by hand, then taken away as images, documents or data.",
      highlights: [
        "Flowcharts, mind maps, concept maps, timelines, sequence diagrams and org charts created from pasted text or by hand",
        "Import from Excel, CSV, TSV, JSON or pasted cells, with a preview that reports what could not be read",
        "22 chart types with a reasoned recommendation, plus number tiles, a Gantt schedule and sortable tables",
        "Dashboards with drag, resize and keyboard control, and a full-screen canvas with collapsible panels",
        "Export to PNG, SVG, PDF, CSV, JSON, embed code and a self-contained interactive HTML page",
        "Autosave, version history, search, whole-library and per-project backups, and two example projects",
      ],
    },
    designSystemThinking: [
      {
        label: "Components",
        description: "Shadcn-style building blocks on Radix, restyled to one system: pill buttons, right-hand drawers for creating and importing, and dialogs kept for destructive confirmation only.",
      },
      {
        label: "Tokens",
        description: "One token file for light and dark, mirrored in code and tested for sync, contrast and the rule that no component uses a raw colour. Amber is only ever a fill under charcoal text.",
      },
      {
        label: "Patterns",
        description: "One shared document format behind every visualisation type, so import, filtering, export and dashboards work the same for each, with pure modules for reading, laying out and drawing.",
      },
      {
        label: "Governance",
        description: "More than 640 automated tests, including accessibility checks on every main screen, and a test that fails if the app ever makes a network call with user data.",
      },
    ],
    outcome:
      "Vizora shipped as a free edition with no account and no trial clock, taking pasted text or a spreadsheet to an editable, exportable visualisation in one private workspace. Paid tiers are described as planned and nothing for them is built.",
    metrics: [
      { value: "22", label: "Chart types" },
      { value: "640+", label: "Automated tests" },
      { value: "0", label: "Accounts or uploads" },
    ],
    reflection:
      "The most useful decision was treating the browser's storage as a real database with real failure modes. Once losing work was the main risk, the quieter features such as autosave status, version history and backups mattered more than another chart type. What remains is a pass in real browsers and on touch devices, and drag and drop for reordering.",
    gallery: [
      {
        src: "/case-studies/screenshots/vizora-universal-visualisation/01-hero.jpg",
        alt: "Vizora landing page with the headline Turn anything into a visual and an illustration of a flowchart, a bar chart and a timeline in one workspace",
        caption: "The live product at getvizora.vercel.app — turn anything into a visual, local-first and free.",
      },
      {
        src: "/case-studies/screenshots/vizora-universal-visualisation/02-flowchart.jpg",
        alt: "Vizora workspace showing a launch process flowchart with a decision, beside the source text it was generated from and an Inspector panel",
        caption: "A flowchart generated from plain text, with the source on the left and an Inspector for editing on the right.",
      },
      {
        src: "/case-studies/screenshots/vizora-universal-visualisation/03-chart.jpg",
        alt: "Vizora chart editor showing a revenue-by-month line chart with a recommendation explaining why a multi-series line was suggested and a list of chart types",
        caption: "A chart from imported data, with a plain-language reason for the recommendation and every other chart type one click away.",
      },
      {
        src: "/case-studies/screenshots/vizora-universal-visualisation/04-dashboard.jpg",
        alt: "Vizora dashboard with a total revenue number tile and three charts that can be dragged and resized, with the imported dataset listed on the left",
        caption: "A dashboard of number tiles and charts built from one imported dataset, with autosave status shown at the top.",
      },
    ],
  },
  {
    slug: "tableshift-mobile-data-tables",
    title: "TableShift — Mobile Layouts for Data Tables",
    category: "Side Projects",
    subcategory: "Tools",
    industry: "Design Tools / Responsive Design",
    role: "Designer & Builder",
    timeline: "Nov 2026",
    icon: Smartphone,
    description: "A tool that reads a screenshot of a desktop data table and suggests the mobile layout patterns that fit it best, with the reasoning and a working phone preview of each.",
    impact: "Turned the usual guess between cards and sideways scrolling into a ranked, explained comparison of ten layout patterns, previewed with the table's own data.",
    tags: ["Responsive Design", "AI-assisted"],
    liveUrl: "https://gettableshift.vercel.app/",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Zod", "Vitest", "Groq (vision model)", "Vercel"],
    context:
      "Wide data tables are common in enterprise products and rarely survive a phone screen. Designers tend to reach for the same one or two fixes, cards or sideways scrolling, without checking whether they suit the data. TableShift set out to make that choice from the table itself.",
    challenge:
      "Reading a table from a picture needs AI, but a design recommendation has to be consistent and explainable. The tool had to use a model for the part only a model can do, keep it out of the judgement, and still let the designer correct what it got wrong.",
    research: {
      methods: ["Review of common responsive table patterns, noting what each keeps and what it gives up", "Study of what makes real tables hard: grouped headers, stacked cells, expanded rows, status badges and row actions", "Review of how a screenshot can mislead a model, including cropped columns, toolbar controls and text posing as instructions"],
      summary:
        "Found that no pattern is best in general. The right one depends on how many columns matter, whether people compare rows, and whether the columns are grouped or hold actions. Those are readable facts about a table, which makes them something rules can score.",
    },
    insights: [
      {
        title: "Let the model read, not decide",
        description: "A model is good at turning pixels into columns and rows, but its opinion on layout can change from one run to the next. Keeping all scoring in fixed rules means the same table structure always gets the same ranking.",
      },
      {
        title: "A reading has to be correctable",
        description: "Column names, data types and importance are inferred, so any of them can be wrong. Showing them as editable fields, with rankings and previews updating at once, keeps the designer in charge of the result.",
      },
      {
        title: "A pattern name is not enough to choose by",
        description: "List-detail and column picker mean little until the actual data sits inside them. Rendering each option on a phone with the table's own rows makes the trade-off visible.",
      },
    ],
    designStrategy: [
      {
        heading: "Split the system into two layers",
        body: "A vision layer returns only what is visible, checked against a schema. A separate recommendation layer applies weighted criteria, adjustment rules and caps. The AI never supplies a score or a rank.",
      },
      {
        heading: "Score in the open",
        body: "Each pattern is scored on information preservation, mobile readability, data relationships, interaction simplicity, accessibility and build effort, with advantages and limitations written out.",
      },
      {
        heading: "Preview with the real table",
        body: "Built a live preview of every pattern at five phone widths or a custom one, and a compare view that puts the top three side by side.",
      },
      {
        heading: "Refuse to guess",
        body: "Unreadable cells are marked rather than filled in, low-confidence readings carry a caution or produce no recommendation, and dashboards or other images are turned away.",
      },
      {
        heading: "Treat the screenshot as untrusted",
        body: "Text inside an image is transcribed or ignored, never followed. The image is sent only when analysis is started, and is not stored or logged by the app.",
      },
    ],
    solution: {
      summary:
        "Paste a screenshot, run one analysis, and get a ranked set of mobile layouts with reasoning, build notes and a phone preview for each.",
      highlights: [
        "Paste straight from the clipboard, with no account",
        "Ten patterns, from cards, expandable rows and list-detail to column picker, grouped sections, tabbed column groups and bottom sheet",
        "Why, fields, interaction, accessibility, build and score notes for each option",
        "Editable detected table, with rankings and previews updating as columns change",
        "Single and side-by-side compare views at 320 to 430px or a custom width",
        "Light and dark themes",
      ],
    },
    designSystemThinking: [
      {
        label: "Components",
        description: "One shared preview frame and renderer, with a separate component per pattern, so a new pattern is added without touching the others.",
      },
      {
        label: "Tokens",
        description: "Reused the warm, paper-and-butter system from my other tools, with one amber accent in light and dark, so the phone preview stays the focus.",
      },
      {
        label: "Patterns",
        description: "Each layout pattern is defined once with its scores, trade-offs, interaction notes and accessibility notes, which feed the ranking and the explanation alike.",
      },
      {
        label: "Governance",
        description: "Automated tests cover the scoring rules, the preview model and the parsing of model output, so a change to a rule shows up before it ships.",
      },
    ],
    outcome:
      "TableShift shipped as a free tool that takes a pasted screenshot to a ranked, previewed set of mobile table layouts. It started with five patterns and grew to ten as more kinds of table were tried.",
    metrics: [
      { value: "10", label: "Layout patterns" },
      { value: "61", label: "Automated tests" },
      { value: "0", label: "Screenshots stored" },
    ],
    reflection:
      "Drawing the line between reading and judging was the decision that held up. It made the results explainable and testable. The scores for the leading options can sit very close together, so the next step is to make the ranking say more clearly what separates them, and to check the recommendations with designers on their own tables.",
    gallery: [
      {
        src: "/case-studies/screenshots/tableshift-mobile-data-tables/01-hero.jpg",
        alt: "TableShift landing page with the headline Make your desktop tables mobile-friendly and an area for pasting a table screenshot",
        caption: "The live product at gettableshift.vercel.app, where one pasted screenshot starts the analysis.",
      },
      {
        src: "/case-studies/screenshots/tableshift-mobile-data-tables/02-recommendations.jpg",
        alt: "TableShift results showing three ranked layout options with scores and reasoning, beside a phone preview of a list of purchase orders",
        caption: "Ranked options with the reasoning, next to a phone preview built from the table's own rows (sample data).",
      },
      {
        src: "/case-studies/screenshots/tableshift-mobile-data-tables/03-compare.jpg",
        alt: "TableShift compare view with list-detail, horizontal scrolling table and column picker previews side by side on three phones",
        caption: "Compare view puts the top three side by side, so trade-offs can be judged by looking.",
      },
      {
        src: "/case-studies/screenshots/tableshift-mobile-data-tables/04-detected-table.jpg",
        alt: "TableShift detected table editor listing each column with its data type and importance, beside a card layout preview",
        caption: "The detected structure is editable, and rankings and previews follow the corrections.",
      },
    ],
  },
  {
    slug: "naviqo-website-navigation",
    title: "Naviqo — Visual Website Navigation Design",
    category: "Side Projects",
    subcategory: "Tools",
    industry: "Design Tools / Information Architecture",
    role: "Designer & Builder",
    timeline: "Dec 2026",
    icon: Signpost,
    description: "A browser-based tool for structuring, designing and previewing website navigation, from simple dropdowns to mega menus and sidebars, with a working preview and code export.",
    impact: "Replaced static menu mock-ups with a working model that can be edited, compared across patterns, checked for accessibility and exported as code, with no account or backend.",
    tags: ["Information Architecture", "Local-first"],
    liveUrl: "https://getnaviqo.vercel.app/",
    stack: [
      "React",
      "Vite",
      "TypeScript",
      "Zustand",
      "dnd-kit",
      "Zod",
      "Vitest",
      "Playwright",
      "axe",
      "Claude Code",
      "Vercel",
    ],
    context: "Navigation looks simple and is hard to get right. Pages pile up, mega menus lose their shape, and what works on a wide screen turns into dead ends on a phone. A static mock-up hides most of this until it is built. Naviqo set out to make the structure, the design and the behaviour something a person can try before that.",
    challenge: "One model had to drive four very different patterns across desktop, tablet and phone, stay approachable for non-technical owners, offer advice without pretending to know more than it does, and hand developers something usable, all in the browser.",
    research: {
      methods: [
        "Review of common navigation patterns and where each breaks down as content grows",
        "Study of how hierarchy depth, item count and screen size change which pattern fits",
        "Review of keyboard, labelling and contrast requirements for menus",
      ],
      summary: "Found that the recurring problems are structural before they are visual: unclear groupings, pages with no obvious home, and layouts that were never tried on a phone. That made a shared, editable hierarchy the centre of the product, with every view drawn from it.",
    },
    insights: [
      {
        title: "Content and presentation have to be separate",
        description: "Trying a second layout usually means building it again. Keeping the menu items apart from the pattern, theme and layout lets someone switch or save variations without touching their content.",
      },
      {
        title: "A preview has to behave, not just look right",
        description: "Whether a menu works depends on opening it, moving through it and seeing it on a narrow screen. The preview runs the real components, so it can be judged by using it.",
      },
      {
        title: "Advice is only useful if it shows its working",
        description: "A score with no explanation invites either blind trust or dismissal. Naming the rules that cost points, and saying the thresholds are untested, gives someone something to act on or argue with.",
      },
    ],
    designStrategy: [
      {
        heading: "One model, two editors",
        body: "Built a form editor and a visual board over the same data, plus a layers panel, so people can work whichever way suits them and see the preview update at once.",
      },
      {
        heading: "Recommend by rules, not AI",
        body: "Scored patterns on hierarchy, item count, density, responsive needs and stated priority, so the same structure always gets the same suggestions and each can be explained.",
      },
      {
        heading: "Build accessibility into the check, not the afterthought",
        body: "Added an audit that explains each problem and its fix, and keyboard alternatives for drag and drop.",
      },
      {
        heading: "Carry the design through to code",
        body: "Added export as HTML, CSS and JavaScript, React with TypeScript, or JSON, validated before download.",
      },
      {
        heading: "Say what the screen can support",
        body: "Made the editor desktop-only below 1024px with a clear explanation, instead of keeping a cramped version, while the website stays fully responsive.",
      },
    ],
    solution: {
      summary: "A navigation design workspace where one hierarchy drives editable, previewable and exportable menus across four patterns and three screen sizes.",
      highlights: [
        "Horizontal dropdown, mega menu, nested sidebar and mobile navigation from one hierarchy",
        "A visual mega menu builder with columns, featured links, image cards, banners and calls to action",
        "Live desktop, tablet and mobile previews using the real renderers",
        "Rule-based pattern suggestions with side-by-side comparison and saved variations",
        "A health score, accessibility audit and version history",
        "Export to HTML/CSS/JS, React with TypeScript or JSON",
      ],
    },
    designSystemThinking: [
      {
        label: "Components",
        description: "One set of navigation renderers, shared by the editor preview, the comparison view and the marketing website, so what is shown is what was built.",
      },
      {
        label: "Tokens",
        description: "A warm paper-and-butter system for the app, kept apart from the six themes for previewed navigation so the tool's styling never leaks into the user's design.",
      },
      {
        label: "Patterns",
        description: "Collapsible ruled sections, right-hand drawers for creating and importing, and dialogs kept for destructive confirmation and comparison.",
      },
      {
        label: "Governance",
        description: "Automated unit and browser tests, including accessibility scans, and contrast rules enforced on the design tokens.",
      },
    ],
    outcome: "Naviqo shipped as a free tool with a marketing website, taking a blank project or an example template to a previewed, checked and exportable navigation without an account. Shareable previews and website analysis are planned and not built.",
    metrics: [
      {
        value: "4",
        label: "Navigation patterns",
      },
      {
        value: "390+",
        label: "Automated tests",
      },
      {
        value: "0",
        label: "Accounts required",
      },
    ],
    reflection: "The useful discipline was being plain about what the advice is. The scoring weights are starting hypotheses, not proven values, and the interface says so. The next step is usability testing to tune them, followed by screen-reader testing and checks in Safari and Firefox.",
    gallery: [
      {
        src: "/case-studies/screenshots/naviqo-website-navigation/01-hero.jpg",
        alt: "Naviqo landing page with the headline Structure. Design. Navigate. above a laptop showing the workspace",
        caption: "The live product at getnaviqo.vercel.app.",
      },
      {
        src: "/case-studies/screenshots/naviqo-website-navigation/02-mega-menu.jpg",
        alt: "Naviqo workspace with a layers panel, form editor and a live preview of an open mega menu",
        caption: "The workspace: hierarchy, editor and a working mega menu preview built from the same data (example template).",
      },
      {
        src: "/case-studies/screenshots/naviqo-website-navigation/03-compare.jpg",
        alt: "Naviqo comparison dialog showing mega menu, horizontal dropdown and sidebar versions side by side",
        caption: "Suggested patterns compared side by side, using the same content.",
      },
      {
        src: "/case-studies/screenshots/naviqo-website-navigation/04-health.jpg",
        alt: "Naviqo health panel showing a score of 95 out of 100 and the rules that cost the most points",
        caption: "The health score names each rule that cost points and how to address it.",
      },
    ],
  },
  {
    slug: "formiq-ai-prompt-builder",
    title: "Formiq — Guided AI Prompt Builder",
    category: "Side Projects",
    subcategory: "Tools",
    industry: "AI Tools / Productivity",
    role: "Designer & Builder",
    timeline: "Dec 2026",
    icon: MessageCircleQuestion,
    description: "A tool that turns a vague idea into a structured AI prompt by asking only the questions that would change the result, then writing it from an editable blueprint.",
    impact: "Replaced blank-box prompting and fill-in templates with guided discovery that shows which parts were stated, inferred or assumed.",
    tags: ["AI Tools", "Human-AI Design"],
    liveUrl: "https://getformiq.vercel.app/",
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "shadcn/ui",
      "Zod",
      "IndexedDB",
      "Vitest",
      "Playwright",
      "Claude Code",
      "Vercel",
    ],
    context: "Most people know roughly what they want from an AI and not how to ask for it. A template gives them a form to fill in that may not fit, and a one-line request leaves the model to guess. Formiq set out to work out what is missing and ask for it in plain language.",
    challenge: "The tool had to help people with no prompt-writing knowledge without burying them in questions, never invent requirements on their behalf, and stay useful to those who want to control every line.",
    research: {
      methods: [
        "Review of prompt templates and prompt generators to see where they guess or over-ask",
        "Study of the details that change a result: audience, outcome, constraints and format",
        "Repeated runs of the flow with loose, one-sentence ideas to find unnecessary steps",
      ],
      summary: "Found that the gap is rarely wording. It is missing decisions. That moved the design from generating text towards finding requirements, and made it important to show where every requirement came from.",
    },
    insights: [
      {
        title: "Ask only what would change the answer",
        description: "Every extra question costs attention. Questions come one at a time, each says why it is being asked, and any of them can be skipped.",
      },
      {
        title: "Guesses must look like guesses",
        description: "A confident prompt can hide things the person never said. Marking each line as You said, Inferred or Assumed makes the guesses easy to find and correct.",
      },
      {
        title: "Not knowing is a valid answer",
        description: "Forcing an answer produces invented detail. Offering I don't know, which records a labelled default, keeps the flow moving without pretending certainty.",
      },
    ],
    designStrategy: [
      {
        heading: "Put a blueprint between the idea and the prompt",
        body: "The prompt is composed from an editable blueprint, so it cannot contain requirements the person did not state, confirm or accept.",
      },
      {
        heading: "Shorten the path",
        body: "Start in one click, move straight from questions to blueprint and prompt, and offer Just give me the prompt for those who want to skip the questions.",
      },
      {
        heading: "Use AI for reading, rules for judging",
        body: "Model steps return schema-checked data. Question order, prompt composition and the quality score are fixed rules that give the same result for the same input.",
      },
      {
        heading: "Be honest about the score",
        body: "The quality panel measures how complete and consistent the instructions are, and states that it does not predict how any model will respond.",
      },
      {
        heading: "Keep work on the device",
        body: "Projects are stored in the browser with JSON backup, no account is needed, and external AI processing is disclosed when a live model is configured.",
      },
    ],
    solution: {
      summary: "A four-step flow of understanding, questions, blueprint and prompt that turns a loose description into a complete instruction the person can check and edit.",
      highlights: [
        "One contextual question at a time, with skip, I don't know and back",
        "An editable blueprint with provenance on every line",
        "Prompt layouts for general use, ChatGPT, Claude, Gemini, coding assistants and website builders",
        "A rule-based instruction quality assessment with fixes linked to the blueprint",
        "A prompt library, templates, version history and Markdown or text export",
        "Light and dark themes, built to WCAG 2.2 AA",
      ],
    },
    designSystemThinking: [
      {
        label: "Components",
        description: "A provenance marker carrying both icon and text, reused across questions, blueprint and summary so meaning never depends on colour.",
      },
      {
        label: "Tokens",
        description: "Reused the paper-and-butter system from Ordo, with one amber accent marking the next action, in light and dark.",
      },
      {
        label: "Patterns",
        description: "Prompt formats defined as layout profiles in a registry, so a new one is added as data without changing the composer.",
      },
      {
        label: "Governance",
        description: "Unit, integration and browser tests with accessibility scans, and Free and Pro limits defined in one place.",
      },
    ],
    outcome: "Formiq shipped as a free, account-less tool. The public demo runs a labelled, rule-based Mock AI rather than a live model, and accounts, sync and payments are not built yet.",
    metrics: [
      {
        value: "6",
        label: "Prompt layouts",
      },
      {
        value: "250+",
        label: "Automated tests",
      },
      {
        value: "0",
        label: "Accounts required",
      },
    ],
    reflection: "The first version made people click through each stage. Cutting those stops made the same logic feel far lighter. The next step is to connect a live model and test the questions with people who have never written a prompt.",
    gallery: [
      {
        src: "/case-studies/screenshots/formiq-ai-prompt-builder/01-hero.jpg",
        alt: "Formiq landing page with the headline Say it loosely. Get it exactly. beside an example blueprint sheet",
        caption: "The live product at getformiq.vercel.app.",
      },
      {
        src: "/case-studies/screenshots/formiq-ai-prompt-builder/02-question.jpg",
        alt: "Formiq asking what a piece should achieve for the reader, beside a summary of what it has so far",
        caption: "One question, why it is being asked, and what has been understood so far.",
      },
      {
        src: "/case-studies/screenshots/formiq-ai-prompt-builder/03-blueprint.jpg",
        alt: "Formiq blueprint review screen with counts of stated, inferred and assumed lines",
        caption: "The blueprint, where each line is marked and editable (public demo with Mock AI).",
      },
      {
        src: "/case-studies/screenshots/formiq-ai-prompt-builder/04-prompt.jpg",
        alt: "Formiq finished prompt with format and style options and an instruction quality score",
        caption: "The finished prompt with a rule-based quality assessment and what to improve first.",
      },
    ],
  },
  {
    slug: "token-system-generator-pro",
    title: "Token System Generator Pro — Figma Plugin",
    category: "Side Projects",
    subcategory: "Plugins",
    industry: "Design Tools / Design Systems",
    role: "Designer & Builder",
    timeline: "Apr – Nov 2026",
    icon: SwatchBook,
    description: "A free Figma plugin that builds a complete design token system, from color ramps to typography, as Figma Variables and local styles, and exports it as JSON for developers.",
    impact: "Replaced hours of hand-building variables with a guided setup that produces a layered token system and a developer-ready JSON export from a few brand colors.",
    tags: ["Design Systems", "Figma Plugin"],
    liveUrl: "https://www.figma.com/community/plugin/1705637031140532542/token-system-generator-pro",
    stack: ["TypeScript", "Figma Plugin API", "HTML", "CSS", "esbuild", "ESLint", "Claude Code"],
    context: "Design tokens are the base of a design system, and building them by hand is slow and inconsistent: ramp after ramp, then aliases, then type styles, then a separate file for developers. Token System Generator Pro set out to do that setup inside Figma, on every plan including the free one.",
    challenge: "The plugin had to serve a new project, a blank starting point and a file already full of styles, produce a correct layered structure, and write into someone's working file without damaging anything it did not create.",
    research: {
      methods: [
        "Review of how design tokens are layered into global, alias and component levels",
        "Study of perceptual color spaces and contrast standards for generating usable ramps",
        "Testing the export against Style Dictionary, the tool developers would feed it to",
      ],
      summary: "Found that generating values is the easy part. A token system is only useful if the layers reference each other correctly, the colors are usable for text, the export builds without hand-editing, and running the tool again is safe.",
    },
    insights: [
      {
        title: "Running it twice is where trust is won or lost",
        description: "People regenerate as their brand changes. A plugin that deletes too much, or stops halfway, can wreck a working file, so what gets replaced has to be narrow, listed up front and all or nothing.",
      },
      {
        title: "Even steps need a perceptual color space",
        description: "Ramps built by mixing toward white and black look uneven across hues. Generating in OKLCH keeps the steps consistent while stop 500 stays exactly the brand color.",
      },
      {
        title: "Contrast belongs beside the ramp",
        description: "A color can look right and still fail behind text. Showing WCAG and APCA results for every stop lets the problem be caught before the tokens spread through a file.",
      },
    ],
    designStrategy: [
      {
        heading: "Offer three ways in",
        body: "From Scratch for brand colors, Starter System for a ready-made base, and Smart Convert for files that already have paint and text styles.",
      },
      {
        heading: "Let teams choose the depth",
        body: "Two tiers for smaller systems, three for those that need component tokens, with every layer referencing the one below.",
      },
      {
        heading: "Show the result before making it",
        body: "Color ramps preview live as values are typed, and output options are set out before anything is written.",
      },
      {
        heading: "Make replacement safe",
        body: "Only the collections and styles the plugin made are replaced. New tokens are built first and old ones removed only when the whole run succeeds.",
      },
      {
        heading: "Design the handoff too",
        body: "Exported JSON keeps alias references and units, and is a valid Style Dictionary source.",
      },
    ],
    solution: {
      summary: "A step-by-step Figma plugin that goes from a few brand colors to a layered set of variables and styles, with contrast checks and a developer export, without leaving Figma.",
      highlights: [
        "10-stop OKLCH color ramps with a live preview",
        "WCAG 2 and APCA contrast checker",
        "Typography, spacing, radius and border width, with optional elevation, opacity and z-index",
        "2-tier or 3-tier variable architecture with scopes and code syntax",
        "Smart Convert for existing paint and text styles",
        "JSON export by copy or download, with an optional foundation frame drawn on the canvas",
      ],
    },
    designSystemThinking: [
      {
        label: "Components",
        description: "A wizard panel where color fields, previews and scale controls behave the same across every path.",
      },
      {
        label: "Tokens",
        description: "Global, alias and component collections, each referencing the layer beneath, with consistent names and web code syntax.",
      },
      {
        label: "Patterns",
        description: "One generation pipeline for 2-tier and 3-tier systems, with staged writes and rollback if anything fails.",
      },
      {
        label: "Governance",
        description: "Automated tests against an in-memory Figma mock, including forced failures that must leave the file unchanged.",
      },
    ],
    outcome: "Token System Generator Pro is published on Figma Community as a free plugin. It runs entirely inside Figma with no network requests. Light and dark modes are not generated yet.",
    metrics: [
      {
        value: "3",
        label: "Ways to start",
      },
      {
        value: "180+",
        label: "Automated tests",
      },
      {
        value: "0",
        label: "Network requests",
      },
    ],
    reflection: "The work that mattered most was not the generator but what happens when it goes wrong. Treating someone's Figma file as something that must never be left half-changed shaped the whole build. Dark mode and suggested contrast fixes are the next steps.",
    gallery: [
      {
        src: "/case-studies/screenshots/token-system-generator-pro/01-hero.jpg",
        alt: "Token System Generator Pro cover showing color ramps and the Global, Alias and Component layers",
        caption: "The plugin, free on Figma Community.",
      },
      {
        src: "/case-studies/screenshots/token-system-generator-pro/02-ramps.jpg",
        alt: "Plugin panel previewing color ramps for brand and semantic colors",
        caption: "Ramps update as colors are typed, with stop 500 matching the input exactly.",
      },
      {
        src: "/case-studies/screenshots/token-system-generator-pro/03-contrast.jpg",
        alt: "Plugin contrast checker showing WCAG and APCA results for each color stop",
        caption: "The contrast checker shows where each ramp reaches AA.",
      },
      {
        src: "/case-studies/screenshots/token-system-generator-pro/04-json.jpg",
        alt: "Plugin panel confirming variables were created, with the JSON export",
        caption: "The finished system as Style Dictionary compatible JSON.",
      },
    ],
  },
  {
    slug: "designlens-design-system-auditor",
    title: "DesignLens — Figma Plugin",
    category: "Side Projects",
    subcategory: "Plugins",
    industry: "Design Tools / Design Systems",
    role: "Designer & Builder",
    timeline: "Jul – Dec 2026",
    icon: SearchCheck,
    description: "A free Figma plugin that audits a design system file, scores its health and lists what to fix first, without any data leaving the machine.",
    impact: "Turned the open question of how healthy a design system is into a weighted score and a prioritized fix list that can be worked through inside Figma.",
    tags: ["Design Systems", "Figma Plugin"],
    stack: ["TypeScript", "React", "Vite", "esbuild", "Figma Plugin API", "Vitest", "Claude Code"],
    context: "Design system libraries drift: hardcoded colors, missing states, inconsistent names and contrast that no longer passes. Checking for all of it by hand is slow, so it often waits until something breaks. DesignLens set out to run that review inside the library file.",
    challenge: "An audit can easily return hundreds or thousands of findings. The plugin had to scan large files without freezing Figma, help a maintainer decide where to start, explain its score, and be honest about what a single-file scan cannot know.",
    research: {
      methods: [
        "Mapping design system problems into audit categories, each with a rationale and a fix",
        "Review of WCAG contrast, target size and focus requirements",
        "Automated tests of the contrast math, rule helpers, registry and scoring",
      ],
      summary: "Found that detecting problems is only half the job. A long list without priority is as unhelpful as no list, and a score nobody can explain is not trusted.",
    },
    insights: [
      {
        title: "A score is only a way to a starting point",
        description: "Maintainers need to know which categories would lift the score the most, one click from the issues behind them.",
      },
      {
        title: "Unused does not mean safe to delete",
        description: "A scan sees one file, while a component may be used by others. Those findings are worded as hints, not verdicts.",
      },
      {
        title: "An accessibility auditor has to pass its own checks",
        description: "The plugin's light and dark themes are held to the same AA contrast bar it applies to users' files.",
      },
    ],
    designStrategy: [
      {
        heading: "Start with where to start",
        body: "The dashboard leads with the health score and the three categories that offer the biggest gains.",
      },
      {
        heading: "Show the math",
        body: "Penalties, bands and category weights are explained on the dashboard itself.",
      },
      {
        heading: "Make triage fast",
        body: "Filter, sort, bulk resolve or ignore with undo, use the keyboard and jump straight to the layer.",
      },
      {
        heading: "Keep every rule independent",
        body: "Each check registers on its own, so adding one does not change the scan engine or the interface.",
      },
      {
        heading: "Stay local",
        body: "No network access, no AI and no account, so file contents never leave the machine.",
      },
    ],
    solution: {
      summary: "A dashboard inside Figma that scans components, variants, variables and styles, ranks what it finds and tracks the score from one scan to the next.",
      highlights: [
        "About 40 audit rules across 11 categories",
        "Weighted health score with a trend across scans",
        "Issue workflow with bulk actions, undo and keyboard shortcuts",
        "WCAG AA or AAA contrast setting",
        "Markdown and JSON reports generated locally",
        "Light and dark themes that follow Figma",
      ],
    },
    designSystemThinking: [
      {
        label: "Components",
        description: "One dashboard, list and detail pattern shared across the audit, component and variable views.",
      },
      {
        label: "Tokens",
        description: "An orange accent reserved for brand and action, never for status, in both themes.",
      },
      {
        label: "Patterns",
        description: "Every issue carries the same fields: severity, why it matters, suggested fix, impact and effort.",
      },
      {
        label: "Governance",
        description: "Resolved and ignored choices persist across rescans, and unit tests cover the scoring and contrast math.",
      },
    ],
    outcome: "DesignLens is submitted to Figma Community as a free plugin and is under review. It runs entirely inside Figma with no network requests. Scans cover one file at a time.",
    metrics: [
      {
        value: "~40",
        label: "Audit rules",
      },
      {
        value: "11",
        label: "Categories",
      },
      {
        value: "0",
        label: "Network requests",
      },
    ],
    reflection: "The useful work was deciding what the findings mean, not only collecting them. Explaining the score and hedging what the plugin cannot see made it more trustworthy than a bigger rule count would have. Broader rule coverage is the next step.",
    gallery: [
      {
        src: "/case-studies/screenshots/designlens-design-system-auditor/01-hero.jpg",
        alt: "DesignLens cover beside the health dashboard showing a score of 79 and category scores",
        caption: "A health score and the categories to fix first.",
      },
      {
        src: "/case-studies/screenshots/designlens-design-system-auditor/02-audit.jpg",
        alt: "Audit view with selected issues and a detail panel explaining a missing focus indicator",
        caption: "Findings are filtered, bulk resolved and traced to the layer.",
      },
      {
        src: "/case-studies/screenshots/designlens-design-system-auditor/03-score.jpg",
        alt: "Dashboard explaining how category weights produce the health score",
        caption: "The score explains itself.",
      },
      {
        src: "/case-studies/screenshots/designlens-design-system-auditor/04-reports.jpg",
        alt: "Reports view with Markdown and JSON export and an executive summary",
        caption: "Markdown and JSON reports, generated in the file.",
      },
    ],
  },
  {
    slug: "designmd-design-system-docs",
    title: "DesignMD — Figma Plugin",
    category: "Side Projects",
    subcategory: "Plugins",
    industry: "Developer Tools / Design Systems",
    role: "Designer & Builder",
    timeline: "Jul – Nov 2026",
    icon: FileOutput,
    description: "A free Figma plugin that extracts a file's variables, styles and components into Markdown documentation and token files for developers and AI tools.",
    impact: "Replaced hand-written handoff documents with files generated from the design itself, the same way every time.",
    tags: ["Design Systems", "Figma Plugin"],
    stack: ["TypeScript", "React", "Vite", "Figma Plugin API", "JSZip", "Vitest", "Claude Code"],
    context: "Design system documentation is usually written by hand and falls behind the file it describes. Developers and AI coding tools need the same facts in plain text: tokens, components, variants and the rules between them. DesignMD set out to generate that straight from Figma.",
    challenge: "The output had to be accurate enough to build from, work on very large libraries without locking up Figma, and be produced deterministically, with no AI guessing at what the design meant.",
    research: {
      methods: [
        "Study of W3C-style design tokens, CSS custom properties and Markdown as handoff formats",
        "Automated tests against an in-memory Figma API, plus a self-test plugin run on real nodes",
        "Large-file runs on community UI kits with thousands of components",
      ],
      summary: "Found that the hard part is fidelity at scale. Modes, aliases and variant differences are easy to get subtly wrong, and a single slow or corrupted component can stall a whole run.",
    },
    insights: [
      {
        title: "Contrast has to be checked per mode",
        description: "A pair that passes in Light can fail in Dark, so every color mode is checked separately.",
      },
      {
        title: "One broken component should not sink the export",
        description: "A component that cannot be read becomes a warning, and the rest of the scan carries on.",
      },
      {
        title: "Plain files travel furthest",
        description: "Markdown, JSON and CSS can be read by teammates, build tools and AI assistants without a viewer.",
      },
    ],
    designStrategy: [
      {
        heading: "Generate, never guess",
        body: "One normalized model of the file feeds every output, so the formats always agree.",
      },
      {
        heading: "Let people choose the scope",
        body: "Scan the whole file or just the selection, and leave draft pages out.",
      },
      {
        heading: "Preview before download",
        body: "Generated files can be read and copied inside the plugin.",
      },
      {
        heading: "Never freeze Figma",
        body: "Work is sliced into small batches with progress and a Cancel button.",
      },
      {
        heading: "Keep it private and free",
        body: "No network, no AI, no account and no paid tier.",
      },
    ],
    solution: {
      summary: "A four-tab panel that goes from scan to contrast check to export, and hands over a documentation and token package.",
      highlights: [
        "design.md overview plus one Markdown file per component",
        "tokens.json in W3C style, with aliases and modes",
        "tokens.css with light and dark mode support",
        "components.json with layer trees and variant differences",
        "WCAG contrast checks in every color mode",
        "File preview, copy and ZIP download",
      ],
    },
    designSystemThinking: [
      {
        label: "Components",
        description: "A compact panel with a small set of controls, documented in its own DESIGN.md.",
      },
      {
        label: "Tokens",
        description: "White paper, hairline rules and a single burnt-orange accent used consistently.",
      },
      {
        label: "Patterns",
        description: "Scan, review, export and preview, with the same order and states every time.",
      },
      {
        label: "Governance",
        description: "Unit and interface tests, a versioned output schema and a changelog for every format change.",
      },
    ],
    outcome: "DesignMD is submitted to Figma Community as a free plugin and is under review. Large-file runs covered a UI kit with 2,370 components and sets while Figma stayed responsive. Larger files have not been measured.",
    metrics: [
      {
        value: "500+",
        label: "Automated tests",
      },
      {
        value: "2,370",
        label: "Components and sets in the largest test",
      },
      {
        value: "0",
        label: "Network requests",
      },
    ],
    reflection: "Documentation is only useful if it can be trusted, so most of the effort went into the cases where output could be quietly wrong. Stating the limits in the files themselves, as warnings, turned out to matter as much as the extraction.",
    gallery: [
      {
        src: "/case-studies/screenshots/designmd-design-system-docs/01-hero.jpg",
        alt: "DesignMD cover beside the plugin summary of a scanned design system",
        caption: "Variables, styles and components, counted after one scan.",
      },
      {
        src: "/case-studies/screenshots/designmd-design-system-docs/02-contrast.jpg",
        alt: "Contrast tab listing text and background pairs with WCAG results",
        caption: "Contrast is checked in every color mode.",
      },
      {
        src: "/case-studies/screenshots/designmd-design-system-docs/03-export.jpg",
        alt: "Export tab with token and component outputs selected",
        caption: "Choose exactly the files to generate.",
      },
      {
        src: "/case-studies/screenshots/designmd-design-system-docs/04-files.jpg",
        alt: "Generated design.md, component documentation and tokens.css side by side",
        caption: "Plain files that people and tools can read.",
      },
    ],
  },
  {
    slug: "documint-component-specs",
    title: "Documint — Figma Plugin",
    category: "Side Projects",
    subcategory: "Plugins",
    industry: "Design Tools / Design Systems",
    role: "Designer & Builder",
    timeline: "Apr – Dec 2026",
    icon: BookOpenText,
    description: "A free Figma plugin that turns a selected component into a spec page on the canvas: anatomy, properties, variants and accessibility.",
    impact: "Turned the manual job of writing a component spec into selecting the component and choosing how much detail is needed.",
    tags: ["Design Systems", "Figma Plugin"],
    stack: ["TypeScript", "React", "Webpack", "Figma Plugin API", "Phosphor Icons", "Jest", "Claude Code"],
    context: "A component is not finished when it is drawn. Developers need to know its parts, properties, measurements and accessibility behavior, and writing that up by hand for every component rarely happens. Documint set out to draw the spec next to the design.",
    challenge: "Different readers need different depth, the spec has to stay useful as the component changes, and anything inferred, such as accessibility notes, must not be presented as verified.",
    research: {
      methods: [
        "Review of what component specs cover: anatomy, redlines, resizing, tokens and accessibility",
        "End-to-end tests that generate a full spec against a fake Figma API",
        "Unit tests for the analysis and drawing logic",
      ],
      summary: "Found that one long spec serves nobody well. A quick overview, a developer handoff and full documentation are different documents built from the same component.",
    },
    insights: [
      {
        title: "Depth depends on the reader",
        description: "Presets give a sensible starting set of sections, and any section can still be switched on or off.",
      },
      {
        title: "A spec goes stale quietly",
        description: "Regenerating adds a Changes section when the component has changed since the last spec.",
      },
      {
        title: "Inferred is not verified",
        description: "Accessibility notes come from the component's structure, so they are labelled as needing human review.",
      },
    ],
    designStrategy: [
      {
        heading: "Three types of spec",
        body: "Overview, Developer handoff and Full documentation, each adding to the one before.",
      },
      {
        heading: "Put it on the canvas",
        body: "The page is drawn beside the selected component, where the team already works.",
      },
      {
        heading: "One clear action",
        body: "Pick a type and press Generate spec.",
      },
      {
        heading: "Borrow the team's brand",
        body: "The spec can be themed with a color from the file.",
      },
      {
        heading: "Leave nothing half-made",
        body: "Cancelling during generation is designed to leave no partial spec behind.",
      },
    ],
    solution: {
      summary: "A small panel with three presets and eight sections that draws a structured spec page from a component, component set or instance.",
      highlights: [
        "Numbered anatomy diagram with a card for each part",
        "Properties table and a preview of every variant",
        "Redlines, resizing behavior and token coverage",
        "Foundations and variable modes in full documentation",
        "Accessibility guidance and text contrast checks",
        "JSON download and light, dark or system appearance",
      ],
    },
    designSystemThinking: [
      {
        label: "Components",
        description: "Side navigation for spec types and a consistent section checklist across all three.",
      },
      {
        label: "Tokens",
        description: "One warm accent that can be swapped for the file's brand color in the generated spec.",
      },
      {
        label: "Patterns",
        description: "Select, choose, generate, with regeneration reporting what changed.",
      },
      {
        label: "Governance",
        description: "Accessibility notes are flagged for review, and tests run against only the Figma calls the manifest allows.",
      },
    ],
    outcome: "Documint is submitted to Figma Community as a free plugin and is under review. It runs inside Figma with no network requests. Accessibility notes still need a human review.",
    metrics: [
      {
        value: "3",
        label: "Types of spec",
      },
      {
        value: "8",
        label: "Spec sections",
      },
      {
        value: "0",
        label: "Network requests",
      },
    ],
    reflection: "The presets did more for usability than any single section, because they replace eight decisions with one. The next thing to validate is how generated specs hold up on real team libraries with many modes.",
    gallery: [
      {
        src: "/case-studies/screenshots/documint-component-specs/01-hero.jpg",
        alt: "Documint cover beside the panel for choosing spec sections",
        caption: "Component specs, drawn on the canvas.",
      },
      {
        src: "/case-studies/screenshots/documint-component-specs/02-handoff.jpg",
        alt: "Developer handoff preset with six sections selected",
        caption: "Developer handoff adds redlines, resizing and token coverage.",
      },
      {
        src: "/case-studies/screenshots/documint-component-specs/03-full.jpg",
        alt: "Full documentation preset with all eight sections in dark mode",
        caption: "Full documentation includes foundations and variable modes.",
      },
      {
        src: "/case-studies/screenshots/documint-component-specs/04-settings.jpg",
        alt: "Settings for brand color, JSON download and appearance",
        caption: "Brand color, JSON download and appearance settings.",
      },
    ],
  },
  {
    slug: "dslog-design-system-changelog",
    title: "DSLog — Figma Plugin",
    category: "Side Projects",
    subcategory: "Plugins",
    industry: "Design Tools / Design Systems",
    role: "Designer & Builder",
    timeline: "Aug – Dec 2026",
    icon: History,
    description: "A free Figma plugin that tracks changes to design system components and tokens, so they can be reviewed and released with a written changelog.",
    impact: "Gave design system changes a review and release trail inside the file, in place of changelogs written from memory.",
    tags: ["Design Systems", "Figma Plugin"],
    stack: ["TypeScript", "React", "Vite", "Figma Plugin API", "Vitest", "Claude Code"],
    context: "When a design system changes, the teams using it need to know what changed, whether it breaks anything and how to move over. Figma's version history records that a file changed, not what that means for a component or token. DSLog keeps its own snapshots to answer that.",
    challenge: "The plugin had to detect real changes reliably, classify their risk without pretending to certainty, keep review notes from being lost on rescans and stay fast when one edit touches thousands of items.",
    research: {
      methods: [
        "Study of semantic versioning and release notes for design systems",
        "Fixtures of 50, 250 and 1,000 components to test diffing at scale",
        "Measuring the Changes page and storage with up to 5,000 changes",
      ],
      summary: "Found that a raw diff is not a changelog. Teams need each change classified, reviewed and explained, and the tool must say when it is only guessing.",
    },
    insights: [
      {
        title: "Classification should be predictable",
        description: "Changes are marked breaking, potentially breaking, non-breaking or informational by fixed rules, never a confidence score.",
      },
      {
        title: "A rename is a question, not a fact",
        description: "A likely rename is flagged for confirmation instead of being silently merged.",
      },
      {
        title: "Review work must survive a rescan",
        description: "Decisions and notes carry over, and are reset only when the change itself comes back different.",
      },
    ],
    designStrategy: [
      {
        heading: "Baseline first",
        body: "Choose what to track, snapshot it, then compare later scans against it.",
      },
      {
        heading: "Review like a queue",
        body: "Accept, reject or annotate changes, with keyboard shortcuts and undo.",
      },
      {
        heading: "Recommend, do not decide",
        body: "A semantic version is suggested and applied only with approval.",
      },
      {
        heading: "Keep the history in the file",
        body: "Anyone opening the file with DSLog sees its baselines, releases and notes.",
      },
      {
        heading: "Stay read-only",
        body: "Components and variables are never modified.",
      },
    ],
    solution: {
      summary: "A tracker inside Figma that runs from baseline to scan, review and release, with a history that can be browsed by release, component or token.",
      highlights: [
        "Baselines of selected components and variable collections",
        "Deterministic diff with severity and breaking-change verdicts",
        "Review states, release notes and migration notes",
        "Version recommendation and release readiness checklist",
        "Markdown and JSON changelogs",
        "Deprecations, release comparison and an optional impact index",
      ],
    },
    designSystemThinking: [
      {
        label: "Components",
        description: "A list and detail layout shared by the Changes and History pages.",
      },
      {
        label: "Tokens",
        description: "One brand accent with a fixed set of status colors for added, changed, removed and breaking.",
      },
      {
        label: "Patterns",
        description: "Track, scan, review and release as a single repeatable cycle.",
      },
      {
        label: "Governance",
        description: "Versioned releases, deprecations with replacements and tests for storage and migration.",
      },
    ],
    outcome: "DSLog is submitted to Figma Community as a free plugin and is under review. It works with no network access or account. Two people using it on the same file at the same time are not merged, so the last save wins.",
    metrics: [
      {
        value: "400+",
        label: "Automated tests",
      },
      {
        value: "5,000",
        label: "Changes in the stress test",
      },
      {
        value: "0",
        label: "Network requests",
      },
    ],
    reflection: "Performance was a design problem as much as an engineering one: a list of thousands of changes has to feel as quick as a list of ten, or people stop reviewing. Handling two people working at once is still open.",
    gallery: [
      {
        src: "/case-studies/screenshots/dslog-design-system-changelog/01-hero.jpg",
        alt: "DSLog cover beside the Changes page with a breaking change selected",
        caption: "Every change classified and ready for review.",
      },
      {
        src: "/case-studies/screenshots/dslog-design-system-changelog/02-release.jpg",
        alt: "Releases page with a recommended major version",
        caption: "Reviewed changes become a versioned release.",
      },
      {
        src: "/case-studies/screenshots/dslog-design-system-changelog/03-history.jpg",
        alt: "History page listing releases and the changes in one of them",
        caption: "History by release, component or token.",
      },
      {
        src: "/case-studies/screenshots/dslog-design-system-changelog/04-track.jpg",
        alt: "Track page in dark mode for choosing components and variables",
        caption: "Choose exactly what to track.",
      },
    ],
  },
  {
    slug: "pattern-pilot-ui-sections",
    title: "Pattern Pilot — Figma Plugin",
    category: "Side Projects",
    subcategory: "Plugins",
    industry: "Design Tools / Web Design",
    role: "Designer & Builder",
    timeline: "Apr – Nov 2026",
    icon: LayoutTemplate,
    description: "A free Figma plugin that inserts editable website sections, from navigation and heroes to pricing and forms, at desktop, tablet or mobile width.",
    impact: "Cut the repetitive drawing of common page sections to a pick and a click, leaving the time for what is specific to the product.",
    tags: ["Design Systems", "Figma Plugin"],
    stack: ["JavaScript", "HTML", "CSS", "Figma Plugin API", "Claude Code"],
    context: "Most pages are built from the same kinds of sections: a navigation bar, a hero, features, pricing, a footer. Redrawing them for every project is slow. Pattern Pilot set out to put a ready starting point for each one inside Figma.",
    challenge: "Inserted patterns had to be real, editable layouts rather than flat pictures, work at three widths and be quick to choose from without a large library to set up.",
    research: {
      methods: [
        "Grouping common web page sections into navigation, hero, content, forms and utility",
        "Building every pattern at all three widths against a mock of the Figma API",
        "Review of Figma's plugin publishing and review guidelines",
      ],
      summary: "Found that a pattern is only a good start if it is easy to change. Fixed layouts, unusual fonts and embedded images all get in the way.",
    },
    insights: [
      {
        title: "Editable beats polished",
        description: "Every pattern uses Auto Layout, so it can be resized and restyled after insertion.",
      },
      {
        title: "Choose by sight",
        description: "Six previews per section are quicker to compare than a list of names.",
      },
      {
        title: "Width is decided up front",
        description: "Picking mobile, tablet or desktop first means the frame arrives at the right size.",
      },
    ],
    designStrategy: [
      {
        heading: "Organize by section",
        body: "A single dropdown covers 25 section types.",
      },
      {
        heading: "Offer a focused choice",
        body: "Six style variants for each, enough to compare without scrolling a large library.",
      },
      {
        heading: "Insert without overlap",
        body: "New frames are stacked below existing ones, then selected and zoomed into view.",
      },
      {
        heading: "Use what is already there",
        body: "Inter, built into Figma, and placeholder blocks for images.",
      },
      {
        heading: "Keep it free and private",
        body: "No account, no network requests and no tracking.",
      },
    ],
    solution: {
      summary: "A two-panel plugin: choose a section and width, preview six variants and insert the one that fits.",
      highlights: [
        "25 sections with six style variants each, 150 patterns",
        "Desktop, tablet and mobile widths",
        "Auto Layout frames that stay editable",
        "Visual previews before inserting",
        "Frames named by section and variant",
        "No account or network access",
      ],
    },
    designSystemThinking: [
      {
        label: "Components",
        description: "Each section is a self-contained frame that can be combined into a full page.",
      },
      {
        label: "Tokens",
        description: "Shared widths, type family and a small set of preset colors across patterns.",
      },
      {
        label: "Patterns",
        description: "The same choose, preview and insert flow for all 25 sections.",
      },
      {
        label: "Governance",
        description: "Consistent frame naming, plain error messages and a manifest that declares no network access.",
      },
    ],
    outcome: "Pattern Pilot is submitted to Figma Community as a free plugin and is under review. It runs locally with no network requests. Patterns use the Inter font and preset colors that are restyled after insertion.",
    metrics: [
      {
        value: "150",
        label: "Patterns",
      },
      {
        value: "25",
        label: "Section types",
      },
      {
        value: "3",
        label: "Widths",
      },
    ],
    reflection: "Variety was easy to add; consistency across 150 patterns was the real work, especially making each one behave at three widths. Binding patterns to a file's own variables and styles would be the next step.",
    gallery: [
      {
        src: "/case-studies/screenshots/pattern-pilot-ui-sections/01-hero.jpg",
        alt: "Pattern Pilot cover showing hero, pricing, sign in and contact sections",
        caption: "Ready-made sections for a whole page.",
      },
      {
        src: "/case-studies/screenshots/pattern-pilot-ui-sections/02-browse.jpg",
        alt: "Plugin panel previewing six pricing table variants",
        caption: "Six variants to compare before inserting.",
      },
      {
        src: "/case-studies/screenshots/pattern-pilot-ui-sections/03-sections.jpg",
        alt: "Plugin panel with split image section variants",
        caption: "25 sections from navigation to utility patterns.",
      },
      {
        src: "/case-studies/screenshots/pattern-pilot-ui-sections/04-widths.jpg",
        alt: "Plugin panel with tablet width selected and sign in variants",
        caption: "Desktop, tablet or mobile width.",
      },
    ],
  },
  {
    slug: "doxa-community-decisions",
    title: "Doxa — Community Feedback to Decisions",
    category: "Side Projects",
    subcategory: "Applications",
    industry: "Product Management / Community",
    role: "Designer & Builder",
    timeline: "Nov 2026",
    icon: MessagesSquare,
    description: "A feedback platform that collects community input, weighs it and records each decision with its rationale, so people see what happened to what they asked for.",
    impact: "Reframed voting as one signal among several and made the team's answer visible on every item, turning a feature-request board into a closed loop.",
    tags: ["Product Management", "Feedback"],
    liveUrl: "https://getdoxa.vercel.app/",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "shadcn/ui", "Supabase", "Prisma", "PostgreSQL", "Stripe", "Resend", "Tiptap", "React Hook Form", "Zod", "Vitest", "Playwright", "Claude Code", "Vercel"],
    context:
      "Feedback usually lands in email, chat, tickets and spreadsheets, and the people who sent it rarely hear back. Most feedback boards stop at collecting votes. Doxa set out to cover the whole path from a request to a recorded, communicated decision.",
    challenge:
      "The product had to stay as simple as a voting board for a small team while supporting prioritisation, roadmaps and decision records for a larger one — and it had to be honest that a vote count alone is not a reason to build something.",
    research: {
      methods: ["Review of how product teams, communities and IT teams currently gather requests", "Analysis of where feedback gets lost between collection and communication", "Study of existing feedback boards and what they leave out"],
      summary:
        "Traced a request from submission to outcome and found the weak points were at both ends: scattered intake, and no visible answer. That produced a six-step loop — collect, discuss, understand, prioritise, decide, communicate — that organises both the product and its page.",
    },
    insights: [
      {
        title: "Popularity is not the same as priority",
        description: "The most-voted idea is not always the right build. Demand, impact, business value, effort and strategic fit all belong in the decision alongside the vote count.",
      },
      {
        title: "People stop contributing when nothing comes back",
        description: "A request that disappears teaches people not to ask again. Showing the team's answer in the row, and how many ideas have been answered, makes responsiveness visible.",
      },
      {
        title: "A decision needs a reason, not just a status",
        description: "Changing a status from Open to Planned says what, not why. Recording the evidence, rationale and next step gives followers something they can trust.",
      },
    ],
    designStrategy: [
      {
        heading: "Design around one loop",
        body: "Structured the whole product, and the landing page that explains it, around collect, discuss, understand, prioritise, decide and communicate, so every feature has a clear place in the path.",
      },
      {
        heading: "Treat votes as a signal",
        body: "Combined votes, comments, demand, impact, business value, effort and strategic fit into a single priority score, so voting informs a decision instead of making it.",
      },
      {
        heading: "Show the answer where people look",
        body: "Put the team's response in the board row itself and surfaced a responsiveness count, so contributors can see their request was heard without opening anything.",
      },
      {
        heading: "Record the why",
        body: "Gave each decision a record of the request, evidence, outcome, rationale and next step that can be shared publicly, and notified voters when it changed.",
      },
      {
        heading: "Simple by default, powerful later",
        body: "Started every workspace with collect, discuss and vote, and left prioritisation, roadmaps, decisions and advanced controls to be switched on as the team grows.",
      },
    ],
    solution: {
      summary:
        "A free-to-start platform where feedback is gathered on boards, discussed, prioritised and closed out with a recorded decision that everyone can see.",
      highlights: [
        "Feedback boards organised by space, with voting, discussion, statuses, search and filtering",
        "Prioritisation that weighs demand against impact and effort in one score",
        "Roadmaps showing planned, in-progress and shipped work",
        "Decision records that capture evidence and rationale, shareable through public boards and roadmaps with no account needed",
        "Configurable item types and organisation roles, with notifications to voters when a decision is made",
      ],
    },
    designSystemThinking: [
      {
        label: "Components",
        description: "Reusable board rows, status badges, vote controls and priority cards, shared between the product and the sample board on the landing page.",
      },
      {
        label: "Tokens",
        description: "Status and priority carry consistent colour and label tokens, so an item reads the same on a board, a roadmap and a decision record.",
      },
      {
        label: "Patterns",
        description: "A repeating item pattern — vote, title, status, team answer — used across boards, roadmaps and public pages.",
      },
      {
        label: "Governance",
        description: "Item types can be renamed to match an organisation's own terms, and Pro adds a custom logo and accent colour to public pages.",
      },
    ],
    outcome:
      "Doxa shipped as a platform that carries a request from first suggestion to a recorded, communicated decision, with a free plan and honest notes on what is still coming.",
    metrics: [
      { value: "6", label: "Steps in the feedback loop" },
      { value: "12", label: "Core capabilities live" },
      { value: "$0", label: "To start, no card needed" },
    ],
    reflection:
      "Deciding that votes are a signal rather than a verdict shaped the whole product, and it was the hardest idea to show without sounding abstract. Next steps are letting customers sign in to vote and comment on public boards, and opening paid checkout.",
    gallery: [
      {
        src: "/case-studies/screenshots/doxa-community-decisions/01-hero-gold.jpg",
        alt: "Doxa landing page with a sample Feature requests board",
        caption: "The live product at getdoxa.vercel.app — a sample board right in the hero.",
      },
      {
        src: "/case-studies/screenshots/doxa-community-decisions/02-public-board-gold.jpg",
        alt: "Doxa sample public board with ranked items, vote counts, priority and status",
        caption: "A public board — ranked items with votes, status and the team's answer in the row.",
      },
      {
        src: "/case-studies/screenshots/doxa-community-decisions/03-prioritisation-gold.jpg",
        alt: "Doxa priority card combining votes, comments, demand, impact, business value, effort and strategic fit",
        caption: "Votes are a signal, not a decision — seven inputs feed one priority score.",
      },
    ],
  },
  {
    slug: "yedara-ux-research-workspace",
    title: "Yedara — Connected UX Research Workspace",
    category: "Side Projects",
    subcategory: "Applications",
    industry: "UX Research / Design Tools",
    role: "Designer & Builder",
    timeline: "Nov 2026",
    icon: Microscope,
    description: "A connected workspace for planning, running and making sense of small UX studies, where every insight stays traceable to the evidence behind it.",
    impact: "Linked plans, personas, competitors, observations, insights and journeys in one project, and showed unknowns as unknowns instead of filling them in.",
    tags: ["UX Research", "Design Tools"],
    liveUrl: "https://getyedara.vercel.app/",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "shadcn/ui", "Supabase", "dnd kit", "React-PDF", "docx", "React Hook Form", "Zod", "Vitest", "Playwright", "Claude Code", "Vercel"],
    context:
      "Small research teams spread a study across documents, spreadsheets, whiteboards and slides, so the thread from a participant's words to a design decision gets lost. Yedara set out to keep the plan, people, market, notes and journeys in one project where evidence stays linked.",
    challenge:
      "The workspace had to feel like one connected tool rather than six separate ones, while refusing to generate findings, quotes or personas — the researcher's own evidence had to stay the source of every conclusion, and unfinished parts had to be stated plainly.",
    research: {
      methods: ["Mapping the stages of a hand-run study from plan to prioritised opportunities", "Review of common research artefacts: plans, personas, competitor matrices, affinity boards and journey maps", "Analysis of where evidence breaks between one artefact and the next"],
      summary:
        "Followed a study from plan to prioritised opportunities and found each artefact was usually built in a separate tool, with the link back to evidence lost at each hand-off. That shaped a four-stage flow — plan, research, understand, prioritise — and one shared project underneath it.",
    },
    insights: [
      {
        title: "An insight without evidence is just an opinion",
        description: "Findings are hard to defend when nobody can see where they came from. Requiring every insight to link to at least one observation makes that trail the default.",
      },
      {
        title: "Gaps are information",
        description: "Competitor and persona work is often padded with guesses. Marking cells as known, unknown, not publicly available or not applicable turns gaps into research still to do.",
      },
      {
        title: "Researchers distrust tools that invent things",
        description: "A tool that writes quotes or personas undermines the work. Keeping all content user-entered, and labelling personas as research-backed, hypothesis or proto, protects credibility.",
      },
    ],
    designStrategy: [
      {
        heading: "One project, one thread of evidence",
        body: "Built the plan, personas, competitors, observations, insights and journeys inside a single project so each artefact can link to the one before it.",
      },
      {
        heading: "Enforce traceability in the interface",
        body: "Blocked saving an insight without a linked observation, and flagged an insight whose evidence is deleted, so the evidence trail cannot silently break.",
      },
      {
        heading: "Show unknowns as unknowns",
        body: "Gave competitor matrices four honest cell states and required a source URL and retrieval date, so missing information is visible rather than papered over.",
      },
      {
        heading: "Support the hand-run workflow",
        body: "Added a guided seven-step planner, affinity-board synthesis with keyboard support and undo, and file import reviewed before saving, so the tool fits how researchers already work.",
      },
      {
        heading: "Say what is not ready",
        body: "Labelled the Opportunity Analyzer as in development, noted that journeys cannot be exported yet, and described Pro as still being shaped, instead of implying a finished suite.",
      },
    ],
    solution: {
      summary:
        "A free workspace with five live research tools and a sixth in development, all sharing one project so evidence flows from plan to journey.",
      highlights: [
        "Research Planner: a guided seven-step plan with optional method suggestions, exported to PDF, Word or Markdown",
        "Persona Builder: personas labelled research-backed, hypothesis or proto, with sourced quotes and reasoned demographics",
        "Competitor Analyzer: a criteria matrix with known, unknown, unavailable and not-applicable states and dated sources",
        "Research Synthesizer: file import, an affinity board and insights that must link to observations",
        "Journey Mapper: stages, emotions and pain points with an emotion curve, in map, table and presentation views",
      ],
    },
    designSystemThinking: [
      {
        label: "Components",
        description: "Shared tool shells, status badges and evidence-link chips reused across the planner, personas, competitors, synthesizer and journey mapper.",
      },
      {
        label: "Tokens",
        description: "A small set of state tokens for evidence status — linked, unknown, hypothesis, in development — keeps meaning consistent across tools.",
      },
      {
        label: "Patterns",
        description: "A repeating observation-to-insight-to-journey link pattern, plus illustrated sample data on every feature section so each tool can be understood before signing up.",
      },
      {
        label: "Governance",
        description: "Research data private to the account, imported files read in the browser and never uploaded, and a clear rule that content is entered by the user, not generated.",
      },
    ],
    outcome:
      "Yedara shipped as a free, connected workspace with five live tools, where plans, personas, competitors, synthesis and journeys stay linked to their evidence and the unfinished parts are stated plainly.",
    metrics: [
      { value: "5", label: "Research tools live" },
      { value: "4", label: "Stages from plan to prioritise" },
      { value: "0", label: "Findings generated for you" },
    ],
    reflection:
      "Refusing to generate content felt like leaving out the obvious feature, but it is what makes the workspace trustworthy to researchers. Next steps are the Opportunity Analyzer, journey export and team collaboration.",
    gallery: [
      {
        src: "/case-studies/screenshots/yedara-ux-research-workspace/01-hero-gold.jpg",
        alt: "Yedara landing page headline Better insights, stronger decisions",
        caption: "The live product at getyedara.vercel.app.",
      },
      {
        src: "/case-studies/screenshots/yedara-ux-research-workspace/02-research-tools-gold.jpg",
        alt: "Yedara Six tools section showing the Research Planner with sample data",
        caption: "Six tools, each doing one job — the Research Planner shown with invented sample data.",
      },
      {
        src: "/case-studies/screenshots/yedara-ux-research-workspace/03-evidence-thread-gold.jpg",
        alt: "Yedara evidence thread linking project brief, observation, insight, journey and opportunity",
        caption: "One project, one thread of evidence — observation to insight to journey to opportunity.",
      },
    ],
  },
  {
    slug: "collaborate-web-app-redesign",
    title: "Collaborate — Responsive Web App Redesign",
    category: "Enterprise",
    industry: "Legal Tech / Enterprise Software",
    role: "Lead Product Designer",
    timeline: "58-week redesign · ~18-month rollout",
    icon: RefreshCw,
    description: "A ground-up redesign of HighQ's flagship legal collaboration platform, replacing a decade of accumulated complexity with a streamlined, responsive interface.",
    impact: "Lifted user adoption 30% and satisfaction to 85% within three months of the version 5 launch, while cutting clicks for routine tasks by 40%.",
    tags: ["Enterprise Software", "Legal Tech"],
    context:
      "Collaborate is HighQ's flagship platform, used by top legal firms for over a decade. Despite its longevity, user feedback consistently pointed to the same problem: the platform's complexity made routine tasks harder than they needed to be, and HighQ risked losing business to competitors as a result. The redesign set out to modernise the UI and UX while retaining the essence of a platform legal teams had built years of workflow around.",
    challenge:
      "The platform's complexity was hampering legal professionals from completing routine tasks efficiently, driving frustration and a decline in market competitiveness. Any redesign had to work within the existing technological architecture, align with stakeholder expectations and business goals, and come with a structured change management plan — this was a decade-old platform with an established user base, not a blank slate.",
    research: {
      methods: ["Contextual inquiry (20 users)", "User interviews (15 users)", "Persona creation", "Survey questionnaire (50 respondents, 75% response rate)", "Iterative user testing (10 users)"],
      summary:
        "Combined contextual inquiry inside users' actual work environments with structured interviews and a firm-wide survey, then validated every redesign decision against a 10-user testing panel through each phase of the rollout.",
    },
    insights: [
      {
        title: "Navigation, not features, was the core complaint",
        description:
          "70% of users found navigation cumbersome and 60% struggled to complete tasks — the platform had the right capabilities, but users couldn't reliably find their way to them.",
      },
      {
        title: "Users wanted the interface to adapt to them",
        description:
          "70% of users asked for customisable dashboards tailored to their own workflow, rather than one fixed layout serving every role from legal associate to systems administrator.",
      },
      {
        title: "A cluttered interface was actively driving away business",
        description:
          "80% of participants wanted a more intuitive interface with streamlined functionality — a strong enough signal that HighQ treated the redesign as a retention issue, not a cosmetic one.",
      },
    ],
    designStrategy: [
      {
        heading: "Run the full 5D process on a live platform",
        body: "Took the redesign through Discover, Define, Design, Develop and Deploy & Measure stages — from stakeholder interviews and competitive audits through to heuristic analysis after launch — rather than skipping straight to visual design.",
      },
      {
        heading: "Redesign module by module",
        body: "Rolled the redesign out incrementally across modules over 12 months instead of a single big-bang release, so legal teams could adapt gradually rather than relearn the whole platform at once.",
      },
      {
        heading: "Make every module responsive by default",
        body: "Rebuilt navigation, file browsing and dashboards to work across desktop, tablet and phone, since legal professionals were increasingly working from client sites and courtrooms, not just their desks.",
      },
      {
        heading: "Pair every redesign with a change management plan",
        body: "Built structured communication and support materials alongside each module release, treating user adoption of the new UI as a deliverable in its own right, not an assumed outcome.",
      },
    ],
    solution: {
      summary:
        "A phased, responsive redesign of Collaborate's core modules — dashboard, file management, activity feed and navigation — moving from a dense, desktop-only interface to a modern, mobile-aware one built on a shared design system.",
      highlights: [
        "Simplified global, secondary and site navigation, replacing deeply nested menus with clearer wayfinding",
        "A redesigned file and folder browser with list/thumbnail views and clearer sort controls",
        "A modernised activity feed and dashboard supporting quick updates, image handling and threaded comments",
        "A fully responsive mobile experience, contributing to a 50% increase in mobile user activity",
      ],
    },
    designSystemThinking: [
      {
        label: "Components",
        description: "A shared pattern library and style guide built during the Develop stage, reused across every redesigned module instead of each team styling its own screens.",
      },
      {
        label: "Tokens",
        description: "Structural and dynamic markup standards and style sheets that kept typography, spacing and colour consistent as the redesign rolled out module by module over a year.",
      },
      {
        label: "Patterns",
        description: "A consistent navigation and list-view pattern — used for files, wikis, tasks and events alike — so learning one module's interaction model transferred to the next.",
      },
      {
        label: "Governance",
        description: "A documented 5D process (Discover, Define, Design, Develop, Deploy & Measure) that gave the offshore development team and product owners a shared, repeatable way to ship each module.",
      },
    ],
    outcome:
      "Following the version 5 launch, HighQ saw user adoption rise 30%, satisfaction reach 85%, and community engagement jump 150%, while new client acquisitions grew 25% — evidence that the redesign addressed a real competitive risk, not just a cosmetic complaint.",
    metrics: [
      { value: "30%", label: "Increase in user adoption post-launch" },
      { value: "85%", label: "Post-release user satisfaction" },
      { value: "40%", label: "Reduction in clicks for routine tasks" },
    ],
    reflection:
      "Engaging users early and testing iteratively drove most of the good decisions in this redesign — but with hindsight, I'd have pushed for even more testing time and a more structured training rollout before launch, since a lot of early friction came from users encountering the new UI cold rather than the UI itself being wrong.",
    gallery: [
      {
        src: "/case-studies/screenshots/collaborate-web-app-redesign/01-device-mockup.jpg",
        alt: "Collaborate shown across desktop, tablet and phone",
        caption: "The redesign had to hold up across desktop, tablet and phone — not just the primary desktop view.",
      },
      {
        src: "/case-studies/screenshots/collaborate-web-app-redesign/02-homepage-before.jpg",
        alt: "The pre-redesign Collaborate homepage and activity feed",
        caption: "The pre-redesign homepage — dense navigation, a single fixed layout for every role.",
      },
      {
        src: "/case-studies/screenshots/collaborate-web-app-redesign/03-file-list-before.jpg",
        alt: "File browser before redesign, showing sort menu",
        caption: "File browser, before: functional, but with limited view and sort affordances.",
      },
      {
        src: "/case-studies/screenshots/collaborate-web-app-redesign/04-file-list-after.jpg",
        alt: "File browser after redesign, with search and clearer layout",
        caption: "File browser, after: added search, clearer hierarchy, same core information.",
      },
    ],
  },
  {
    slug: "parking-permit-customer-portal",
    title: "Parking Permit — Customer Portal",
    category: "Enterprise",
    industry: "GovTech / Public Sector Services",
    role: "Lead Product Designer",
    timeline: "16-week UX phase · in progress",
    icon: ParkingSquare,
    description: "A redesign of the UK council parking-permit application portal, moving it in-house and rebuilding it around users aged 18 to 70 with wildly different comfort with technology.",
    impact: "Targeting an 80% user satisfaction score and a 30% increase in completed applications, after research found 70% of users considered the existing portal confusing.",
    tags: ["GovTech", "Accessibility"],
    context:
      "The Parking Permit Customer Portal lets the public apply for and purchase parking permits specific to individual UK councils, each with its own rules and restrictions. The existing portal was confusing and outdated, and had long been run by a third-party provider at rising cost. MarstonHoldings made the call to bring development in-house, both to fix the user experience and to respond to user needs faster than an external vendor relationship allowed.",
    challenge:
      "The portal had to serve residents from age 18 to 70 with very different levels of technology comfort, alongside internal MarstonHoldings staff and council employees managing applications — all through one interface, without a login wall discouraging casual users. Regulatory compliance varies by council, and the offshore development team added its own coordination overhead on top of an already tight timeline.",
    research: {
      methods: ["Survey (1,500 respondents)", "Heuristic evaluation", "Persona creation", "Cognitive walkthrough", "In-depth interviews (12 users)"],
      summary:
        "Ran a large-scale survey alongside a personal heuristic evaluation and cognitive walkthrough to separate what users said frustrated them from what independently, measurably failed — then used 12 in-depth interviews to understand the why behind both.",
    },
    insights: [
      {
        title: "The portal was failing on its own terms, not just by user report",
        description:
          "70% of surveyed users found the portal confusing, and a cognitive walkthrough independently found a 60% task-completion failure rate — the complaints and the measured usability problems agreed with each other.",
      },
      {
        title: "One portal has to work for a teenager and a retiree",
        description:
          "Personas ranged from a 24-year-old junior professional to a 65-year-old retired teacher who prefers face-to-face help over online forms — the interface couldn't assume a single baseline of digital confidence.",
      },
      {
        title: "Bulk and single applications are different jobs",
        description:
          "A corporate manager handling permits for an entire fleet needs efficient bulk workflows and reporting; a parent applying for one permit needs speed and clarity — conflating the two made both worse.",
      },
    ],
    designStrategy: [
      {
        heading: "Run a 4D cycle: Discover, Define, Design, Determine",
        body: "Structured the whole redesign around understanding context of use, specifying user requirements, designing solutions and validating with users, repeating the loop rather than shipping one linear pass.",
      },
      {
        heading: "Design for the widest possible age and skill range",
        body: "Built personas spanning a 24-year-old professional to a 65-year-old retiree with low tech confidence, and stress-tested every flow against the least tech-comfortable persona, not the most.",
      },
      {
        heading: "Split resident and business flows early",
        body: "Separated the fast, single-permit resident journey from the bulk-application, reporting-heavy business journey at the information-architecture level, rather than bolting bulk features onto a consumer flow.",
      },
      {
        heading: "Bring the system in-house, not just the interface",
        body: "Paired the visual redesign with a genuine in-house management system and support for onboarding additional councils, since the underlying cost and speed problem was as much operational as it was UX.",
      },
    ],
    solution: {
      summary:
        "A responsive customer portal redesign covering permit and licence homepages, account and payment management, and a full mobile app IA — moving from wireframes through to high-fidelity Figma prototypes ready for handoff.",
      highlights: [
        "Parallel homepage designs for permits and licences, each surfacing the most popular options up front",
        "A dedicated account area for managing saved payment cards, renewals and permit history",
        "A separate, purpose-built mobile app information architecture rather than a shrunk desktop layout",
        "A documented design system — grids, brand colours, contrast-checked palettes — handed to development alongside the screens",
      ],
    },
    designSystemThinking: [
      {
        label: "Components",
        description: "A shared library of permit and licence cards, action-item tiles and account panels, documented in Confluence for the offshore development team to build from directly.",
      },
      {
        label: "Tokens",
        description: "A defined brand colour palette with a contrast-grid check built in, plus a responsive grid system specified down to phone, tablet and desktop breakpoints.",
      },
      {
        label: "Patterns",
        description: "A repeatable homepage pattern — hero, action items, popular options, browse by location — reused across both the permits and licences experiences.",
      },
      {
        label: "Governance",
        description: "Design decisions cross-referenced against established UX laws (Fitts's Law, Jakob's Law) documented in the team's playbook, so choices could be justified against a named principle rather than personal preference.",
      },
    ],
    outcome:
      "As a project still in progress, the redesign has shipped as a full set of design specifications, a documented design system and validated wireframes handed to development — with 80% user satisfaction, a 30% increase in completed applications and a 40% reduction in task completion time set as the targets for post-launch measurement.",
    metrics: [
      { value: "70%", label: "Of users found the original portal confusing" },
      { value: "80%", label: "Target user satisfaction score post-redesign" },
      { value: "30%", label: "Target increase in completed applications" },
    ],
    reflection:
      "Surveying 1,500 users gave this project a research base most redesigns don't get, and it shaped real decisions. If I were running it again, I'd push for more iterative testing rounds before handoff and more structured training time for internal users — both flagged as gaps precisely because the research base was strong enough to expose them.",
    gallery: [
      {
        src: "/case-studies/screenshots/parking-permit-customer-portal/02-homepage-variants.jpg",
        alt: "Permits and licences homepage designs side by side",
        caption: "Parallel homepage designs for permits and licences, sharing one visual system.",
      },
      {
        src: "/case-studies/screenshots/parking-permit-customer-portal/03-account-payments.jpg",
        alt: "Account area showing saved payment methods and card management",
        caption: "Account and payment management — saved cards, renewals and permit history in one place.",
      },
      {
        src: "/case-studies/screenshots/parking-permit-customer-portal/01-4d-process.jpg",
        alt: "Diagram of the 4D design process: Discover, Define, Design, Determine",
        caption: "The 4D process used to structure research, design and validation.",
      },
    ],
  },
  {
    slug: "ms-word-addon-document-creation",
    title: "MS Add-on — Document Creation",
    category: "Enterprise",
    industry: "Legal Tech / Enterprise Software",
    role: "Senior Product Designer",
    timeline: "12-week UX plan",
    icon: FileEdit,
    description: "A Microsoft Word add-on that lets legal teams generate complex contractual documents through guided, permission-based data merges — no Mail Merge code required.",
    impact: "Replaced a Mail Merge/Velocity-code workflow that 95% of users struggled to learn, targeting a 40% cut in document creation time.",
    tags: ["Legal Tech", "Enterprise Software"],
    context:
      "Legal and business-processing professionals at law firms were already using Microsoft Word's built-in mail merge to generate documents, but the underlying Velocity code was a serious barrier for anyone without technical training. HighQ set out to build a Word add-on that gave legal teams the same document-generation power — live database sync, conditional logic, permission-based data — without requiring anyone to write or read code.",
    challenge:
      "Despite mail merge already existing, users struggled with time-consuming processes, an interface not built for legal workflows, and the difficulty of merging varied data sets without technical skill. The add-on had to work within Word's existing architecture, integrate with multiple database types and configurations, and be learnable without extensive training — while still supporting loops, nested conditions and permission-based data access.",
    research: {
      methods: ["Contextual inquiry (6 users)", "User interviews (10 users)", "Persona creation", "Usability testing (8 users)"],
      summary:
        "Went into law firms directly to observe how legal and business-processing staff actually generated documents day to day, then validated the add-on's design against 8 users pulled from the same interview pool, so testers already understood the domain.",
    },
    insights: [
      {
        title: "The barrier was the code, not the concept",
        description:
          "95% of users struggled with learning Mail Merge's underlying Velocity code — the idea of merged documents wasn't the problem, the syntax required to produce them was.",
      },
      {
        title: "Integration mattered more than features",
        description:
          "70% of participants wanted a solution that fit into their existing workflow without extensive training, ranking that above any specific new capability the add-on could offer.",
      },
      {
        title: "A guided interface beat a powerful one, immediately",
        description:
          "90% of users found the new prototype more intuitive than their existing methods in first testing — validating that structured UI, not raw feature count, was what actually reduced errors.",
      },
    ],
    designStrategy: [
      {
        heading: "Follow the 5D process end to end",
        body: "Moved through Discover, Define, Design, Develop and Deploy & Measure — from stakeholder interviews and task analysis through sketches and prototypes to a documented pattern library and style guide.",
      },
      {
        heading: "Put database logic behind a visual interface",
        body: "Represented live iSheet database columns, images, conditions and loops as ribbon commands and inline document tags, so users manipulated data structure without touching a formula or script.",
      },
      {
        heading: "Colour-code every merge element",
        body: "Gave conditions, loops and inserted images distinct, consistent tag colours directly inside the Word document, so a user could read a template's logic at a glance instead of tracing code.",
      },
      {
        heading: "Build validation and preview into the flow",
        body: "Added live document previews and validation checks during document generation, catching data or permission errors before a legal document was finalised, not after.",
      },
    ],
    solution: {
      summary:
        "A Word ribbon add-on that lets legal teams insert live database content, conditional logic and loops into a document through guided dialogs, with permission-based access and live preview built in.",
      highlights: [
        "An Insert Image dialog pulling directly from a connected iSheet database, no manual file handling required",
        "A Variables panel exposing up to 200 database columns with drag-and-drop insertion into the document",
        "In-document condition and loop tags with distinct colour coding, editable inline without leaving Word",
        "An Associations panel linking document views to specific iSheets, with permission-based column-level access",
      ],
    },
    designSystemThinking: [
      {
        label: "Components",
        description: "A consistent set of ribbon dialogs — Insert Image, Variables, Conditions, Loop — reused across every part of the document-building flow.",
      },
      {
        label: "Tokens",
        description: "A fixed colour language for in-document tags — distinct colours for conditions, loops and image placeholders — so template logic stayed legible at a glance.",
      },
      {
        label: "Patterns",
        description: "A drag-and-drop pattern for inserting database columns directly into document text, replacing manually typed merge codes.",
      },
      {
        label: "Governance",
        description: "Permission-based data access built into the Associations panel, ensuring confidentiality and compliance were enforced by the tool, not left to user discipline.",
      },
    ],
    outcome:
      "The add-on shipped to increased user adoption and high satisfaction ratings, with active client engagement driving new feature requests and new business opportunities for HighQ — replacing a workflow 95% of users had struggled to learn with one 90% found more intuitive on first use.",
    metrics: [
      { value: "40%", label: "Target reduction in document creation time" },
      { value: "90%", label: "Found the new prototype more intuitive in testing" },
      { value: "24", label: "Users involved across inquiry, interviews & testing" },
    ],
    reflection:
      "Prototype testing came back more positive than expected, which validated the core design assumptions early — but a narrower set of user segments took part in the interviews than I'd have liked, and I'd extend the research to cover longer-term usage, not just first-use impressions, if I ran this again.",
    gallery: [
      {
        src: "/case-studies/screenshots/ms-word-addon-document-creation/02-conditions-editor.jpg",
        alt: "Word document showing inline condition and loop tags",
        caption: "Conditions and loops as inline, colour-coded tags — no Velocity code visible to the user.",
      },
      {
        src: "/case-studies/screenshots/ms-word-addon-document-creation/03-associations-panel.jpg",
        alt: "Associations panel linking document views to iSheet databases",
        caption: "The Associations panel, linking document views to specific databases with column-level permissions.",
      },
      {
        src: "/case-studies/screenshots/ms-word-addon-document-creation/01-5d-process.jpg",
        alt: "Diagram of the 5D design process: Discover, Define, Design, Develop, Deploy & Measure",
        caption: "The 5D process used to take the add-on from discovery through to a measured launch.",
      },
    ],
  },
];

export const projects: Project[] = allProjects.filter((project) => !project.hidden);

export function getProjectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug);
}
