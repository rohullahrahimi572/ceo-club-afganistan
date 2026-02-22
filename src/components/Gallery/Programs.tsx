import program from "../../assets/imgs/program1.png";
import program2 from "../../assets/imgs/program2.png";
import ship from "../../assets/imgs/ship.png"

const programsData = [
  {
    id: 1,
    image: program,
    title: "PGP Sales, Tech & Entrepreneurship",
    type: "On campus",
    duration: "12 Months",
    deadline: "May 2025",
    mode: "Offline Program",
    button: "Apply to Founding Cohort",
  },
  {
    id: 2,
    image: program2,
    title: "Launchpad: Sales, Strategy & Growth",
    type: "Hybrid",
    duration: "4 Months",
    deadline: "June 2025",
    mode: "Online Program",
    button: "Apply to Cohort 4",
  },
];

function Programs() {
  return (
  <>
    <div className="relative overflow-hidden  w-full py-8 bg-gradient-to-b from-[#0d0d0d] to-black px-6  flex flex-col justify-center lg:flex-row items-center gap-6 lg:gap-6">
    
      {programsData.map((program, index) => (
        <div
          key={program.id}
          className={`bg-[#1a1a1a] rounded-2xl p-4 relative z-10 flex flex-col md:flex-row ${
            index % 2 !== 0 ? "md:flex-row-reverse" : ""
          } items-center gap-6 lg:gap-2 xl:gap-6 shadow-xl border border-[#333]`}
        >
          {/* Image Section */}
          <img
            src={program.image}
            alt={program.title}
            className="h-64 lg:h-52 xl:h-64 object-cover rounded-xl"
          />

          {/* Content Section */}
          <div className="text-white flex flex-col justify-between gap-3 lg:gap-1 xl:gap-3">
            <h2 className="text-xl lg:text-sm xl:text-xl font-bold lg:font-normal ">{program.title}</h2>

            <div className="flex items-center gap-3 lg:gap-1 xl:gap-3">
              <span className="bg-yellow-500 text-black text-xs px-2 xl:px-3 py-2 rounded-lg">
                {program.type}
              </span>
              <span className="text-sm lg:text-xs xl:text-sm text-gray-400">{program.duration}</span>
            </div>

            <p className="text-sm lg:text-xs xl:text-sm text-gray-400">
              Deadline to Apply:{" "}
              <span className="text-yellow-400">{program.deadline}</span>
            </p>

            <button className="border border-gray-500 rounded-md px-4 py-1 text-sm w-fit">
              {program.mode}
            </button>

            <button className="bg-gradient-to-r from-[#103C61] to-[#C48924] text-black py-3 text-xs rounded-lg hover:opacity-90 transition">
              {program.button}
            </button>
          </div>
        </div>
      ))}
      <img src={ship} className="absolute left-1/2 transform -translate-x-1/2  h-auto w-auto" alt="" />

    </div>
  </>
  );
}

export default Programs;
