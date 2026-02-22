import ReactPlayer from "react-player";
import ship from "../../assets/imgs/ship.png";
import TechAndEntrepreneurshipData from "./TechAndEntrepreneurshipData";
import { MdOutlineDateRange } from "react-icons/md";
import { CiFileOn, CiLocationOn } from "react-icons/ci";
import { IoTimeOutline } from "react-icons/io5";
import { FaPeopleGroup } from "react-icons/fa6";
function TechAndEntrepreneurship() {
  return (
    <>
      <section className="relative overflow-hidden ">
        <div className="bg-black text-white">
          <div className="">
            <div className=" px-6 lg:px-28 xl:px-52 2xl:px-96 py-7">
              <div className="bg-white h-[30vh] md:h-[50vh] xl:h-[60vh] rounded-lg">
                <ReactPlayer
                  url="https://youtu.be/pJBHe0XOR4U"
                  controls
                  width="100%"
                  height="100%"
                  className="rounded-lg"
                  config={{
                    youtube: {
                      playerVars: { modestbranding: 1 },
                    },
                  }}
                />
              </div>
              {TechAndEntrepreneurshipData.map((data) => (
                <div key={data.id} className="grid grid-cols-2 md:grid-cols-3 gap-2 py-7">
                  {/* Start Date */}
                  <div className="backdrop-blur-md bg-white/10 shadow-lg p-4 rounded-lg border border-white/10 ">
                    <div className="flex items-center justify-start gap-1 py-2 ">
                      <MdOutlineDateRange />
                      <h1 className="font-medium text-xl">Start Date </h1>
                    </div>
                    <hr className="border-t-2 border-white/10" />
                    <h1 className="font-semibold text-2xl bg-gradient-to-r from-white to-gray-600 bg-clip-text text-transparent h-20">
                      {data.startDate}
                    </h1>
                  </div>
                  {/* location */}
                  <div className="backdrop-blur-md bg-white/10 shadow-lg p-4 rounded-lg border border-white/10 ">
                    <div className="flex items-center justify-start gap-1 py-2 ">
                      <CiLocationOn/>
                      <h1 className="font-medium text-xl">location</h1>
                    </div>
                    <hr className="border-t-2 border-white/10" />
                    <h1 className="font-semibold text-2xl bg-gradient-to-r from-white to-gray-600 bg-clip-text text-transparent h-20">
                      {data.location}
                    </h1>
                  </div>
                  {/* Duration */}
                  <div className="backdrop-blur-md bg-white/10 shadow-lg p-4 rounded-lg border border-white/10 ">
                    <div className="flex items-center justify-start gap-1 py-2 ">
                      <IoTimeOutline/>
                      <h1 className="font-medium text-xl">Duration</h1>
                    </div>
                    <hr className="border-t-2 border-white/10" />
                    <h1 className="font-semibold text-2xl bg-gradient-to-r from-white to-gray-600 bg-clip-text text-transparent h-20">
                      {data.duration}
                    </h1>
                  </div>
                  {/* Founding Cohort Size */}
                  <div className="backdrop-blur-md bg-white/10 shadow-lg p-4 rounded-lg border border-white/10 ">
                    <div className="flex items-center justify-start gap-1 py-2 ">
                      <FaPeopleGroup />
                      <h1 className="font-medium text-xl">Founding Cohort Size</h1>
                    </div>
                    <hr className="border-t-2 border-white/10" />
                    <h1 className="font-semibold text-2xl bg-gradient-to-r from-white to-gray-600 bg-clip-text text-transparent h-20">
                      {data.FoundingCohortSize}
                    </h1>
                  </div>
                  {/* Format*/}
                  <div className="col-span-2 backdrop-blur-md bg-white/10 shadow-lg p-4 rounded-lg border border-white/10 ">
                    <div className="flex items-center justify-start gap-1 py-2 ">
                      <CiFileOn />
                      <h1 className="font-medium text-xl">Format</h1>
                    </div>
                    <hr className="border-t-2 border-white/10" />
                    <h1 className="font-semibold text-2xl bg-gradient-to-r from-white to-gray-600 bg-clip-text text-transparent h-20">
                      {data.format}
                    </h1>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <img
          src={ship}
          className="absolute top-[18rem] md:top-96 lg:top-[24rem] left-1/2 transform -translate-x-1/2  h-auto w-auto"
          alt=""
        />
      </section>
    </>
  );
}
export default TechAndEntrepreneurship;
