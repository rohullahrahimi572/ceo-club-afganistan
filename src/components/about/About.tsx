import React from "react";
import { aboutImages, AboutImage } from "./aboutImages";
import ship from "../../assets/imgs/ship.png";

// Functional component definition using React.FC (with TypeScript)
const About: React.FC = () => {
  return (
    // Main section with responsive padding and black background
    <section className="px-6 lg:px-24 2xl:px-32 py-12 relative bg-black overflow-hidden">

      {/* Responsive grid container, centers content and adds spacing */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
        
        {/* Left side: Text content */}
        <div>
          {/* Headline with responsive sizes and bold white text */}
          <h1 className="text-3xl sm:text-4xl md:text-3xl lg:text-4xl xl:text-5xl font-bold leading-tight text-white">
            HiveSchool in <br /> Shark Tank India <br />
            {/* Highlighted part in yellow */}
            <span className="text-yellow-500">Season - 4</span>
          </h1>

          {/* Description text with responsive font size and gray color */}
          <p className="mt-4 text-gray-400 text-sm md:text-xs xl:text-base">
            HiveSchool proudly stands as the only Indian B-school that has gone
            to Shark Tank India, showcasing its innovative approach to education
            and entrepreneurship on a national stage.
          </p>
        </div>

        {/* Right side: Mapping through aboutImages array to show images */}
        {aboutImages.map((image: AboutImage, index: number) => (
          <div key={index}>
            {/* Display each image responsively with rounded corners and shadow */}
            <img
              src={image.src} // Image source from data
              alt={image.alt} // Image alt text for accessibility
              className="w-full rounded-lg shadow-md"
              loading="lazy" // Lazy loading for better performance
            />
          </div>
        ))}
      </div>

      {/* Background Ship Image with positioning and styling */}
      <img
        src={ship}
        alt="Ship sailing" // Descriptive alt text for better accessibility
        className="absolute bottom-0 left-0 lg:left-1/5 h-auto w-auto"
      />
    </section>
  );
};

// Exporting the component as default for use in other files
export default About;
