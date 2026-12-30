export type TodoItem = {
  text: string;
  done: boolean;
};

export type ProjectData = {
  id: "project-1" | "project-2" | "project-3";
  folderLabel: string;
  name: string;
  tldr: string;
  tech: string;
  repo: string;
  live: string;
  image?: string;
};

export type ChatQA = {
  id: string;
  question: string;
  answer: string;
};

export type TrashFile = {
  id: string;
  file: string;
  kind: "txt" | "img" | "pdf" | "app";
  joke: string;
};

export type SkillGroup = {
  category: string;
  items: string[];
};

export const content = {
  profile: {
    name: "Aayush Dolasiya",
    firstName: "Aayush",
    role: "Frontend Developer",
    city: "Ahmedabad",
    email: "aayushdolasiya226@gmail.com",
    github: "https://github.com/AayushDolasiya",
    linkedin: "https://www.linkedin.com/in/aayush-dolasiya-498a2241a/",
    availability: "Open for frontend roles & freelance projects",
    resumeUrl: "./resume.pdf",
  },

  home: {
    eyebrow: "welcome to my",
    title: "portfolio.",
  },

  menuBar: {
    contactLabel: "Contact",
    resumeLabel: "Resume",
    searchLabel: "Search",
  },

  desktopLabels: {
    resume: "Resume.pdf",
    about: "About Me",
    trash: "Don't Look",
  },

  stickyNote: {
    title: "To do:",
    collapsedLabel: "To do",
    items: [
      { text: "Finish case studies", done: true },
      { text: "Update website copy", done: true },
      { text: "Review project files", done: false },
      { text: "Write about me section", done: false },
      { text: "Drink water ☕", done: false },
    ] satisfies TodoItem[],
  },

  about: {
    greeting: "Hi, I'm Aayush! 👋",
    bio: "I'm a Frontend Developer based in Ahmedabad who turns ideas into fast, responsive, and accessible web apps. Through hands-on projects in React, TypeScript, and modern CSS, I focus on clean UI architecture, smooth interactions, and real-world performance.",
    hobbiesHeading: "When I'm not coding, you'll find me:",
    hobbies: [
      "Exploring creative UI designs on Dribbble & Awwwards",
      "Typography & minimal visual design",
      "Gaming",
    ],
    closing: "Let's work together:",
    photos: [
      {
        id: "photo-1",
        title: "photo_01.jpg",
        src: "./photo1.jpg",
        placeholderLabel: "public/photo1.jpg",
        alt: "Photo 1 of Aayush Dolasiya",
      },
      {
        id: "photo-2",
        title: "photo_02.jpg",
        src: "./photo2.jpg",
        placeholderLabel: "public/photo2.jpg",
        alt: "Photo 2 of Aayush Dolasiya",
      },
    ],
  },

  music: {
    title: "Now Playing",
    track: "[SONG NAME]",
    artist: "[ARTIST]",
    audioSrc: null as string | null,
    durationLabel: "0:00",
    note: "Drop public/music.mp3 to enable playback",
  },

  skills: [
    {
      category: "Core Frontend",
      items: ["HTML5", "CSS3", "JavaScript (ES6+)", "TypeScript", "React", "Next.js", "Tailwind CSS"],
    },
    {
      category: "UI, State & Performance",
      items: ["Responsive Design", "Framer Motion", "CSS Animations", "REST APIs", "Zustand / Context API", "Core Web Vitals", "Accessibility (a11y)"],
    },
    {
      category: "Workflow & Tools",
      items: ["Git", "GitHub", "Vite", "npm", "Vercel", "Chrome DevTools", "VS Code"],
    },
    {
      category: "AI Tools",
      items: ["Claude", "ChatGPT", "Antigravity"],
    },
  ] satisfies SkillGroup[],

  projects: [
    {
      id: "project-1",
      folderLabel: "Modern Furniture",
      name: "Modern. Furniture Brands",
      tldr: "A warm Scandinavian minimalist furniture storefront built with a zero-dependency Node.js backend and serverless Vercel architecture. Reduced image payload by 98.4% (45 MB → 711 KB) via WebP optimization, with a 4-angle product viewer, persistent cart/wishlist, Indian pincode serviceability checks, and Razorpay payment verification.",
      tech: "JavaScript, Tailwind CSS, Node.js, Upstash Redis, Vercel",
      repo: "https://github.com/AayushDolasiya/modern-furniture-store",
      live: "https://modern-furniture-store-five.vercel.app/",
      image: "./images/modern-furniture-store.jpg",
    },
    {
      id: "project-2",
      folderLabel: "Chatpata Chowk",
      name: "Chatpata Chowk — Indian Street Food Website",
      tldr: "An illustrated, zero-build vegetarian Indian street-food web app featuring animated rolling food carts, an interactive 32-dish searchable menu, combo auto-rickshaws, store locator map, event catering booking, and a full-screen cart (Aapki parchi) with WhatsApp checkout. Designed and built end-to-end with plain web technologies and custom interactive animations. Packs all optimized WebP production assets into ~3.2 MB with instant Vercel deployment.",
      tech: "HTML5, CSS3, Vanilla JavaScript, WebP, Schema.org JSON-LD, Vercel",
      repo: "https://github.com/AayushDolasiya/Chatpata-Chowk",
      live: "https://chatpata-chowk.vercel.app",
      image: "./images/chatpata-chowk.jpg",
    },
    {
      id: "project-3",
      folderLabel: "Cineva",
      name: "Cineva — Movie Discovery & Streaming-Style Showcase",
      tldr: "Cineva is a responsive, midnight-navy glassmorphism movie discovery app featuring 32 curated films across 8 global industries (Hollywood, Bollywood, Telugu, Tamil, Kannada, Malayalam, Korean, and Anime), with smart filtering by industry, mood, and genre, a Surprise Me roulette, and live search. Built solo end-to-end—covering UI/UX design, component architecture, state persistence, and media controls—using local metadata so it runs offline with zero API setup. Key highlights include a Ctrl+K command palette, a custom interactive trailer/video player (privacy-friendly YouTube embeds, playback speed/quality/CC menu, PiP, and Up Next), and localStorage-backed watch progress, likes, watchlist, and 5-star ratings.",
      tech: "React 18, JavaScript, Vite 6, Custom CSS (CSS variables & glassmorphism), Lucide React, localStorage, YouTube No-Cookie Embeds",
      repo: "https://github.com/AayushDolasiya/cineva-",
      live: "https://cineva-gilt.vercel.app/",
      image: "./images/cineva.png",
    },
  ] satisfies ProjectData[],

  finder: {
    favoritesLabel: "Favorites",
    favorites: [
      { id: "work", label: "Work" },
      { id: "about", label: "About Me" },
      { id: "resume", label: "Resume" },
      { id: "trash", label: "Trash" },
      { id: "projects", label: "Projects" },
    ],
    fileLabels: {
      repo: "GitHub repo",
      tldr: "TLDR.txt",
      live: "Live website",
    },
    searchPlaceholder: "Search files...",
    emptySearch: "No matching files.",
  },

  chat: {
    headerTitle: "Chat with Aayush",
    status: "Online",
    inputPlaceholder: "Type a message...",
    sendLabel: "Send message via email",
    questions: [
      {
        id: "q1",
        question: "What kind of developer are you?",
        answer: "A frontend developer who cares about how things look and how they feel to use.",
      },
      {
        id: "q2",
        question: "What inspires your interfaces?",
        answer: "[YOUR ANSWER]",
      },
      {
        id: "q3",
        question: "What's your process?",
        answer: "I understand the goal, sketch the layout, build small components, then test on real screens.",
      },
      {
        id: "q4",
        question: "How do you handle a tough bug?",
        answer: "I reproduce it, narrow it down, and take a short break if I'm stuck.",
      },
      {
        id: "q5",
        question: "Favourite kind of project?",
        answer: "[YOUR ANSWER]",
      },
      {
        id: "q6",
        question: "Why work with you?",
        answer: "[YOUR ANSWER]",
      },
    ] satisfies ChatQA[],
  },

  trash: {
    title: "Trash",
    subtitle: "I said don't look!",
    files: [
      {
        id: "domination",
        file: "World domination plan.txt",
        kind: "txt",
        joke: "Step 1: fix this div. Step 2: coming soon.",
      },
      {
        id: "bad-hair",
        file: "bad_hair_day.img",
        kind: "img",
        joke: "This file has been hidden for everyone's safety.",
      },
      {
        id: "rejected",
        file: "rejected_ideas.pdf",
        kind: "pdf",
        joke: "47 pages. No regrets.",
      },
      {
        id: "final-final",
        file: "portfolio_v1_final_FINAL.com",
        kind: "app",
        joke: "It was not final.",
      },
    ] satisfies TrashFile[],
  },

  smallWindows: {
    workTitle: "Work",
    workSubtitle: "3 project folders",
    contactTitle: "Contact",
    contactSubtitle: "Direct channels",
    skillsTitle: "Skills & Stack",
    skillsSubtitle: "Tools from my portfolio",
    availabilityTitle: "Availability",
    resumeTitle: "Resume.pdf",
    resumeMissingNote:
      "Add your PDF file to New Design/public/resume.pdf and update profile.resumeUrl in src/data/content.ts.",
    searchTitle: "Quick Search",
    searchPlaceholder: "Jump to a folder, project, or app...",
  },

  dock: {
    chat: { label: "Chat", tooltip: "open me" },
    mail: { label: "Mail", tooltip: "Contact" },
    photos: { label: "Photos", tooltip: "Photos" },
    music: { label: "Music", tooltip: "open me" },
    calendar: { label: "Calendar", tooltip: "Availability" },
    notes: { label: "Notes", tooltip: "To-do note" },
    browser: { label: "GitHub", tooltip: "GitHub" },
    camera: { label: "Camera", tooltip: "Photos" },
    settings: { label: "Skills", tooltip: "Skills" },
    work: { label: "Work", tooltip: "Work" },
  },
} as const;

export const isBracketPlaceholder = (value: string | undefined | null): boolean =>
  !value || (value.trim().startsWith("[") && value.trim().endsWith("]"));
