import img from "../../assets/imgs/achivement.png";
import { FaAmazon, FaGoogle } from "react-icons/fa";

// List of animated tag labels
const tags = [
  "Growth and Revenue",
  "Demand & Growth Specialist",
  "Partnerships Specialist",
  "Founding Team Sales Lead",
  "Founder's Office",
];

// Functional component definition
const Achive = () => {
  return (
    // Outer container with padding and black background
    <div className="bg-black pb-5 pt-12 text-white">
      {/* Grid layout for content and image — column-reverse on mobile */}
      <div className="flex flex-col-reverse gap-8 lg:grid md:grid-cols-2 md:gap-8 p-6 lg:px-24 2xl:px-32">
        {/* Left content block (comes first on desktop, second on mobile) */}
        <div>
          <div className="space-y-6">
            {/* Stats Section */}
            <div className="grid grid-cols-3 bg-[#1f1f1f] rounded-xl p-6 gap-6 text-center">
              {/* Average Package */}
              <div className="flex flex-col gap-2">
                <p>
                  <span className="text-3xl font-bold">15.3</span> LPL
                </p>
                <p className="text-gray-400 text-sm">
                  Average <br /> Package
                </p>
              </div>

              {/* Highest Package */}
              <div className="flex flex-col gap-2">
                <p>
                  <span className="text-3xl font-bold">20.1</span> LPL
                </p>
                <p className="text-gray-400 text-sm">
                  Highest <br /> Package
                </p>
              </div>

              {/* Placement Rate */}
              <div className="flex flex-col gap-2">
                <p>
                  <span className="text-3xl font-bold">98%</span>
                </p>
                <p className="text-gray-400 text-sm">
                  Placement <br /> Rate
                </p>
              </div>
            </div>
          </div>

          {/* Logos Animation (Marquee-style scrolling) */}
          <div className="rounded-xl overflow-hidden py-5 gap-5">
            {/* First Row of Animated Logos */}
            <div className="flex gap-10 items-center justify-center">
              <FaAmazon size={44} />
              <FaGoogle size={44} />
              <FaAmazon size={44} />
              <FaGoogle size={44} />
              <FaAmazon size={44} />
              <FaGoogle size={44} />
            </div>

            {/* Second Row of Animated Logos */}
            <div className="flex gap-10 py-8 items-center justify-center">
              <FaAmazon size={44} />
              <FaGoogle size={44} />
              <FaAmazon size={44} />
              <FaGoogle size={44} />
              <FaAmazon size={44} />
              <FaGoogle size={44} />
            </div>
          </div>
        </div>

        {/* Right Image Section */}
        <div>
          <img
            src={img} // Image of achievements or placements
            alt="Achivement image" // Alt text added for better accessibility
            className="w-full rounded-lg shadow-md lg:h-[16rem] xl:h-[17.5rem]" // Responsive image styling
          />
        </div>
      </div>

      {/* Scrolling Tags Section (like a horizontal ticker) */}
      <div className="overflow-x-auto">
        <div className="flex flex-wrap justify-center gap-4 whitespace-nowrap">
          {[...tags].map((tag, idx) => (
            <span
              key={idx}
              className="bg-[#1f1f1f] px-4 py-1 rounded-full text-sm xl:text-base mx-2"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

// Exporting component for use elsewhere in app
export default Achive;
