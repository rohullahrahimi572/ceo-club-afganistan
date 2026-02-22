import img from "../../assets/imgs/placement.png";
import Btn from "../Btn";

// Defining the functional component
function Placement() {
  return (
    <>
      {/* Outer container with a custom black linear gradient background and padding */}
      <div className="w-full bg-[linear-gradient(90deg,_rgba(0,0,0,1)_15%,_rgba(0,0,0,1)_50%,_rgba(0,0,0,1)_86%)] pb-5 py-12 px-6 lg:px-24 2xl:px-32">
        
        {/* Center box with border, rounded corners, shadow, and inner padding */}
        <div className="border border-amber-400 w-full p-3 rounded-2xl shadow-2xl bg-[#0F0F0F]">
          
          {/* Two-column grid layout for content and image */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* Left column: Text content */}
            <div className="flex flex-col gap-5 xl:gap-7 px-4 lg:px-12 xl:px-16 2xl:px-32 md:py-5">
              
              {/* Title */}
              <h1 className="text-white font-bold text-2xl xl:text-4xl">
                Placement Report
              </h1>

              {/* Description */}
              <p className="text-white text-[0.8rem] xl:text-[1.2rem]">
                Gain insights into career trajectories, success stories, and
                real outcomes that showcase our impact!
              </p>

              {/* Download button with gradient background and aligned icon */}
              <Btn btnText="Download Report"/>
            </div>

            {/* Right column: Placement image */}
            <div>
              <img
                src={img} // Source of the image from local assets
                className="w-full rounded-lg shadow-md md:h-52 xl:h-72" // Styling: full width, rounded corners, shadow
                alt="Placement report image" // Alt text added for better accessibility
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

// Exporting the component for use in other parts of the app
export default Placement;
