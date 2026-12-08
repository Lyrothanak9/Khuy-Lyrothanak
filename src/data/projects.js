import FindBookImg from "../assets/Find-Book.png";
import HolaWeatherImg from "../assets/Hola-Weather.png";

export const projects = [
  {
    name: "Find Book",
    tagline: "REACT JS",
    badge: "BOOK SEARCH",
    category: "WEB APPLICATION",
    image: FindBookImg,
    imagePosition: "object-[14%_center]",
    description:
      "A book discovery application built with React and the Google Books API.",
    technologies: ["React JS", "JavaScript", "Google API"],
    liveUrl: "https://find-book-project.vercel.app/",
    repoUrl: "https://github.com/Lyrothanak9/Find-Book-project",
    highlights: [
      "Real-time volume querying via Google Books API",
      "Debounced search with cached responses",
      "Client-side bookmarking and responsive reading list",
    ],
  },
  {
    name: "HoloWeather",
    tagline: "REACT JS · WEATHER API",
    badge: "WEATHER DASHBOARD",
    category: "WEB APPLICATION",
    image: HolaWeatherImg,
    description:
      "A frosted-glass weather telemetry dashboard displaying live conditions, atmospheric metrics, and multi-hour forecasts.",
    technologies: ["React", "Tailwind CSS", "Weather API"],
    liveUrl: "https://holo-weather.vercel.app/",
    repoUrl: "https://github.com/Lyrothanak9/Holo-Weather",
    highlights: [
      "Live location weather search with satellite uplink status indicator",
      "Real-time atmospheric metrics: humidity, wind speed, feels-like, and pressure",
      "Multi-interval Mission Forecast timeline (+3H to +12H)",
    ],
  },
  {
    name: "Lyrothanak-Khuy",
    image: null,
    previewVariant: "portfolio",
    tagline: "React Js",
    badge: "Personal Portfolio",
    category: "WEB APPLICATION",
    description:
      "A responsive personal portfolio showcasing my projects, skills, and background, built with React JS.",
    technologies: ["React JS", "Tailwind CSS"],
    liveUrl: "https://github.com/Lyrothanak9",
    repoUrl: "https://github.com/Lyrothanak9/Lyrothanak-Khuy",
    highlights: ["Showcase my projects, skills, and background"],
  },
  {
    name: "Kot Tok App",
    image: null,
    previewVariant: "kottok",
    tagline: "Flutter",
    badge: "Note Taking app",
    category: "Mobile Application",
    description: "A note taking application built with Flutter and supabase.",
    technologies: ["Flutter", "Supabase"],
    repoUrl: "https://github.com/Lyrothanak9/Kot-tok",
    highlights: [
      "Built using a feature-first clean architecture pattern with Provider for predictable state management",
      "Integrated Supabase backend for secure session management, row-level security (RLS), and media storage",
      "Structured modular widgets, custom form validators, and centralized theme configuration",
    ],
  },
];
