import { useState, useEffect } from "react";
import ReactPlayer from "react-player";
import GalleryData from "../Gallery/Gallerydata";
import ImagesData from "../Gallery/ImagesData";
import ImagesData2 from "./ImagesData2";
import Programs from "./Programs";

// Function to check if an element is in the viewport
const useInViewport = (options :any) => {
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
        }
      },
      { ...options }
    );

    const element = document.querySelector("#lazy-video");
    if (element) observer.observe(element);

    return () => observer.disconnect();
  }, [options]);

  return inView;
};

function Gallery() {
  // Lazy load videos using Intersection Observer hook
  const isVideoInView = useInViewport({ threshold: 0.5 });

  return (
    <div className="bg-black text-white">
      <div className="px-5 lg:px-24 2xl:px-32">
        <div className="flex flex-col justify-center items-center">
          <h1 className="text-lg lg:text-4xl font-semibold">
            New Age Professors
          </h1>
          <div className="absolute transform -translate-x-[3rem] lg:-translate-x-[5.7rem] h-8 lg:h-12 w-20 lg:w-40 rotate-3 bg-[#BB7900]/40"></div>
        </div>

        <p className="pt-2 text-lg text-center">India's Best Sales Leaders</p>

        <div className="my-10">
          {/* Video Section */}
          <div className="grid grid-cols-6 gap-3 mb-3">
            {GalleryData.map((card) => (
              <div
                key={card.id}
                className="w-full h-[334.13px] border border-gray-600 col-span-6 lg:col-span-3 rounded-lg overflow-hidden"
              >
                <div id="lazy-video">
                  {/* Lazy load ReactPlayer only when it enters the viewport */}
                  {isVideoInView ? (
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
                  ) : (
                    <div className="w-full h-full bg-black rounded-3xl">Loading Video...</div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Image Cards with text */}
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 mt-10">
            {ImagesData.map((card, index) => (
              <div key={index} className="relative w-full h-[200px] md:h-[270px] lg:h-[330px] overflow-hidden rounded-lg">
                <img
                  className="w-full h-full object-cover"
                  src={card.image}
                  alt={card.name}
                  loading="lazy" // Lazy load images
                />
                {/* Blur Background Layer */}
                <div className="absolute -bottom-10 w-full h-32 bg-black/60 blur-lg z-0" />

                {/* Text Content Layer */}
                <div className="absolute bottom-0 w-full h-24 lg:h-28 z-10 px-2 flex flex-col justify-center text-center">
                  <p className="text-white text-xs lg:text-lg font-semibold px-2">{card.name}</p>
                  <p className="text-white text-xs mt-1">{card.description}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Third row images */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 mt-10">
            {ImagesData2.map((card, index) => (
              <div key={index} className="relative w-full h-[260px] md:h-[300px] lg:h-[330px] rounded-lg overflow-hidden">
                <img
                  className="w-full h-full object-cover"
                  src={card.image}
                  alt={card.title}
                  loading="lazy" // Lazy load images
                />
                {/* Blur Background Layer */}
                <div className="absolute -bottom-10 w-full h-32 bg-black/60 blur-lg z-0" />

                {/* Text Content Layer */}
                <div className="absolute bottom-0 w-full h-24 lg:h-28 z-10 px-2 flex flex-col justify-center text-center">
                  <p className="text-white text-lg lg:text-xl font-semibold px-2">{card.title}</p>
                  <p className="text-white text-xs mt-1">{card.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Programs component */}
      <Programs />
    </div>
  );
}

export default Gallery;
