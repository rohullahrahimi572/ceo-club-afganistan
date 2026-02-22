// data.ts
import Img from "../../assets/imgs/about2.png";

interface Item {
  id: number;
  title: string;
  text: string;
  img: string;
  Chapter: Chapter[];
}

interface Chapter {
  id: number;

  Sprint: string;

  title: string;
  text: string;
  intro: string;
  description: string;
  img: string;
}

// ډیټا تعریفول
const items: Item[] = [
  {
    id: 1,
    title: "Chapter 1",
    text: "Building Business & Sales Acumen (Month 1,2)",
    img: Img,
    Chapter: [
      {
        id: 1,

        Sprint: "Sprint 1",

        title: "Strategic Thinking",
        text: "Learning how CEOs make long-term decisions that affect the entire company.",
        intro: "Understanding the mindset of a CEO.",
        description:
          "CEOs need a clear vision, analytical mindset, and the ability to align teams with business goals.",
        img: Img,
      },
      {
        id: 2,

        Sprint: "Sprint 2",

        title: "Sales Leadership",
        text: "Leading sales teams to exceed targets through strategy and innovation.",
        intro: "Why CEOs must understand sales fundamentals.",
        description:
          "A strong sales acumen helps CEOs align marketing and revenue-generation strategies.",
        img: Img,
      },
    ],
  },
  {
    id: 2,
    title: "Chapter 2",
    text: "Building Vertical Industry Acumen (Month 3,4)",
    img: Img,
    Chapter: [
      {
        id: 1,

        Sprint: "Sprint 3",

        title: "Emotional Intelligence",
        text: "Understanding and managing emotions for better team communication.",
        intro: "Emotional intelligence is critical to leadership.",
        description:
          "Great leaders inspire others, handle stress, and lead with empathy.",
        img: Img,
      },
      {
        id: 2,

        Sprint: "Sprint 4",

        title: "Decision Making",
        text: "Making smart, data-driven decisions under pressure.",
        intro: "Quick, effective decision-making is essential.",
        description:
          "Leaders use data, intuition, and experience to make choices that move the team forward.",
        img: Img,
      },
    ],
  },
  {
    id: 3,
    title: "Chapter 3",
    text: "Decoding Learning Techniques (Month 5)",
    img: Img,
    Chapter: [
      {
        id: 1,

        Sprint: "Sprint 5",

        title: "Classroom Management",
        text: "Keeping students engaged and maintaining a positive learning environment.",
        intro: "Successful teachers manage behavior and motivation.",
        description:
          "Effective classroom management boosts student learning and teacher satisfaction.",
        img: Img,
      },
      {
        id: 2,
        Sprint: "Sprint 6",

        title: "Digital Teaching Tools",
        text: "Leveraging technology like Google Classroom or Kahoot in lessons.",
        intro: "Modern teaching requires digital literacy.",
        description:
          "Using tech makes learning more interactive and accessible.",
        img: Img,
      },
    ],
  },
  {
    id: 4,
    title: "Chapter 4",
    text: "Mastering Entrepreneurship & Startup Growth (Month 6)",
    img: Img,
    Chapter: [
      {
        id: 1,

        Sprint: "Sprint 7",

        title: "Business Planning",
        text: "Creating realistic business plans to attract investors and guide execution.",
        intro: "Planning is the first step to success.",
        description:
          "Strong business plans include market research, SWOT analysis, and financial projections.",
        img: Img,
      },
      {
        id: 2,

        Sprint: "Sprint 8",

        title: "Marketing Strategy",
        text: "Using digital and traditional marketing channels for growth.",
        intro: "Marketing is vital for customer reach.",
        description:
          "Smart businessmen master SEO, social media, and branding to grow their ventures.",
        img: Img,
      },
    ],
  },
];

export default items;
