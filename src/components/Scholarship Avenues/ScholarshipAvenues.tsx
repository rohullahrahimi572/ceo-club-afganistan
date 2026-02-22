import { IoHammerOutline } from "react-icons/io5";
import MetricsSection from "../Metrics of Admission/MetricsSection";
import ScholarshipAvenuesFirstCardData from "./ScholarshipAvenuesFirstCardData";
function ScholarshipAvenues() {
  return (
    <>
      <div className="bg-black text-white ">
        <div className="backdrop-blur-md pt-8 bg-white/10 shadow-lg">
          <div className="flex flex-col justify-center items-center">
            <h1 className="text-xl z-50 lg:text-5xl font-semibold">
              Scholarship Avenues
            </h1>
            <div className="absolute transform -translate-x-[2.5rem] lg:-translate-x-[6rem] h-10 lg:h-14 w-28 lg:w-64 rotate-3 backdrop-blur-md bg-[#BB7900]/40"></div>
          </div>
          <div className="px-6 lg:px-24 2xl:px-32 py-7 ">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {ScholarshipAvenuesFirstCardData.map((item) => (
                <div key={item.cardId} className="bg-black rounded-2xl p-5">
                  <p>{item.cardTitle}</p>
                  <h1 className="text-2xl font-semibold">{item.cardTitle2}</h1>

                  <div
                    className={`mt-4 rounded-xl ${item.gradient} text-white p-4 shadow-md flex flex-col justify-center`}
                  >
                    <h1 className={`${item.textColor1} text-3xl font-bold`}>
                      {item.percentage}
                    </h1>
                    <p className={`${item.textColor2} text-sm`}>
                      {item.cardDescription}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <MetricsSection />
        <div className="px-6 lg:px-[7rem] 2xl:px-60 pb-5 backdrop-blur-md bg-white/5">
          <button className="flex items-center justify-center gap-2 border border-gray-500 text-gray-500 rounded-xl px-4 py-2">
            <IoHammerOutline />
            <h1>Program Commences: August, 2025</h1>
          </button>
        </div>
      </div>
    </>
  );
}
export default ScholarshipAvenues;
