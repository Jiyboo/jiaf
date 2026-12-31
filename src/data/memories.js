
import {
  Gift,
  Camera,
  Instagram,
  Mail,
} from "lucide-react";

export const memories = [
  {
    number: "01",
    category: "SPECIAL DAY",
    title: "First Anniversary",
    description:
      "A little celebration of the day our beautiful story began.",
    date: "Our special day",
    icon: Gift,
    link: "https://1stjiaf.vercel.app/",
    color: "pink",
    label: "Anniversary",
  },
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
  {
    number: "03",
    category: "OUR SOCIALS",
    title: "Find Us Here",
    description:
      "Two different profiles, two individual stories, connected by one beautiful journey.",
    date: "A little glimpse of us",
    icon: Instagram,
    color: "rose",
    label: "Instagram",
    socialLinks: [
      {
        name: "Afsal",
        username: "@afsl.co",
        link: "https://www.instagram.com/afsl.co/",
      },
      {
        name: "Jijie",
        username: "@07jijie_",
        link: "https://www.instagram.com/07jijie_/",
      },
    ],
  },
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
