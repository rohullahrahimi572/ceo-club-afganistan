import img4 from "../../assets/imgs/challenge4.png";
import img5 from "../../assets/imgs/challenge5.png";
import img6 from "../../assets/imgs/challenge6.png";


interface Challenge2 {
  Challenge: number;
  cardImg: string;
  cardId: number;

  cardTitle: string;
  cardTitle2: string;
  cardDescription: string;
}
const Challenge2: Challenge2[] = [
  {
    Challenge: 4,
    cardImg: img4,
    cardId: 1,
    cardTitle: "Salespreneur:",
    cardTitle2: "HiveSchool’s Shark Tank",
    cardDescription:
      "Turn your ideas into reality and pitch to 50+ Sales leaders, VCs & Angel Investors. ",
  },
  {
    Challenge: 5,
    cardImg: img5,
    cardId: 2,
    cardTitle: "Salespreneur:",
    cardTitle2: "HiveSchool’s Shark Tank",
    cardDescription:
      "Turn your ideas into reality and pitch to 50+ Sales leaders, VCs & Angel Investors. ",
  },
  {
    Challenge: 6,
    cardImg: img6,
    cardId: 3,
    cardTitle: "Salespreneur:",
    cardTitle2: "HiveSchool’s Shark Tank",
    cardDescription:
      "Turn your ideas into reality and pitch to 50+ Sales leaders, VCs & Angel Investors. ",
  },
];
export default Challenge2;
