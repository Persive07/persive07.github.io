import type { ComponentType, ReactNode } from "react";
import { Icons } from "@/components/icons";
import { FileTextIcon } from "lucide-react";

// ---------------------------------------------------------------------------
// Everything on the website comes from this one file.
// Edit the text below and push to GitHub; the site rebuilds automatically.
// ---------------------------------------------------------------------------

type IconComponent = ComponentType<{ className?: string }>;

export interface SocialLink {
  name: string;
  url: string;
  icon: IconComponent;
}

export interface Experience {
  id: string;
  org: string;
  title: string;
  location?: string;
  dates: string;
  /** Image in /public, shown as a round logo. Initials are shown if missing. */
  logoUrl?: string;
  /** Let a round logo fill the whole circle instead of sitting inside padding. */
  logoFill?: boolean;
  /** Short text shown in the round badge when there is no logo image. */
  logoText?: string;
  description: string;
}

export interface Education {
  id: string;
  school: string;
  href?: string;
  logoUrl?: string;
  logoFill?: boolean;
  logoText?: string;
  /** One line per degree / result. */
  lines: string[];
  dates: string;
}

export interface Project {
  title: string;
  dates: string;
  description: string;
  tags: string[];
  /** Main link of the card (image and arrow). */
  href: string;
  /** Image in /public shown at the top of the card. */
  image: string;
  /** Which part of the image stays visible when it is cropped. */
  imagePosition?: "top" | "center";
  links: { type: string; href: string; icon: ReactNode }[];
}

export interface Photo {
  src: string;
  alt: string;
  /**
   * Where the photo goes on wider screens: one of the three columns, or
   * "wide" for the full-width strip under them.
   */
  column: 1 | 2 | 3 | "wide";
  /** Shape of the tile. The photo is cropped to fit it. */
  shape: "square" | "portrait" | "landscape" | "wide";
}

export interface Section {
  /** Anchor used in the URL and by the navigation bar (e.g. #about). */
  id: string;
  /** Short name: shown in the navigation bar and the small pill above the title. */
  label: string;
  /** Large heading of the section. */
  title: string;
}

export interface Hobby {
  name: string;
  detail?: string;
  href?: string;
}

