import img7 from "../../assets/imgs/challenge7.png";
import img8 from "../../assets/imgs/challenge8.png";


interface Challenge3 {
  Challenge: number;
  cardImg: string;
  cardId: number;
  cardTitle: string;
  cardTitle2: string;
  cardDescription: string;
}

const Challenge3: Challenge3[] = [
  {
    Challenge: 7,
    cardImg: img7,
    cardId: 1,
    cardTitle: "Salespreneur:",
    cardTitle2: "HiveSchool’s Shark Tank",
    cardDescription:
      "Turn your ideas into reality and pitch to 50+ Sales leaders, VCs & Angel Investors.",
  },
  {
    Challenge: 8,
    cardImg: img8,
    cardId: 2,
    cardTitle: "Salespreneur:",
    cardTitle2: "HiveSchool’s Shark Tank",
    cardDescription:
      "Learn to sell your vision and build confidence in real-world business scenarios.",
  },
];

export default Challenge3;
