
import { motion } from 'framer-motion';
import img1 from "../../assets/imgs/about1.png";
import img2 from "../../assets/imgs/about2.png";
import img3 from "../../assets/imgs/about3.png";
import img4 from "../../assets/imgs/card1.png";
import Ship from "../../assets/imgs/ship.png";

import { FaArrowRight } from 'react-icons/fa6';
import Btn from '../Btn';

const images = [img1, img2, img3, img4];

const ScrollingRow = ({ direction = 'left', delay = 0 }) => {
  const scrollX = direction === 'left' ? ['0%', '-50%'] : ['-50%', '0%'];
  const scrollY = direction === 'left' ? ['0px', '15px'] : ['15px', '0px'];

  const repeatedImages = [...images, ...images, ...images, ...images];

  return (
    <motion.div
      className="flex gap-6 w-max rotate-[-4deg]"
      animate={{ x: scrollX, y: scrollY }}
      transition={{
        repeat: Infinity,
        repeatType: "loop",
        duration: 80,
        ease: 'linear',
        delay,
      }}
    >
      {repeatedImages.map((img, index) => (
        <img
          key={index}
          src={img}
          alt={`Scrolling image ${index + 1}`} // Improved alt text for accessibility
          className="w-[340px] h-[190px] rounded-lg"
        />
      ))}
    </motion.div>
  );
};

const Hero = () => {
  return (
    <div className="relative bg-black overflow-hidden mt-[-60px] md:mt-[-100px] space-y-6">
      <div className="absolute bottom-0 left-0 w-full h-[300px] bg-gradient-to-t from-black via-black/10 to-transparent z-10 pointer-events-none blur-lg" />
      
      <div className="space-y-4 relative z-20">
        <ScrollingRow direction="left" delay={0} />
        <ScrollingRow direction="right" delay={1} />
        <ScrollingRow direction="left" delay={2} />
        <ScrollingRow direction="right" delay={3} />
      </div>

      <div className="absolute text-white max-w-[90%] sm:max-w-[500px] top-1/3 left-20 lg:left-60 space-y-4 z-30">
        <p className="text-sm sm:text-base md:text-xl lg:text-2xl text-sky-200 font-bold px-2 rounded-full py-1">
          Zero classes, only challenges
        </p>
        <h1 className="text-2xl sm:text-4xl md:text-5xl font-bold leading-tight">
          Empowering Afghan Changemakers
        </h1>
        <p className="text-sm px-2 py-1 font-bold md:text-xl text-gray-400">
          Went to Shark Tank India
        </p>
        <div className="flex flex-wrap gap-3">
          <Btn btnText="Apply Now" />
          <button className="bg-[radial-gradient(circle_at_left,_black,_gray)] px-4 py-3 rounded-lg text-[10px] sm:text-xs flex items-center justify-center gap-2 cursor-pointer hover:bg-black">
            Download Placement Report <FaArrowRight />
          </button>
        </div>
      </div>

      {/* Background Ship Image */}
      <img
        src={Ship}
        alt="A ship navigating the sea" // Descriptive alt text for background image
        className="w-full h-full object-cover absolute inset-0 z-10"
      />

      {/* Radial Gradient Overlay */}
      <div className="absolute inset-0 z-20 pointer-events-none">
        <div className="w-full h-full bg-gradient-to-tr from-black via-yellow-1bg-[linear-gradient(to_top_right,_black,_rgba(255,255,0,0.2)5%,_rgba(255,255,0,0.2)_55%,_transparent)] blur-md" />
      </div>
    </div>
  );
};

export default Hero;
