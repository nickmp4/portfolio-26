import type { Project } from "../";
// import placeholder_image from "../assets/placeholder_image.png";
import aotw_image from "../assets/aotw.webp";
import coffeeshop from "../assets/coffeeshoplocator.webp"
import portfolio from "../assets/portfoliosite.webp"

export const projects: Project[] = [
  {
    title: "Portfolio Site",
    description: "This site! a Windows 98-inspired portfolio built with React and TypeScript.",
    tech: ["React", "TypeScript", "Vite", "98.css"],
    image: portfolio,
    repoURL: "https://github.com/yourname/nickmp4-portfolio",
    liveURL: "https://nickmp4.dev",
  },
  {
    title: "Texas A&M Album of The Week Overhaul",
    description: "Overhauled a significant chunk of the frontend to optimize for a wide variety of devices used by students",
    tech: ["React", "JavaScript", "REST APIs", "HTML"],
    image: aotw_image,
    liveURL: "https://tamuaotw.com/",
  },
  {
    title: "Texas A&M Coffeeshop Locator",
    description: "A website leveraging OpenStreetMap to connect A&M students with their next cup of coffee",
    tech: ["HTML", "JavaScript", "OpenStreetMapAPI", "CSS"],
    image: coffeeshop,
    repoURL: "https://github.com/nickmp4/tamu-coffee-shop-locator",
  },
];