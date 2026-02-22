import img1 from "../../assets/imgs/challenge1.png";
import img2 from "../../assets/imgs/challenge2.png";
import img3 from "../../assets/imgs/challenge3.png";

interface Challenge {
  Challenge: number;
  cardImg: string;
  cardId: number;

  cardTitle: string;
  cardTitle2: string;
  cardDescription: string;
}

const Challenge: Challenge[] = [
  {
    Challenge: 1,
    cardImg: img1,
    cardId: 1,
    cardTitle: "Salespreneur:",
    cardTitle2: "HiveSchool’s Shark Tank",
    cardDescription:
      "Turn your ideas into reality and pitch to 50+ Sales leaders, VCs & Angel Investors. ",
  },
  {
    Challenge: 2,
    cardImg: img2,
    cardId: 2,
    cardTitle: "Salespreneur:",
    cardTitle2: "HiveSchool’s Shark Tank",
    cardDescription:
      "Turn your ideas into reality and pitch to 50+ Sales leaders, VCs & Angel Investors. ",
  },
  {
    Challenge: 3,
    cardImg: img3,
    cardId: 3,
    cardTitle: "Salespreneur:",
    cardTitle2: "HiveSchool’s Shark Tank",
    cardDescription:
      "Turn your ideas into reality and pitch to 50+ Sales leaders, VCs & Angel Investors. ",
  },
];
export default Challenge;
