// src/components/LearningPedagogy.jsx
import Data from "./Data";

function LearningPedagogy() {
  return (
    <div className="bg-black text-white w-full">
      <div className="px-4 sm:px-6 lg:px-24 xl:px-44 2xl:px-96 py-12">
        <div className="relative flex flex-col justify-center items-center">
          <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-5xl font-semibold text-center z-10">
            The Hive Learning Pedagogy
          </h1>
          <div className="absolute transform -translate-x-0 lg:-translate-x-4 h-10 lg:h-14 w-16 lg:w-64 rotate-3 backdrop-blur-md bg-[#BB7900]/40 z-0"></div>
        </div>

        <p className="text-center mt-12 text-sm md:text-base text-gray-300 px-4 sm:px-0">
          We believe learning should be active, engaging, and connected to the real world.
        </p>

        <div className="hidden md:flex flex-col sm:flex-row justify-evenly items-center gap-12 mt-10">
          <div className="flex flex-col relative mb-6 w-full sm:w-auto">
            <p className="text-center text-sm md:text-base text-gray-300">
              We believe learning should be active,
              <span className="absolute left-1/2 -bottom-14 w-[1px] h-12 bg-gray-400 flex flex-col"></span>
            </p>
          </div>

          <div className=" hidden md:flex flex-col relative mb-6 w-full sm:w-auto">
            <p className="text-center text-sm md:text-base text-gray-300">
              We believe learning should be active,
              <span className="absolute left-1/2 -bottom-14 w-[1px] h-12 bg-gray-400 flex flex-col"></span>
            </p>
          </div>
        </div>

        {/* Cards Section */}
        <div className="mt-10 hover:rotate-3 transform duration-75 bg-white text-black rounded-xl shadow-lg">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 p-6">
            {Data.map((data) => (
              <div
                key={data.id}
                className="flex flex-col text-center border border-gray-300 p-5 rounded-md"
              >
                <div className="font-bold text-left">{data.letter}</div>
                <h2 className="text-2xl font-bold">{data.title}</h2>
                <p className="text-[12px] text-gray-700">{data.discretion}</p>
              </div>
            ))}
          </div>
        </div>

        <div className=" md:flex flex-col relative mt-16">
          <p className="text-center text-sm md:text-base text-gray-300">
            We believe learning should be active,
            <span className="absolute left-1/2 bottom-10 w-[1px] h-16 bg-gray-400 flex flex-col"></span>
          </p>
        </div>

        <div className="flex flex-col sm:flex-row py-20 justify-center items-center gap-6 sm:gap-10">
          <button className="cursor-pointer border border-gray-800 w-[130px] h-[36px] text-[12px] md:w-[200px] md:h-[50px] lg:w-[200px] lg:h-[40px] lg:text-sm bg-[radial-gradient(circle_at_left,_black,_orange)] rounded-lg">
            Admiisson Open
          </button>
          <button className="cursor-pointer border border-gray-500 w-[130px] h-[36px] text-[12px] md:w-[200px] md:h-[50px] lg:w-[300px] lg:h-[50px] lg:text-sm bg-gray-900 rounded-lg">
            Admiisson Open
          </button>
        </div>
      </div>
    </div>
  );
}

export default LearningPedagogy;
