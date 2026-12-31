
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
  category: "NOT AVAILABLE",
  title: "How It All Began",
  description:
    "Some stories are better kept between two hearts, without needing to be told.",
  date: "A private chapter",
  icon: BookHeart,
  link: null,
  color: "rose",
  label: "Unavailable",
  comingSoon: true,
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
