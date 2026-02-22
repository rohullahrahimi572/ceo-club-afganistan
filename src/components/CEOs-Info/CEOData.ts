import {
  faLaptopCode,
  faPaintBrush,
  faPuzzlePiece,
  faTools,
} from "@fortawesome/free-solid-svg-icons";
import img1 from "../../assets/imgs/gallary7.png";
import img2 from "../../assets/imgs/gallary3.png";
import img3 from "../../assets/imgs/gallary6.png";
import img4 from "../../assets/imgs/gallary10.png";

export interface CourseType {
  id: number;
  icon: any;
  title: string;
  title2: string;
  description: string;
  descriptionIntro: string;
  description2: string;
  image: string;
  about: string[];
  education: string[];
  languages: string[];
  btn: string;
}

const courseData: CourseType[] = [
  {
    id: 1,
    icon: faPuzzlePiece,
    title: "Dr. Sayed Katimi",
    btn: "Portfolio",
    title2: "30+ Years of Medical Experience",
    description:
      "Dr. Katimi is a highly respected cardiologist with extensive experience.",
    descriptionIntro:
      "Dr. Katimi is a highly respected cardiologist with extensive experience. in diagnosing and treating heart-related conditions. His dedication to patient care is unmatched.",
    description2:
      " Graduated from Kabul Medical University and received specialized training in Germany and India. Currently heads the cardiology department at Adee Hospital. hi",

    image: img1,
    about: [
      "  Lorem ipsum dolor sit amet consectetur adipisicing elit. Iure, venia modi quod repellat fugiat voluptas et nam similique fugit minusquisquam nisi quibusdam itaque quos expedita. Quo tempora irepellat...",
    ],
    education: [
      "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Aspernatur aliquam facilis ad, unde nesciunt alias quam neque fugit odio, corporis voluptatem blanditiis in, sint veniam nobis magni quasi. Facilis, reprehenderit? Lorem ipsum dolor sit amet consectetur, adipisicing elit. Aspernatur aliquam facilis ad, unde nesciunt alias quam neque fugit odio, corporis voluptatem blanditiis in, sint veniam nobis magni quasi. Facilis, reprehenderit?Lorem ipsum dolor sit amet consectetur, adipisicing elit. Aspernatur aliquam facilis ad, unde nesciunt alias quam neque fugit odio, corporis voluptatem blanditiis in, nobis magni quasi. Facilis, reprehenderit? Lorem ipsum dolor sit amet consectetur, adipisicing elit. Aspernatur aliquam facilis ad, unde nesciunt alias t amet consectetur, adipisicing elit. Aspernatur aliquam facilis ad, unde nesciunt alias  aliquam facilis ad, unde nesciunt alias  ",
    ],
    languages: ["Dari", "Pashto", "English", "German"],
  },
  {
    id: 2,
    icon: faTools,
    title: "Dr. Nabila Ahmadzai",
    title2: "20 Years in Women’s Health",
    btn: "Leran More",
    description:
      "Dr. Katimi is a highly respected cardiologist with extensive experience.",
    descriptionIntro:
      "Dr. Katimi is a highly respected cardiologist with extensive experience. in diagnosing and treating heart-related conditions. His dedication to patient care is unmatched.",
    description2:
      "Completed her MD in Turkey, and has been serving in both public and private hospitals across Afghanistan for two decades.",
    image: img2,
    about: [
      "  Lorem ipsum dolor sit amet consectetur adipisicing elit. Iure, venia modi quod repellat fugiat voluptas et nam similique fugit minusquisquam nisi quibusdam itaque quos expedita. Quo tempora irepellat...",
    ],
    education: [
      "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Aspernatur aliquam facilis ad, unde nesciunt alias quam neque fugit odio, corporis voluptatem blanditiis in, sint veniam nobis magni quasi. Facilis, reprehenderit? Lorem ipsum dolor sit amet consectetur, adipisicing elit. Aspernatur aliquam facilis ad, unde nesciunt alias quam neque fugit odio, corporis voluptatem blanditiis in, sint veniam nobis magni quasi. Facilis, reprehenderit?Lorem ipsum dolor sit amet consectetur, adipisicing elit. Aspernatur aliquam facilis ad, unde nesciunt alias quam neque fugit odio, corporis voluptatem blanditiis in, nobis magni quasi. Facilis, reprehenderit? Lorem ipsum dolor sit amet consectetur, adipisicing elit. Aspernatur aliquam facilis ad, unde nesciunt alias t amet consectetur, adipisicing elit. Aspernatur aliquam facilis ad, unde nesciunt alias  aliquam facilis ad, unde nesciunt alias  ",
    ],
    languages: ["Dari", "English", "Turkish"],
  },
  {
    id: 3,
    icon: faLaptopCode,
    title: "Dr. Farhad Barakzai",
    title2: "Expert in Pediatric Care",
    btn: "Portfolio",
    description:
      "Dr. Katimi is a highly respected cardiologist with extensive experience.",
    descriptionIntro:
      "Dr. Katimi is a highly respected cardiologist with extensive experience. in diagnosing and treating heart-related conditions. His dedication to patient care is unmatched.",
    description2:
      "Studied pediatrics in Malaysia and has worked with international NGOs focusing on child health in rural areas.",
    image: img3,
    about: [
      "  Lorem ipsum dolor sit amet consectetur adipisicing elit. Iure, venia modi quod repellat fugiat voluptas et nam similique fugit minusquisquam nisi quibusdam itaque quos expedita. Quo tempora irepellat...",
    ],
    education: [
      "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Aspernatur aliquam facilis ad, unde nesciunt alias quam neque fugit odio, corporis voluptatem blanditiis in, sint veniam nobis magni quasi. Facilis, reprehenderit? Lorem ipsum dolor sit amet consectetur, adipisicing elit. Aspernatur aliquam facilis ad, unde nesciunt alias quam neque fugit odio, corporis voluptatem blanditiis in, sint veniam nobis magni quasi. Facilis, reprehenderit?Lorem ipsum dolor sit amet consectetur, adipisicing elit. Aspernatur aliquam facilis ad, unde nesciunt alias quam neque fugit odio, corporis voluptatem blanditiis in, nobis magni quasi. Facilis, reprehenderit? Lorem ipsum dolor sit amet consectetur, adipisicing elit. Aspernatur aliquam facilis ad, unde nesciunt alias t amet consectetur, adipisicing elit. Aspernatur aliquam facilis ad, unde nesciunt alias  aliquam facilis ad, unde nesciunt alias  ",
    ],
    languages: ["Pashto", "English", "Malay"],
  },
  {
    id: 4,
    icon: faPaintBrush,
    title: "Dr. Laila Hamidi",
    title2: "Specialist in Dermatology",
    btn: "Our Orgnazition",
    description:
      "Dr. Katimi is a highly respected cardiologist with extensive experience.",
    descriptionIntro:
      "Dr. Katimi is a highly respected cardiologist with extensive experience. in diagnosing and treating heart-related conditions. His dedication to patient care is unmatched.",
    description2:
      "Graduated from the American University of Beirut, with over 15 years of experience in treating skin diseases.",
    image: img4,
    about: [
      "  Lorem ipsum dolor sit amet consectetur adipisicing elit. Iure, venia modi quod repellat fugiat voluptas et nam similique fugit minusquisquam nisi quibusdam itaque quos expedita. Quo tempora irepellat...",
    ],
    education: [
      "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Aspernatur aliquam facilis ad, unde nesciunt alias quam neque fugit odio, corporis voluptatem blanditiis in, sint veniam nobis magni quasi. Facilis, reprehenderit? Lorem ipsum dolor sit amet consectetur, adipisicing elit. Aspernatur aliquam facilis ad, unde nesciunt alias quam neque fugit odio, corporis voluptatem blanditiis in, sint veniam nobis magni quasi. Facilis, reprehenderit?Lorem ipsum dolor sit amet consectetur, adipisicing elit. Aspernatur aliquam facilis ad, unde nesciunt alias quam neque fugit odio, corporis voluptatem blanditiis in, nobis magni quasi. Facilis, reprehenderit? Lorem ipsum dolor sit amet consectetur, adipisicing elit. Aspernatur aliquam facilis ad, unde nesciunt alias t amet consectetur, adipisicing elit. Aspernatur aliquam facilis ad, unde nesciunt alias  aliquam facilis ad, unde nesciunt alias  ",
    ],
    languages: ["Dari", "Arabic", "English"],
  },
  {
    id: 5,
    icon: faPaintBrush,
    title: "Dr. Laila Hamidi",
    title2: "Specialist in Dermatology",
    btn: "Our Orgnazition",
    description:
      "Dr. Katimi is a highly respected cardiologist with extensive experience.",
    descriptionIntro:
      "Dr. Katimi is a highly respected cardiologist with extensive experience. in diagnosing and treating heart-related conditions. His dedication to patient care is unmatched.",
    description2:
      "Graduated from the American University of Beirut, with over 15 years of experience in treating skin diseases.",
    image: img4,
    about: [
      "  Lorem ipsum dolor sit amet consectetur adipisicing elit. Iure, venia modi quod repellat fugiat voluptas et nam similique fugit minusquisquam nisi quibusdam itaque quos expedita. Quo tempora irepellat...",
    ],
    education: [
      "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Aspernatur aliquam facilis ad, unde nesciunt alias quam neque fugit odio, corporis voluptatem blanditiis in, sint veniam nobis magni quasi. Facilis, reprehenderit? Lorem ipsum dolor sit amet consectetur, adipisicing elit. Aspernatur aliquam facilis ad, unde nesciunt alias quam neque fugit odio, corporis voluptatem blanditiis in, sint veniam nobis magni quasi. Facilis, reprehenderit?Lorem ipsum dolor sit amet consectetur, adipisicing elit. Aspernatur aliquam facilis ad, unde nesciunt alias quam neque fugit odio, corporis voluptatem blanditiis in, nobis magni quasi. Facilis, reprehenderit? Lorem ipsum dolor sit amet consectetur, adipisicing elit. Aspernatur aliquam facilis ad, unde nesciunt alias t amet consectetur, adipisicing elit. Aspernatur aliquam facilis ad, unde nesciunt alias  aliquam facilis ad, unde nesciunt alias  ",
    ],
    languages: ["Dari", "Arabic", "English"],
  },
  {
    id: 6,
    icon: faPaintBrush,
    title: "Dr. Laila Hamidi",
    title2: "Specialist in Dermatology",
    btn: "Our Orgnazition",
    description:
      "Dr. Katimi is a highly respected cardiologist with extensive experience.",
    descriptionIntro:
      "Dr. Katimi is a highly respected cardiologist with extensive experience. in diagnosing and treating heart-related conditions. His dedication to patient care is unmatched.",
    description2:
      "Graduated from the American University of Beirut, with over 15 years of experience in treating skin diseases.",
    image: img4,
    about: [
      "  Lorem ipsum dolor sit amet consectetur adipisicing elit. Iure, venia modi quod repellat fugiat voluptas et nam similique fugit minusquisquam nisi quibusdam itaque quos expedita. Quo tempora irepellat...",
    ],
    education: [
      "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Aspernatur aliquam facilis ad, unde nesciunt alias quam neque fugit odio, corporis voluptatem blanditiis in, sint veniam nobis magni quasi. Facilis, reprehenderit? Lorem ipsum dolor sit amet consectetur, adipisicing elit. Aspernatur aliquam facilis ad, unde nesciunt alias quam neque fugit odio, corporis voluptatem blanditiis in, sint veniam nobis magni quasi. Facilis, reprehenderit?Lorem ipsum dolor sit amet consectetur, adipisicing elit. Aspernatur aliquam facilis ad, unde nesciunt alias quam neque fugit odio, corporis voluptatem blanditiis in, nobis magni quasi. Facilis, reprehenderit? Lorem ipsum dolor sit amet consectetur, adipisicing elit. Aspernatur aliquam facilis ad, unde nesciunt alias t amet consectetur, adipisicing elit. Aspernatur aliquam facilis ad, unde nesciunt alias  aliquam facilis ad, unde nesciunt alias  ",
    ],
    languages: ["Dari", "Arabic", "English"],
  },
];

export default courseData;
