import ramSketch from "../assets/ram-sketch.webp";
import skysurfers from "../assets/skysurfers.webp";
import kaiju from "../assets/weltraum-kaiju.webp";
import sala from "../assets/sala.webp";
import dreamer from "../assets/dreamer.webp";

// category drives the filter chips on the Projects page.
export const categories = [
  { id: "all", label: "All" },
  { id: "web", label: "Web" },
  { id: "game", label: "Game" },
  { id: "hardware", label: "Hardware" },
  { id: "writing", label: "Writing" },
];

export const projects = [
  {
    id: "ram-sketch",
    category: "web",
    title: "Ram/Sketch Place",
    blurb: "A game like r/place where you place a pixel to make and draw things.",
    details:
      "A game like r/place where you place a pixel to make and draw things. Everyone shares one canvas, so the picture builds up in real time.",
    image: ramSketch,
    alt: "Screenshot of Ram/Sketch Place",
    tags: ["JavaScript", "Real-time", "Web app"],
  },
  {
    id: "skysurfers",
    category: "web",
    title: "SkySurfers Travel & Tours",
    blurb: "A travel agency website, still in development. My main role: AI integration and QA.",
    details:
      "A website for a travel agency that is still in development. My main role was the AI integration and also the QA.",
    role: "AI integration and QA",
    image: skysurfers,
    alt: "Screenshot of SkySurfers Travel and Tours",
    tags: ["PBL project", "AI chat", "Admin tools"],
  },
  {
    id: "weltraum-kaiju",
    category: "game",
    title: "Weltraum Kaiju",
    blurb: "A pixel game where a spaceship survives a horde of monsters. Finals for cloud computing.",
    details:
      "A pixel-based game where you play as a spaceship doing its best to survive a horde of monsters. This was the finals for cloud computing, and I was the one who made the game and also connected the servers.",
    role: "Made the game and connected the servers",
    image: kaiju,
    alt: "Mockup of Weltraum Kaiju",
    tags: ["Cloud", "Software", "Game"],
  },
  {
    id: "sala",
    category: "hardware",
    title: "Smart Assistive Locking AI (SALA)",
    blurb: "An Arduino smart lock you control from a website, with AI that spots who's at the door.",
    details:
      "A project in PEMBEDS where we made an Arduino-based smart lock that can be controlled by a website. It also has AI tracking that can detect whether a person is authorized or not, and a notification system that tells the owner who is at the door.",
    image: sala,
    alt: "Screenshot of a smart lock project",
    tags: ["PEMBEDS", "Arduino", "Embedded Systems", "Security"],
  },
  {
    id: "dreamer",
    category: "writing",
    featured: true,
    title: "Dreamer in Another World",
    blurb:
      "A story I'm writing and worldbuilding: a computer engineering student turned IT student wakes up in another world as a princess.",
    details:
      "A story I'm currently writing and worldbuilding, about a computer engineering student turned IT student with a hobby of making films and writing stories. He suddenly dies and wakes up in another world as the princess of one of its poorest nations, bringing along his memories and knowledge from his old world.",
    image: dreamer,
    alt: "Artwork from Dreamer in Another World",
    tags: ["Writing", "Worldbuilding", "Long game"],
  },
];
