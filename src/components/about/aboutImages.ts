// src/components/aboutImages.ts
export type AboutImage = {
  src: string;
  alt: string;
};

import img1 from "../../assets/imgs/about1.png";
import img2 from "../../assets/imgs/about2.png";
import img3 from "../../assets/imgs/about3.png";

export const aboutImages: AboutImage[] = [
  { src: img1, alt: "Shark Tank Presentation" },
  { src: img2, alt: "Team Image 1" },
  { src: img3, alt: "Team Image 2" },
];
