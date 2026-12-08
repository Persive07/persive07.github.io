import type { ComponentType, ReactNode } from "react";
import { DeepfakeCover } from "@/components/deepfake-cover";
import { DEEPFAKE_COVER_ASPECT } from "@/components/deepfake-cover-shape";
import {
  SEGMENTATION_COVER_ASPECT,
  SegmentationCover,
} from "@/components/segmentation-cover";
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
  /** Main link (image and title). Leave out when there is nothing to link to. */
  href?: string;
  /** Image in /public shown beside the text. */
  image?: string;
  /** A custom illustration shown instead of the image. */
  cover?: ReactNode;
  /** Which part of the image stays visible when it is cropped. */
  imagePosition?: "top" | "center";
  /** Shape of the image frame (width ÷ height). Defaults to 5 ÷ 3. */
  aspect?: number;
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
  /**
   * Which part of the photo to keep when a tile crops it, as a CSS
   * object-position (e.g. "left", "30% 50%"). Default: the centre.
   */
  focus?: string;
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
  /** Little move the word makes on hover or tap (see globals.css). */
  move?: "takeoff" | "flash" | "swing" | "bounce" | "zoom" | "hop" | "wiggle";
  detail?: string;
  href?: string;
}

export const DATA: {
  name: string;
  firstName: string;
  initials: string;
  url: string;
  description: string;
  /** Short line shown under the description (with a light sweeping across it). */
  badge: string;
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
    "Edge AI",
    "Computer Systems",
  ],
  // Order here = order in the navigation bar. Each id must match a section on the page.
  sections: [
    { id: "about", label: "About", title: "About Me" },
    { id: "work", label: "Experience", title: "Industry & Research" },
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
      org: "IIT Guwahati",
      title: "Undergrad Researcher, under Prof. Prashant W. Patil",
      location: "Guwahati, India",
      dates: "Aug 2026 – Present",
      logoUrl: "/iitg.png",
      logoFill: true,
      description:
        "Bachelor thesis: building a lightweight detector for audio-visual deepfakes that still works on generators it never saw in training.",
    },
    {
      id: "google",
      org: "Google",
      title: "Software Engineering Intern",
      location: "Bengaluru, India",
      dates: "May 2026 – Jul 2026",
      logoUrl: "/google.svg",
      description:
        "Moved an internal notification system onto a new centralized gRPC API, cutting incoming traffic by 85%, and shipped the migration safely behind feature flags.",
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
        "Developed a new multi-dimensional interval type-2 fuzzy C-means algorithm for clustering uncertain, high-dimensional data (more under Projects).",
    },
  ],

  education: [
    {
      id: "iitg",
      school: "Indian Institute of Technology Guwahati",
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
      href: "/btp-poster.pdf",
      cover: <DeepfakeCover />,
      aspect: DEEPFAKE_COVER_ASPECT,
      links: [
        {
          type: "Poster",
          href: "/btp-poster.pdf",
          icon: <FileTextIcon className="size-3" />,
        },
      ],
    },
    {
      title: "Multi-Dimensional Interval Type-2 Fuzzy C-Means",
      dates: "Dec 2025 – Jan 2026 · Research Internship",
      description:
        "A fuzzy clustering algorithm for uncertain, high-dimensional data. Standard interval type-2 fuzzy C-means handles each feature separately, which treats every cluster as an upright box and ignores how features relate. Ours handles all features together, so it follows each cluster's real shape: 83.45% on the 60-dimensional Sonar dataset, up to 99.33% on image segmentation, and lower time complexity.",
      cover: <SegmentationCover />,
      aspect: SEGMENTATION_COVER_ASPECT,
      links: [],
    },
    {
      title: "JPMorganChase Code for Good: 1st Place",
      dates: "Jul 2025 · Hackathon",
      description:
        "Won first place at JPMorganChase's 24-hour Code for Good hackathon. Working with VisionSpring Foundation, a non-profit that brings affordable eyeglasses to underserved communities, our team built an MVP with centralized beneficiary data, inventory tracking with low-stock alerts, an impact dashboard, unified reporting and a chatbot for quick insights.",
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
    { name: "Travelling", move: "takeoff" },
    { name: "Photography", move: "flash" },
    { name: "Cricket", move: "swing" },
    { name: "Football", move: "bounce" },
    { name: "F1", move: "zoom" },
    { name: "Playing Sports", move: "hop" },
    { name: "Foodie", move: "wiggle" },
  ],

  // Columns line up best when columns 1 and 3 each have two "square" photos
  // and column 2 has one "portrait" photo above one "landscape" photo.
  photos: [
    { src: "/photos/snowy-park.jpg", alt: "Snow-covered park on a sunny winter day", column: 1, shape: "square" },
    { src: "/photos/coastal-lagoon.jpg", alt: "A lagoon and a long sandbar meeting the sea, seen from above", column: 1, shape: "square" },
    { src: "/photos/frozen-waterfall.jpg", alt: "Frozen waterfall between rocky cliffs", column: 2, shape: "portrait" },
    { src: "/photos/pokemon-lanterns.jpg", alt: "Magikarp lanterns and a Gyarados lantern with Pikachu, glowing over a stream at night", column: 2, shape: "landscape", focus: "left" },
    { src: "/photos/red-maple.jpg", alt: "Red autumn maple against a blue sky", column: 3, shape: "square" },
    { src: "/photos/lake-houseboats.jpg", alt: "Houseboats on a lake lined with palm trees", column: 3, shape: "square" },
    { src: "/photos/beach-rider.jpg", alt: "A horse rider crossing a wide sandy beach", column: "wide", shape: "wide" },
  ],
};
