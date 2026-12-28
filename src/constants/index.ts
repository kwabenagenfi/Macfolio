export type WindowKey =
  | "finder"
  | "contact"
  | "resume"
  | "safari"
  | "photos"
  | "terminal"
  | "txtfile"
  | "imgfile";

export interface NavLink {
  id: number;
  name: string;
  type: WindowKey;
}

export interface NavIcon {
  id: number;
  img: string;
}

// `href` is only present for dock apps that link out to an external site
// instead of opening an in-app window (see the "Deep Dive" entry below).
// When `href` is absent, `id` is guaranteed to be a valid `WindowKey`.
export interface DockApp {
  id: string;
  name: string;
  icon: string;
  canOpen: boolean;
  showOnMobile: boolean;
  href?: string;
}

export interface BlogPost {
  id: number;
  date: string;
  title: string;
  image: string;
  link: string;
}

export interface TechStackCategory {
  category: string;
  items: string[];
}

export interface Social {
  id: number;
  text: string;
  icon: string;
  bg: string;
  link: string;
}

export interface PhotosLink {
  id: number;
  icon: string;
  title: string;
}

export interface GalleryImage {
  id: number;
  img: string;
}

// --- Finder / location tree ---

export type FileType = "txt" | "url" | "img" | "fig" | "pdf";

interface BaseLocationNode {
  id: number;
  name: string;
  icon: string;
  position?: string;
}

export interface FolderNode extends BaseLocationNode {
  kind: "folder";
  children: LocationNode[];
  windowPosition?: string;
}

export interface TextFileNode extends BaseLocationNode {
  kind: "file";
  fileType: "txt";
  description: string[];
  subtitle?: string;
  image?: string;
}

export interface LinkFileNode extends BaseLocationNode {
  kind: "file";
  fileType: "url" | "fig";
  href: string;
}

export interface ImageFileNode extends BaseLocationNode {
  kind: "file";
  fileType: "img";
  imageUrl: string;
}

export interface PdfFileNode extends BaseLocationNode {
  kind: "file";
  fileType: "pdf";
  href?: string;
}

export type FileNode = TextFileNode | LinkFileNode | ImageFileNode | PdfFileNode;

export type LocationNode = FolderNode | FileNode;

export type RootLocationType = "work" | "about" | "resume" | "trash";

export interface RootLocation extends FolderNode {
  type: RootLocationType;
}

const navLinks: NavLink[] = [
  {
    id: 1,
    name: "Projects",
    type: "finder",
  },
  {
    id: 3,
    name: "Contact",
    type: "contact",
  },
  {
    id: 4,
    name: "Resume",
    type: "resume",
  },
];

const navIcons: NavIcon[] = [
  {
    id: 1,
    img: "/icons/wifi.svg",
  },
  {
    id: 2,
    img: "/icons/search.svg",
  },
  {
    id: 3,
    img: "/icons/user.svg",
  },
  {
    id: 4,
    img: "/icons/mode.svg",
  },
];

const dockApps: DockApp[] = [
  {
    id: "finder",
    name: "Portfolio",
    icon: "finder.png",
    canOpen: true,
    showOnMobile: true,
  },
  {
    id: "safari",
    name: "Articles",
    icon: "safari.png",
    canOpen: true,
    showOnMobile: true,
  },
  {
    id: "photos",
    name: "Gallery",
    icon: "photos.png",
    canOpen: true,
    showOnMobile: true,
  },
  {
    id: "contact",
    name: "Contact",
    icon: "contact.png",
    canOpen: true,
    showOnMobile: true,
  },
  {
    id: "terminal",
    name: "Skills",
    icon: "terminal.png",
    canOpen: true,
    showOnMobile: false,
  },
  {
    id: "deepdive",
    name: "Deep Dive",
    icon: "deepdive.svg",
    canOpen: false,
    showOnMobile: true,
    href: "https://kwabehagenfi.com",
  },
  {
    id: "trash",
    name: "Archive",
    icon: "trash.png",
    canOpen: false,
    showOnMobile: false,
  },
];

const blogPosts: BlogPost[] = [
  {
    id: 1,
    date: "Dec 2026",
    title:
      "Phomin: Building Delivery From the Street Up — 4,500 Deliveries in 2026, Dispatch Algorithms, and the Mino Robot",
    image: "/images/blog1.png",
    link: "https://kwabehagenfi.com",
  },
  {
    id: 2,
    date: "Sep 2026",
    title:
      "Walmart Global Tech: Software Engineering Intern, API Infrastructure + Delivery (Jun–Sep 2026)",
    image: "/images/blog2.png",
    link: "https://www.linkedin.com/in/kobe-kwabeha-genfi-a547182a3",
  },
  {
    id: 3,
    date: "2026",
    title:
      "Fomena AI Search: +54% Growth, From 3,500 to 5,400 — and a Focus on LLM Token Optimization & Robotic ML Inference",
    image: "/images/blog3.png",
    link: "https://github.com/kwabenagenfi",
  },
];

