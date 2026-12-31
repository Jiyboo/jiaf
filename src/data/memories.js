
import {
  Gift,
  Camera,
  BookHeart,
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
  category: "COMING SOON",
  title: "How It All Began",
  description:
    "Our story is still waiting to be told. A beautiful chapter will be revealed soon.",
  date: "Coming soon",
  icon: BookHeart,
  link: null,
  color: "rose",
  label: "Coming Soon",
  comingSoon: true,
},
{
  number: "04",
  category: "COMING SOON",
  title: "Letters For You",
  description:
    "A collection of heartfelt words and little love letters, coming soon.",
  date: "Coming soon",
  icon: Mail,
  link: null,
  color: "lavender",
  label: "Coming Soon",
  comingSoon: true,
},
];
