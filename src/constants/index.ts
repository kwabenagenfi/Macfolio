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
    date: "Sep 2, 2025",
    title:
      "TypeScript Explained: What It Is, Why It Matters, and How to Master It",
    image: "/images/blog1.png",
    link: "https://jsmastery.com/blog/typescript-explained-what-it-is-why-it-matters-and-how-to-master-it",
  },
  {
    id: 2,
    date: "Aug 28, 2025",
    title: "The Ultimate Guide to Mastering Three.js for 3D Development",
    image: "/images/blog2.png",
    link: "https://jsmastery.com/blog/the-ultimate-guide-to-mastering-three-js-for-3d-development",
  },
  {
    id: 3,
    date: "Aug 15, 2025",
    title: "The Ultimate Guide to Mastering GSAP Animations",
    image: "/images/blog3.png",
    link: "https://jsmastery.com/blog/the-ultimate-guide-to-mastering-gsap-animations",
  },
];

const techStack: TechStackCategory[] = [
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
    link: "https://www.linkedin.com/in/kwabeha-genfi-a547182a3",
  },
  {
    id: 3,
    text: "X",
    icon: "/icons/twitter.svg",
    bg: "#ff866b",
    link: "https://x.com/kobekgenfi",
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
      id: 5,
      name: "Fomena",
      icon: "/images/folder.png",
      kind: "folder",
      position: "top-10 left-5",
      windowPosition: "top-[5vh] left-5",
      children: [
        {
          id: 1,
          name: "Fomena Project.txt",
          icon: "/images/txt.png",
          kind: "file",
          fileType: "txt",
          position: "top-5 left-10",
          description: [
            "Software Engineer Intern at Fomena, working on a team that deployed the Fomena auction app and, more recently, an AI search engine for finding cars in your local area.",
            "Contributed across the web and mobile applications, gaining hands-on experience in full-stack development with React, Node.js, Firebase, and AWS.",
            "Also built FomenaPortal, a React Native app, including handling iOS ad hoc distribution (UDID registration, provisioning profiles, Diawi builds through Xcode) for internal testing.",
            "One memorable debugging session: tracking down why images from Firebase Storage weren't displaying on FomenaPortal despite valid URLs in Firestore.",
          ],
        },
        {
          id: 4,
          name: "fomena.png",
          icon: "/images/image.png",
          kind: "file",
          fileType: "img",
          position: "top-52 right-80",
          imageUrl: "/images/project-1.png",
        },
      ],
    },

    // ▶ Project 2
    {
      id: 6,
      name: "Sam Tires Web App",
      icon: "/images/folder.png",
      kind: "folder",
      position: "top-52 right-80",
      windowPosition: "top-[20vh] left-7",
      children: [
        {
          id: 1,
          name: "Sam Tires Project.txt",
          icon: "/images/txt.png",
          kind: "file",
          fileType: "txt",
          position: "top-5 right-10",
          description: [
            "Contract web application developer for Sam Tires, a local tire business based in Cincinnati and Atlanta.",
            "Built and shipped the business's customer-facing web application, handling everything from planning to delivery as the sole contracted developer.",
            "Focused on a clean, fast experience so customers could find what they needed without friction.",
          ],
        },
        {
          id: 4,
          name: "sam-tires.png",
          icon: "/images/image.png",
          kind: "file",
          fileType: "img",
          position: "top-52 left-80",
          imageUrl: "/images/project-2.png",
        },
      ],
    },

    // ▶ Project 3
    {
      id: 7,
      name: "Sichauns Palace App",
      icon: "/images/folder.png",
      kind: "folder",
      position: "top-10 left-80",
      windowPosition: "top-[33vh] left-7",
      children: [
        {
          id: 1,
          name: "Sichauns Palace Project.txt",
          icon: "/images/txt.png",
          kind: "file",
          fileType: "txt",
          position: "top-5 left-10",
          description: [
            "Contracted mobile application developer for Sichauns Palace, a local food business.",
            "Built a mobile app for internal affairs — inventory and order tracking — so staff could manage stock and orders from one place.",
            "Worked directly with the business to translate their day-to-day operations into a simple, reliable mobile workflow.",
          ],
        },
        {
          id: 4,
          name: "sichauns-palace.png",
          icon: "/images/image.png",
          kind: "file",
          fileType: "img",
          position: "top-52 right-80",
          imageUrl: "/images/project-3.png",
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
      subtitle: "Meet the Developer Behind the Code",
      image: "/images/kobe-1.jpg",
      description: [
        "Hey! I'm Kwabena \"Kobe\" Genfi 🤟🏾. Born in Brooklyn, raised in Queens, and I spent most of my formative years in Ghana before returning to the US for higher education.",
        "I'm studying Computer Science with a minor in Mathematics at the University of Cincinnati, working towards a Master's in Artificial Intelligence, with a focus on backend development and robotic systems.",
        "Outside of code, you'll catch me playing football, making beats, cooking, or traveling — I'm big on clean UI, good UX, and writing code that doesn't need a search party to debug.",
        "My goal is to grow into a DevOps/Platform engineering role, and I'd love to earn a PhD in machine learning someday.",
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
