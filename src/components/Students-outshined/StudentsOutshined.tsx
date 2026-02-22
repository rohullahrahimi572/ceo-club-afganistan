import { FaLinkedin } from "react-icons/fa";
import featuredCards from "./data";
import allCards from "./data2";
import smallCards from "./data3";
import ReactPlayer from "react-player";
import Btn from "../Btn";
import ship from "../../assets/imgs/ship.png";

const StudentsOutshined: React.FC = () => {
  return (
 <div className="bg-white text-black">
     <div className="px-6 lg:px-24 2xl:px-32 py-12">
      <p className="text-[34px] px-6 font-bold leading-tight">
        Our Cohort <br />
        <span className="text-[#001075]">Students Outshined!</span>
      </p>

      {/* First Section */}
      <div className="my-5 grid grid-cols-1 lg:grid-cols-2 gap-5">
        {featuredCards.map((card, index) => (
          <div key={index} className="p-4 bg-[#F5F5F5] rounded-xl">
            <div className="h-72 md:h-96 lg:h-72 xl:h-80 2xl:h-96 rounded-lg overflow-hidden">
              <ReactPlayer
                url={card.video}
                controls
                width="100%"
                height="100%"
                className="rounded-3xl"
                config={{
                  youtube: {
                    playerVars: { modestbranding: 1 },
                  },
                }}
              />
            </div>
            <div className="mt-2 w-full p-2">
              <p className="text-lg font-bold">{card.title}</p>
              <div className="flex justify-between items-center text-sm">
                <p>{card.subtitle}</p>
                <p>{card.date}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Second Section */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        {allCards.map((card, index) => (
          <div key={index} className="p-3 bg-[#F5F5F5] rounded-lg">
            <p className="text-lg font-semibold leading-tight">{card.title}</p>
            <div className="w-full h-[220px] md:h-96 lg:h-[220px] xl:h-[240px] 2xl:h-[280px] mt-4 rounded-lg overflow-hidden">
              <ReactPlayer
                url={card.video}
                controls
                width="100%"
                height="100%"
                className="rounded-3xl"
                config={{
                  youtube: {
                    playerVars: { modestbranding: 1 },
                  },
                }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Third Section */}
      <section
        aria-labelledby="experience-heading"
        className="backdrop-blur-md bg-white/5 py-8 shadow-xs shadow-orange-50 relative overflow-hidden 2xl:px-32"
      >
        <div className=" backdrop-blur-md bg-black text-white shadow-xs shadow-orange-50 rounded-2xl grid grid-cols-1 md:grid-cols-2 gap-2">
          <div className="flex relative z-10 flex-col justify-center items-start gap-4 p-10">
            <h2 className="text-2xl md:text-3xl font-bold">Gurugram, NCR</h2>
            <p>
              Campus in collaboration with The Circle Work, Huda City Centre,
              Gurugram
            </p>
            <p className="text-amber-500">
              In the hub of the startup and MNC Ecosystem
            </p>
            <Btn btnText="Book Campus Tour" />
          </div>
          <figure className="p-4 h-72 md:auto flex items-center justify-center">
            <ReactPlayer
              url="https://youtu.be/pJBHe0XOR4U"
              controls
              width="100%"
              height="100%"
              className="rounded-3xl bg-white  relative z-10"
              config={{
                youtube: {
                  playerVars: { modestbranding: 1 },
                },
              }}
            />
          </figure>
        </div>
        <img
          src={ship}
          className="absolute top-32 md:top-0 left-1/2 transform -translate-x-1/2  h-auto w-auto"
          alt=""
        />
      </section>

      {/* Fourth Section */}
      <div className="mt-12">
        <p className="text-[34px] font-semibold">
          Speak to the <span className="text-[#F59E13]">Hive Tribe</span>
        </p>
        <div className="my-7 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 gap-y-4">
          {smallCards.map((card, index) => (
            <div key={index} className="bg-[#f5f5f5] p-3 text-sm rounded-lg">
              <div className="overflow-hidden rounded-[8px]">
                <img
                  className="w-full h-full object-cover"
                  src={card.image}
                  alt={card.name}
                />
              </div>
              <p className="font-semibold text-md mt-1">{card.name}</p>
              <p>{card.bio}</p>
              <div className="flex justify-between items-center mt-6">
                <a
                  href={card.portfolioLink}
                  className="text-[#F59E13] font-semibold"
                >
                  View portfolio
                </a>
                <a href={card.linkedinProfile}>
                  <FaLinkedin size={22} color="#103C61" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
 </div>

  );
};

export default StudentsOutshined;