export const DATA: {
  name: string;
  firstName: string;
  initials: string;
  url: string;
  description: string;
  /** Small badge shown under the description. */
  badge: string;
  /** Message shown when someone hovers over the badge. */
  badgeNote: string;
  /** Words that rotate in the line under the description. */
  rotatingPrefix: string;
  /** Resume PDF in /public, linked from the footer. */
  resumeUrl: string;
  summary: string;
  avatarUrl: string;
  interests: string[];
  sections: Section[];
  contact: {
    email: string;
    social: Record<string, SocialLink>;
  };
  work: Experience[];
  education: Education[];
  projects: Project[];
  hobbies: Hobby[];
  photos: Photo[];
} = {
  name: "Cherish Billa",
  firstName: "Cherish",
  initials: "CB",
  url: "https://persive07.github.io",
  description: "Data Science & AI undergrad at IIT Guwahati.",
  badge: "Incoming AI @ HP",
  badgeNote: "Offer received through IIT Guwahati placements, Dec 2026",
  rotatingPrefix: "Interested in",
  resumeUrl: "/resume.pdf",
  summary:
    "I'm a final-year B.Tech student in Data Science and Artificial Intelligence at IIT Guwahati, with a minor in Computer Science and Engineering. I'm interested in machine learning and computer vision, and in the software engineering it takes to turn ideas into products people actually use.",
  avatarUrl: "/me.jpeg",
  interests: [
    "Computer Vision",
    "Multimodal Learning",
    "Vision Language Models",
    "Machine Learning",
    "Edge Computing",
    "Computer Systems",
  ],
  // Order here = order in the navigation bar. Each id must match a section on the page.
  sections: [
    { id: "about", label: "About", title: "About Me" },
    { id: "work", label: "Experience", title: "Research & Industry" },
    { id: "education", label: "Academics", title: "Where I Study" },
    { id: "projects", label: "Projects", title: "Things I've Worked On" },
    { id: "hobbies", label: "Hobbies", title: "Beyond the Classroom" },
    { id: "photos", label: "Photos", title: "My Recent Travels" },
  ],
  contact: {
    email: "cherishbilla28@gmail.com",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/Persive07",
        icon: Icons.github,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/cherishb/",
        icon: Icons.linkedin,
      },
      Email: {
        name: "Email",
        url: "mailto:cherishbilla28@gmail.com",
        icon: Icons.email,
      },
    },
  },

  work: [
    {
      id: "btp",
      org: "Bachelor Thesis, IIT Guwahati",
      title: "Multimodal Deepfake Detection on Unseen Generators",
      location: "Guwahati, India",
      dates: "Aug 2026 – Present",
      logoUrl: "/iitg.png",
      logoFill: true,
      description:
        "Researching how to build a lightweight detector for multimodal deepfakes that works on unseen generators, under Dr. Prashant W. Patil.",
    },
    {
      id: "google",
      org: "Google",
      title: "Software Engineering Intern, Workspace Platforms",
      location: "Bengaluru, India",
      dates: "May 2026 – Jul 2026",
      logoUrl: "/google.svg",
      description:
        "Migrated the internal notification infrastructure to a centralized API endpoint. I created a new gRPC API, refactored legacy event handlers into a single routing layer, and added security policies and telemetry, cutting incoming traffic by 85% while preserving low-level event handling. I also wrote the production test plan and end-to-end integration tests, and shipped the migration and deprecation safely behind feature flags.",
    },
    {
      id: "hanyang",
      org: "Hanyang University",
      title: "Research Intern, under Prof. Frank C.-H. Rhee",
      location: "Seoul, South Korea",
      dates: "Dec 2025 – Jan 2026",
      logoUrl: "/hanyang.png",
      logoFill: true,
      description:
        "Developed a novel multi-dimensional Interval Type-2 Fuzzy C-Means algorithm to handle uncertainty in high-dimensional data. I extended the EIASC algorithm with random projections for type reduction and engineered a symmetry-breaking mechanism to escape saddle points. It reduced time complexity while reaching 83.45% accuracy on the 60-D Sonar dataset and up to 99.33% in image segmentation.",
    },
  ],

  education: [
    {
      id: "iitg",
      school: "Indian Institute of Technology Guwahati",
      href: "https://www.iitg.ac.in",
      logoUrl: "/iitg.png",
      logoFill: true,
      lines: [
        "B.Tech in Data Science and Artificial Intelligence · CGPA 9.28",
        "Minor in Computer Science and Engineering · CGPA 9.75",
      ],
      dates: "2023 – Present",
    },
  ],

  projects: [
    {
      title: "Multimodal Deepfake Detection on Unseen Generators",
      dates: "Aug 2026 – Present · Bachelor Thesis",
      description:
        "A lightweight detector for audio-visual talking-head deepfakes, built on frozen CLIP, DINOv3 and WavLM encoders. It combines appearance cues with a face–voice consistency score and reaches 94.52% accuracy on generators it never saw in training, ahead of the 11B-parameter Omni-Fake-R1 (86.52%) with 40× fewer parameters.",
      tags: ["Multimodal Learning", "Computer Vision", "CLIP", "DINOv3", "WavLM"],
      href: "/btp-poster.pdf",
      image: "/btp-poster.jpg",
      imagePosition: "top",
      links: [
        {
          type: "Poster",
          href: "/btp-poster.pdf",
          icon: <FileTextIcon className="size-3" />,
        },
      ],
    },
    {
      title: "J.P. Morgan Code for Good 2025: 1st Place",
      dates: "2025 · Hackathon",
      description:
        "Won first place at JPMorganChase's 24-hour Code for Good hackathon. Working with VisionSpring Foundation, a non-profit that brings affordable eyeglasses to underserved communities, our team built an MVP with centralized beneficiary data, inventory tracking with low-stock alerts, an impact dashboard, unified reporting and a chatbot for quick insights.",
      tags: ["React", "TypeScript", "Node.js", "Express", "MongoDB", "Tailwind CSS"],
      href: "https://www.linkedin.com/feed/update/urn:li:activity:7350966553716101120/",
      image: "/code-for-good.jpg",
      imagePosition: "center",
      links: [
        {
          type: "LinkedIn post",
          href: "https://www.linkedin.com/feed/update/urn:li:activity:7350966553716101120/",
          icon: <Icons.linkedin className="size-3" />,
        },
      ],
    },
  ],

  hobbies: [
    {
      name: "Competitive Programming",
      href: "https://codeforces.com/profile/persive_007",
    },
    { name: "Travelling and exploring new places" },
    { name: "Nature photography" },
    { name: "Watching cricket, football and Formula 1" },
    { name: "Playing different sports" },
    { name: "Trying out different cuisines" },
  ],

  // Columns line up best when columns 1 and 3 each have two "square" photos
  // and column 2 has one "portrait" photo above one "landscape" photo.
  photos: [
    { src: "/photos/snowy-park.jpg", alt: "Snow-covered park on a sunny winter day", column: 1, shape: "square" },
    { src: "/photos/winter-grass.jpg", alt: "Dry winter grass under bare trees", column: 1, shape: "square" },
    { src: "/photos/frozen-waterfall.jpg", alt: "Frozen waterfall between rocky cliffs", column: 2, shape: "portrait" },
    { src: "/photos/lantern-stream.jpg", alt: "Glowing lanterns reflected in a stream at night", column: 2, shape: "landscape" },
    { src: "/photos/red-maple.jpg", alt: "Red autumn maple against a blue sky", column: 3, shape: "square" },
    { src: "/photos/lake-houseboats.jpg", alt: "Houseboats on a lake lined with palm trees", column: 3, shape: "square" },
    { src: "/photos/beach-rider.jpg", alt: "A horse rider crossing a wide sandy beach", column: "wide", shape: "wide" },
  ],
};