const techStack: TechStackCategory[] = [
  {
    category: "Focus",
    items: [
      "LLM Token Optimization",
      "Robotic ML Inference",
      "Dispatch / Logistics Algorithms",
    ],
  },
  {
    category: "Frontend",
    items: ["React.js", "Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    category: "Mobile",
    items: ["React Native", "Swift"],
  },
  {
    category: "Backend",
    items: ["Node.js", "Express", "Python", "Django", "Flask"],
  },
  {
    category: "Database",
    items: ["MySQL", "Firebase/Firestore"],
  },
  {
    category: "DevOps",
    items: ["Docker", "AWS", "GCP", "CI/CD"],
  },
  {
    category: "Dev Tools",
    items: ["Git", "GitHub", "VS Code"],
  },
];

const socials: Social[] = [
  {
    id: 1,
    text: "GitHub",
    icon: "/icons/github.svg",
    bg: "#f4656b",
    link: "https://github.com/kwabenagenfi",
  },
  {
    id: 2,
    text: "LinkedIn",
    icon: "/icons/linkedin.svg",
    bg: "#05b6f6",
    link: "https://www.linkedin.com/in/kobe-kwabeha-genfi-a547182a3",
  },
  {
    id: 3,
    text: "X",
    icon: "/icons/twitter.svg",
    bg: "#ff866b",
    link: "https://x.com/kobekgenfi",
  },
  {
    id: 4,
    text: "Website",
    icon: "/icons/search.svg",
    bg: "#1a7f4b",
    link: "https://kwabehagenfi.com",
  },
];

const photosLinks: PhotosLink[] = [
  {
    id: 1,
    icon: "/icons/gicon1.svg",
    title: "Library",
  },
  {
    id: 2,
    icon: "/icons/gicon2.svg",
    title: "Memories",
  },
  {
    id: 3,
    icon: "/icons/file.svg",
    title: "Places",
  },
  {
    id: 4,
    icon: "/icons/gicon4.svg",
    title: "People",
  },
  {
    id: 5,
    icon: "/icons/gicon5.svg",
    title: "Favorites",
  },
];

const gallery: GalleryImage[] = [
  {
    id: 1,
    img: "/images/gal1.png",
  },
  {
    id: 2,
    img: "/images/gal2.png",
  },
  {
    id: 3,
    img: "/images/gal3.png",
  },
  {
    id: 4,
    img: "/images/gal4.png",
  },
];

export {
  navLinks,
  navIcons,
  dockApps,
  blogPosts,
  techStack,
  socials,
  photosLinks,
  gallery,
};

const WORK_LOCATION: RootLocation = {
  id: 1,
  type: "work",
  name: "Work",
  icon: "/icons/work.svg",
  kind: "folder",
  children: [
    // ▶ Project 1
    {
      id: 20,
      name: "Mino Robot",
      icon: "/images/folder.png",
      kind: "folder",
      position: "top-10 left-5",
      windowPosition: "top-[5vh] left-5",
      children: [
        {
          id: 1,
          name: "Mino Robot.txt",
          icon: "/images/txt.png",
          kind: "file",
          fileType: "txt",
          position: "top-5 left-10",
          description: [
            "Phomin's delivery robot: LiDAR sensing, four hub wheels, and heated, sealed cargo, built toward Level 4 autonomy in defined operating areas.",
            "Robotic ML inference where latency, power, and safety are the constraints.."
          ],
        },
      ],
    },

    // ▶ Project 2
    {
      id: 21,
      name: "Dispatch/Logistics",
      icon: "/images/folder.png",
      kind: "folder",
      position: "top-10 left-80",
      windowPosition: "top-[12vh] left-7",
      children: [
        {
          id: 1,
          name: "Dispatch/Logistics.txt",
          icon: "/images/txt.png",
          kind: "file",
          fileType: "txt",
          position: "top-5 left-10",
          description: [
            "Dispatch, routing, batching, and ETA algorithms for Phomin — sharper, more efficient logistical routes and combinations, one food delivery at a time.",
            "Grounded in 4,500 deliveries I completed by myself in 2026.."
          ],
        },
      ],
    },

    // ▶ Project 3
    {
      id: 22,
      name: "iMessage Instinct Agent",
      icon: "/images/folder.png",
      kind: "folder",
      position: "top-52 left-5",
      windowPosition: "top-[20vh] left-5",
      children: [
        {
          id: 1,
          name: "iMessage Instinct Agent.txt",
          icon: "/images/txt.png",
          kind: "file",
          fileType: "txt",
          position: "top-5 left-10",
          description: [
            "Phomin's iMessage contact and dietary agent: a customer agent that knows the person, their food, and their order — built as a direct Instinct competitor, with guardrails mapped before scale.."
          ],
        },
      ],
    },

    // ▶ Project 4
    {
      id: 23,
      name: "Inference Labs",
      icon: "/images/folder.png",
      kind: "folder",
      position: "top-52 right-80",
      windowPosition: "top-[20vh] left-7",
      children: [
        {
          id: 1,
          name: "Inference Labs.txt",
          icon: "/images/txt.png",
          kind: "file",
          fileType: "txt",
          position: "top-5 left-10",
          description: [
            "Born from the Instinct agent and LLM work: hands-on labs on token optimization, KV cache, decoding, batching, precision, and p99 latency — how models run fast, measured instead of guessed.."
          ],
        },
      ],
    },

    // ▶ Project 5
    {
      id: 24,
      name: "College Radio",
      icon: "/images/folder.png",
      kind: "folder",
      position: "top-52 left-80",
      windowPosition: "top-[33vh] left-7",
      children: [
        {
          id: 1,
          name: "College Radio.txt",
          icon: "/images/txt.png",
          kind: "file",
          fileType: "txt",
          position: "top-5 left-10",
          description: [
            "My lead passion project: a cross-platform playlist converter between Apple Music and Spotify, with local-event discovery and ticketing.",
            "React Native, Python parsing backend, competitive research against Airbuds/AirbudFM.."
          ],
        },
      ],
    },

    // ▶ Project 6
    {
      id: 25,
      name: "ANIM",
      icon: "/images/folder.png",
      kind: "folder",
      position: "top-80 left-5",
      windowPosition: "top-[33vh] left-5",
      children: [
        {
          id: 1,
          name: "ANIM.txt",
          icon: "/images/txt.png",
          kind: "file",
          fileType: "txt",
          position: "top-5 left-10",
          description: [
            "Chief Technical Officer / co-founder of a sports-recruiting platform, leading a team of 4 developers: athlete progress-tracking plus ANIM Scout, the recruiter feed with save/watchlist profiles and direct messaging.."
          ],
        },
      ],
    },
  ],
};

const ABOUT_LOCATION: RootLocation = {
  id: 2,
  type: "about",
  name: "About me",
  icon: "/icons/info.svg",
  kind: "folder",
  children: [
    {
      id: 1,
      name: "kobe.png",
      icon: "/images/image.png",
      kind: "file",
      fileType: "img",
      position: "top-10 left-5",
      imageUrl: "/images/kobe-1.jpg",
    },
    {
      id: 2,
      name: "kobe-2.png",
      icon: "/images/image.png",
      kind: "file",
      fileType: "img",
      position: "top-28 right-72",
      imageUrl: "/images/kobe-2.jpg",
    },
    {
      id: 4,
      name: "about-me.txt",
      icon: "/images/txt.png",
      kind: "file",
      fileType: "txt",
      position: "top-60 left-5",
      subtitle: "Founder & Architect, Phomin",
      image: "/images/kobe-1.jpg",
      description: [
        "Hey! I'm Kwabena \"Kobe\" Genfi 🤟🏾 — founder and architect of Phomin, building delivery from the street up in San Francisco (Dec 2026).",
        "In 2026 I completed 4,500 deliveries by myself, then started building the system on top of that experience: dispatch and logistics algorithms, and Mino, Phomin's delivery robot.",
        "Before Phomin: Software Engineering Intern at Walmart Global Tech (Jun–Sep 2026, API Infrastructure + Delivery), and Fomena, where AI search grew +54% (3,500 → 5,400).",
        "Studying Computer Science with a minor in Mathematics at the University of Cincinnati (UC Berkeley on hold). Current focus: LLM token optimization and robotic ML inference.",
        "Find me at kwabehagenfi.com, on GitHub, and on LinkedIn.",
      ],
    },
  ],
};

const RESUME_LOCATION: RootLocation = {
  id: 3,
  type: "resume",
  name: "Resume",
  icon: "/icons/file.svg",
  kind: "folder",
  children: [
    {
      id: 1,
      name: "Resume.pdf",
      icon: "/images/pdf.png",
      kind: "file",
      fileType: "pdf",
    },
  ],
};

const TRASH_LOCATION: RootLocation = {
  id: 4,
  type: "trash",
  name: "Trash",
  icon: "/icons/trash.svg",
  kind: "folder",
  children: [
    {
      id: 1,
      name: "trash1.png",
      icon: "/images/image.png",
      kind: "file",
      fileType: "img",
      position: "top-10 left-10",
      imageUrl: "/images/trash-1.png",
    },
    {
      id: 2,
      name: "trash2.png",
      icon: "/images/image.png",
      kind: "file",
      fileType: "img",
      position: "top-40 left-80",
      imageUrl: "/images/trash-2.png",
    },
  ],
};

export const locations: Record<RootLocationType, RootLocation> = {
  work: WORK_LOCATION,
  about: ABOUT_LOCATION,
  resume: RESUME_LOCATION,
  trash: TRASH_LOCATION,
};

const INITIAL_Z_INDEX = 1000;

const WINDOW_CONFIG: Record<
  WindowKey,
  { isOpen: boolean; zIndex: number; data: FileNode | null }
> = {
  finder: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  contact: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  resume: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  safari: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  photos: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  terminal: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  txtfile: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  imgfile: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
};

export { INITIAL_Z_INDEX, WINDOW_CONFIG };
