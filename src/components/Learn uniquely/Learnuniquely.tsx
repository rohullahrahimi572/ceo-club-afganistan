import { IoCheckmarkSharp } from "react-icons/io5";
import { MdArrowOutward } from "react-icons/md";
import ReactPlayer from "react-player";

function Learnuniquely() {
  return (
    <section className="bg-black pt-20 text-white">
      <div className="p-6 lg:px-24 2xl:px-32">
        <h1 className="sr-only">Learn Uniquely - Programs and Contact</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5 items-start">
          {/* Program Card: Offline */}
          <article className="relative flex flex-col items-start gap-4 backdrop-blur-md bg-white/10 border border-white/30 rounded-2xl shadow-lg p-5">
            <header className="absolute top-[-20px] left-[-8px] rotate-3 backdrop-blur-md bg-[#BB7900]/40 px-3 py-2">
              <h2 className="text-xl font-bold">Offline</h2>
            </header>
            <ReactPlayer
              url="https://youtu.be/pJBHe0XOR4U"
              controls
              width="100%"
              height="200px"
              className="rounded-3xl"
              config={{
                youtube: { playerVars: { modestbranding: 1 } },
              }}
            />
            <h3 className="text-2xl font-bold w-56">
              PGP: Sales, Tech & Entrepreneurship
            </h3>

            {/* New Button */}
            <div className="relative group">
              <button className="relative inline-block p-px font-semibold leading-6 text-white bg-gray-800 shadow-2xl cursor-pointer rounded-xl shadow-zinc-900 transition-transform duration-300 ease-in-out hover:scale-105 active:scale-95">
                <span className="absolute inset-0 rounded-xl bg-gradient-to-r from-orange-300 via-yellow-600 to-[#103C61] p-[2px] opacity-0 transition-opacity duration-500 group-hover:opacity-100"></span>
                <span className="relative z-10 block px-6 py-3 rounded-xl bg-gray-950">
                  <div className="relative z-10 flex items-center space-x-2">
                    <span className="transition-all duration-500">New</span>
                  </div>
                </span>
              </button>
            </div>

            {/* Program Details */}
            <ul className="flex flex-col items-start gap-1">
              <li className="flex items-center gap-2 text-lg">
                <IoCheckmarkSharp className="text-[#627fff]" />
                Duration: 9 Months
              </li>
              <li className="flex items-center gap-2 text-lg">
                <IoCheckmarkSharp className="text-[#627fff]" />
                Location: Gurugram
              </li>
              <li className="flex items-center gap-2 text-lg">
                <IoCheckmarkSharp className="text-[#627fff]" />
                Format: Full-time (On-Campus)
              </li>
              <li className="flex items-center gap-2 text-lg">
                <IoCheckmarkSharp className="text-[#627fff]" />
                Type: PGP (MBA equivalent)
              </li>
            </ul>

            {/* Apply Now Button */}
            <button
              className="cursor-pointer px-8 py-2 rounded-lg text-white font-normal 
                bg-gradient-to-r from-[#091e2f] to-[#E69500] 
                hover:scale-105 active:scale-95 
                transition-all duration-500 ease-in-out shadow-md flex items-center gap-2 justify-center w-full"
            >
              Apply Now <MdArrowOutward />
            </button>
          </article>

          {/* Program Card: Online */}
          <article className="relative flex flex-col items-start gap-4 backdrop-blur-md bg-white/10 border border-white/30 rounded-2xl shadow-lg p-5">
            <header className="absolute top-[-20px] left-[-8px] rotate-3 backdrop-blur-md bg-[#BB7900]/40 px-3 py-2">
              <h2 className="text-xl font-bold">Online</h2>
            </header>
            <ReactPlayer
              url="https://youtu.be/pJBHe0XOR4U"
              controls
              width="100%"
              height="200px"
              className="rounded-3xl"
            />
            <h3 className="text-2xl font-bold w-56">
              Launchpad: Sales Strategy & Growth
            </h3>

            {/* New Button */}
            <div className="relative group">
              <button className="relative inline-block p-px font-semibold leading-6 text-white bg-gray-800 shadow-2xl cursor-pointer rounded-xl shadow-zinc-900 transition-transform duration-300 ease-in-out hover:scale-105 active:scale-95">
                <span className="absolute inset-0 rounded-xl bg-gradient-to-r from-orange-300 via-yellow-600 to-[#103C61] p-[2px] opacity-0 transition-opacity duration-500 group-hover:opacity-100"></span>
                <span className="relative z-10 block px-6 py-3 rounded-xl bg-gray-950">
                  <div className="relative z-10 flex items-center space-x-2">
                    <span className="transition-all duration-500">New</span>
                  </div>
                </span>
              </button>
            </div>

            {/* Program Details */}
            <ul className="flex flex-col items-start gap-1">
              <li className="flex items-center gap-2 text-lg">
                <IoCheckmarkSharp className="text-[#627fff]" />
                Duration: 4 Months
              </li>
              <li className="flex items-center gap-2 text-lg">
                <IoCheckmarkSharp className="text-[#627fff]" />
                Format: Online
              </li>
              <li className="flex items-center gap-2 text-lg">
                <IoCheckmarkSharp className="text-[#627fff]" />
                Type: Certification
              </li>
              <li className="flex items-center gap-2 text-lg">
                <IoCheckmarkSharp className="text-[#627fff]" />
                Type: Certification
              </li>
            </ul>

            {/* Apply Now Button */}
            <button
              className="cursor-pointer px-8 py-2 rounded-lg text-white font-normal 
                bg-gradient-to-r from-[#091e2f] to-[#E69500] 
                hover:scale-105 active:scale-95 
                transition-all duration-500 ease-in-out shadow-md flex items-center gap-2 justify-center w-full"
            >
              Apply Now <MdArrowOutward />
            </button>
          </article>

          {/* Contact Form Section */}
          <section className="backdrop-blur-md bg-white/10 border border-white/30 rounded-2xl shadow-lg p-5">
            <h3 className="text-4xl font-bold mb-4">
              Need Assistance? <br /> Contact us directly
            </h3>
            <form className="flex flex-col gap-2 mt-6" action="#" method="POST">
              <label htmlFor="name" className="text-white/50">
                Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                placeholder="Zakirullah Aminy"
                className="backdrop-blur-md bg-white/5 rounded-xl shadow-lg text-white px-3.5 py-3"
              />

              <label htmlFor="phone" className="text-white/50">
                Phone Number
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                placeholder="Phone Number"
                className="backdrop-blur-md bg-white/5 rounded-xl shadow-lg text-white px-3.5 py-3"
              />

              <input
                type="submit"
                value="Submit"
                className="mt-2.5 cursor-pointer backdrop-blur-md bg-white/5 rounded-xl shadow-lg text-white px-3.5 py-3"
              />
            </form>
          </section>
        </div>
      </div>
    </section>
  );
}

export default Learnuniquely;
