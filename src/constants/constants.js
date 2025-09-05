import viberr from "../assets/viberr.png";
import freshBurger from "../assets/fresh-burger.png";
import hipsster from "../assets/hipsster.png";
import fitlift from "../assets/fitlift.png";
import checkMarkIconDark from "../assets/checkmark-dark.svg";
import checkMarkIconLight from "../assets/checkmark-light.svg";

export const projects = [
  { id: 1, name: "Viberr", description: "Streaming App", image: viberr },
  {
    id: 2,
    name: "Fresh Burger",
    description: "Restaurant Shop",
    image: freshBurger,
  },
  { id: 3, name: "Hipsster", description: "Glasses Shop", image: hipsster },
  { id: 4, name: "FitLift", description: "Fitness App", image: fitlift },
];

export const skills = [
  {
    id: 1,
    name: "HTML",
    category: "Language",
    icon: { dark: checkMarkIconDark, light: checkMarkIconLight },
  },
  {
    id: 2,
    name: "CSS",
    category: "Language",
    icon: { dark: checkMarkIconDark, light: checkMarkIconLight },
  },
  {
    id: 3,
    name: "JavaScript",
    category: "Language",
    icon: { dark: checkMarkIconDark, light: checkMarkIconLight },
  },
  {
    id: 4,
    name: "React.js",
    category: "Framework/Library",
    icon: { dark: checkMarkIconDark, light: checkMarkIconLight },
  },
  {
    id: 5,
    name: "Context API",
    category: "Framework/Library",
    icon: { dark: checkMarkIconDark, light: checkMarkIconLight },
  },
  {
    id: 6,
    name: "Redux Toolkit",
    category: "Framework/Library",
    icon: { dark: checkMarkIconDark, light: checkMarkIconLight },
  },
  {
    id: 7,
    name: "TailwindCSS",
    category: "Framework/Library",
    icon: { dark: checkMarkIconDark, light: checkMarkIconLight },
  },
  {
    id: 8,
    name: "Git & GitHub",
    category: "Version Control",
    icon: { dark: checkMarkIconDark, light: checkMarkIconLight },
  },
];
