// Rubric #6 (resource documentation) and #12 (AI use): everything credited on the Credits page.
// To add an AI chat link, paste it into `url` below.

export const music = {
  title: "Aria of the Soul",
  by: "Persona 5 Original Soundtrack (Shoji Meguro, Atlus / SEGA)",
  note: "Used as background music for a non-commercial school project. All rights belong to the original owners.",
};

export const libraries = [
  { name: "React 18", use: "UI components, hooks, portals, Suspense", url: "https://react.dev" },
  { name: "React Router 6", use: "Page routing (HashRouter, so it works on any static host)", url: "https://reactrouter.com" },
  { name: "Vite", use: "Dev server and build", url: "https://vite.dev" },
  { name: "Sass", use: "Tarot spread styling (variables, maps, mixins)", url: "https://sass-lang.com" },
];

export const imageCredits = [
  "Profile photo and project screenshots: my own.",
  "Everything else on the site is original to this project. Anything not mine is credited on this page.",
];

export const aiAssists = [
  {
    tool: "Claude (Anthropic)",
    used: "Ported my original HTML/CSS portfolio into this React app and mapped the class concepts onto it.",
    url: "",
  },
  {
    tool: "Google Gemini",
    used: "First React concept checklist and starter template that this project was planned from.",
    url: "",
  },
];

export const techniques = [
  "Persistent theme (dusk / dawn) saved in localStorage",
  "Music that keeps playing between pages because the player lives outside the routes",
  "Route-level code splitting with lazy + Suspense",
  "Keyboard-accessible tarot cards, focus-trapped modal, reduced-motion support",
];
