// src/components/LearningPedagogyData.ts

export interface CardType {
    id: number;
    letter: string;
    title: string;
    discretion: string;
  }
  
  const Data: CardType[] = [
    {
      id: 1,
      letter: "M",
      title: "Challenge",
      discretion: "Practical, hands-on learning with real-world projects and scenarios.",
    },
    {
      id: 2,
      letter: "T",
      title: "Decode",
      discretion: "Industry experts guide learners with personalized feedback and mentorship.",
    },
    {
      id: 3,
      letter: "A",
      title: "Collaborate",
      discretion: "Focus on applying knowledge in realistic environments to solidify learning.",
    },
    {
      id: 4,
      letter: "R",
      title: "ideate",
      discretion: "Review performance, get feedback, and continue improving through iterations.",
    },
    {
        id: 5,
        letter: "L",
        title: "Bulid",
        discretion: "Practical, hands-on learning with real-world projects and scenarios.",
      },
      {
        id: 6,
        letter: "E",
        title: "Pitch",
        discretion: "Industry experts guide learners with personalized feedback and mentorship.",
      },
      {
        id: 7,
        letter: "SU",
        title: "",
        discretion: "",
      },
      {
        id: 8,
        letter: "NOTES",
        title: "",
        discretion: "",
      },
  ];
  
  export default Data;
  