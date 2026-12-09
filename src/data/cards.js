import fool from "../assets/card-fool.svg";
import magician from "../assets/card-magician.svg";
import empress from "../assets/card-empress.svg";
import star from "../assets/card-star.svg";

// The four tarot cards on the landing page. `id` also picks the position class (.tarot--profile, ...).
export const cards = [
  {
    id: "profile",
    number: "0",
    name: "The Fool",
    sub: "Profile",
    art: fool,
    panel: {
      eyebrow: "0 · The Fool",
      title: "Profile",
      text: "Howdy, I'm Claude Jared Yriarte, you can call me CJ or Sage. I'm a 4th year student at APC with a knack for technology and creatives, and I shifted to IT to build a better route for my story.",
      tags: ["BSIT", "Asia Pacific College", "Writer + Dev"],
      to: "/profile",
      cta: "Open my profile",
    },
  },
  {
    id: "skills",
    number: "I",
    name: "The Magician",
    sub: "Skills",
    art: magician,
    panel: {
      eyebrow: "I · The Magician",
      title: "Skills",
      text: "Everything on the table: web development and design, AI, Arduino, game development, security basics, and storytelling.",
      tags: [
        "Web dev", "Web design", "RPA", "Hardware", "Arduino", "Breadboarding", "Game dev",
        "Game design", "Security", "Storytelling", "Script writing", "Character design", "Writing",
      ],
      to: "/skills",
      cta: "See all my skills",
    },
  },
  {
    id: "projects",
    number: "III",
    name: "The Empress",
    sub: "Projects",
    art: empress,
    panel: {
      eyebrow: "III · The Empress",
      title: "Projects",
      text: "Things I've made: a real-time pixel canvas, a travel agency site, a pixel space shooter on the cloud, an Arduino smart lock, and a universe called Izumi's Saga.",
      tags: ["Ram/Sketch Place", "SkySurfers", "Weltraum Kaiju", "SALA", "Izumi's Saga"],
      to: "/projects",
      cta: "Browse my projects",
    },
  },
  {
    id: "contact",
    number: "XVII",
    name: "The Star",
    sub: "Contact",
    art: star,
    panel: {
      eyebrow: "XVII · The Star",
      title: "Contact",
      text: "Want to contact me or you just have a good book rec: my inbox is open.",
      tags: ["Email", "Open to internships"],
      to: "/contact",
      cta: "Get in touch",
    },
  },
];
