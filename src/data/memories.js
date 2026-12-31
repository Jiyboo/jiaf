
import {
  Gift,
  Camera,
  BookHeart,
  Mail,
} from "lucide-react";

export const memories = [
  // 01 - OUR ANNIVERSARIES
  {
    number: "01",
    category: "OUR JOURNEY",
    title: "Our Anniversaries",
    description:
      "Every year, another chapter of our love story. A collection of moments, memories, and milestones we share together.",
    date: "Growing together, year by year",
    icon: Gift,
    color: "pink",
    label: "Anniversary",

    anniversaries: [
      {
        year: "01",
        title: "First Anniversary",
        description: "Our first year together.",
        link: "https://1stjiaf.vercel.app/",
      },
      {
        year: "02",
        title: "Second Anniversary",
        description: "Another year of us.",
        link: null,
      },
      {
        year: "03",
        title: "Third Anniversary",
        description: "Three years of memories.",
        link: null,
      },
      {
        year: "04",
        title: "Fourth Anniversary",
        description: "Our story continues.",
        link: null,
      },
    ],
  },

  // 02 - INTERACTIVE EXPERIENCE
  {
    number: "02",
    category: "INTERACTIVE EXPERIENCE",
    title: "Two in Motion",
    description:
      "Two souls, one little interaction. A playful experience that brings our presence to life through movement.",
    date: "A special interaction",
    icon: Camera,
    link: "https://motionjiaf.vercel.app/",
    color: "cream",
    label: "Interaction",
  },

  // 03 - SOCIAL MEDIA
  {
    number: "03",
    category: "OUR SOCIALS",
    title: "Find Us Here",
    description:
      "Two different profiles, two individual stories, connected by one beautiful journey.",
    date: "A little glimpse of us",
    icon: BookHeart,
    color: "rose",
    label: "Instagram",

    socialLinks: [
      {
        name: "Afsal",
        username: "@afsl.co",
        link: "https://www.instagram.com/afsl.co/",
      },
      {
        name: "Mujianti",
        username: "@07jijie_",
        link: "https://www.instagram.com/07jijie_/",
      },
    ],
  },

  // 04 - COMING SOON
  {
    number: "04",
    category: "NOT AVAILABLE",
    title: "Letters For You",
    description:
      "Some feelings don't need letters. They simply live quietly in the heart.",
    date: "A private collection",
    icon: Mail,
    link: null,
    color: "lavender",
    label: "Unavailable",
    comingSoon: true,
  },
];
