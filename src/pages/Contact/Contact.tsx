import { IoIosArrowDown } from "react-icons/io";
import Btn from "../../components/Btn";
import ReactPlayer from "react-player";

function Contact() {
  return (
    <>
      <div className="bg-black text-white">
        <div className="px-4 mg:px-12 lg:px-0 lg:pl-12 xl:pl-20 pt-32 pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
            <form className="backdrop-blur-md bg-white/10 rounded-xl shadow-lg text-white border border-white/10 p-5 flex flex-col gap-2">
              <div className="flex flex-col justify-center">
                <h1 className="text-lg lg:text-4xl font-semibold">
                  Join The CEO Club
                </h1>
                <div className="absolute transform -translate-x-[-6rem] lg:-translate-x-[-12rem] h-10 lg:h-14 w-28 lg:w-52 rotate-3 bg-[#BB7900]/40"></div>
              </div>

              {/* First Name */}
              <div className="flex flex-col gap-0.5">
                <label className="mb-3 text-gray-400">First Name</label>
                <input
                  placeholder="John"
                  className="appearance-none w-full p-3 bg-white/15 border border-white/10 text-white text-sm rounded-lg"
                  type="text"
                />
              </div>

              {/* Last Name */}
              <div className="flex flex-col gap-0.5">
                <label className="mb-3 text-gray-400">Last Name</label>
                <input
                  placeholder="Doe"
                  className="appearance-none w-full p-3 bg-white/15 border border-white/10 text-white text-sm rounded-lg"
                  type="text"
                />
              </div>

              {/* Email Address */}
              <div className="flex flex-col gap-0.5">
                <label className="mb-3 text-gray-400">Email Address</label>
                <input
                  placeholder="you@example.com"
                  className="appearance-none w-full p-3 bg-white/15 border border-white/10 text-white text-sm rounded-lg"
                  type="email"
                />
              </div>

              {/* Phone Number */}
              <div className="flex flex-col gap-0.5">
                <label className="mb-3 text-gray-400">Phone Number</label>
                <input
                  placeholder="+1234567890"
                  className="appearance-none w-full p-3 bg-white/15 border border-white/10 text-white text-sm rounded-lg"
                  type="tel"
                />
              </div>

              {/* Current Position or Title */}
              <div className="flex flex-col gap-0.5">
                <label className="mb-3 text-gray-400">
                  Current Position or Title
                </label>
                <input
                  placeholder="CEO, Founder, Director..."
                  className="appearance-none w-full p-3 bg-white/15 border border-white/10 text-white text-sm rounded-lg"
                  type="text"
                />
              </div>

              {/* Company Name */}
              <div className="flex flex-col gap-0.5">
                <label className="mb-3 text-gray-400">Company Name</label>
                <input
                  placeholder="Your Company"
                  className="appearance-none w-full p-3 bg-white/15 border border-white/10 text-white text-sm rounded-lg"
                  type="text"
                />
              </div>

              {/* LinkedIn Profile */}
              <div className="flex flex-col gap-0.5">
                <label className="mb-3 text-gray-400">LinkedIn Profile</label>
                <input
                  placeholder="https://linkedin.com/in/yourname"
                  className="appearance-none w-full p-3 bg-white/15 border border-white/10 text-white text-sm rounded-lg"
                  type="url"
                />
              </div>

              {/* Why Join */}
              <div className="flex flex-col gap-0.5">
                <label className="mb-3 text-gray-400">
                  Why do you want to join the CEO Club?
                </label>
                <textarea
                  placeholder="Your reason..."
                  className="appearance-none w-full p-3 bg-white/15 border border-white/10 text-white text-sm rounded-lg"
                  rows={3}
                ></textarea>
              </div>

              {/* How did you hear about us? */}
              <div className="flex flex-col gap-0.5">
                <label className="mb-3 text-gray-400">
                  How did you hear about us?
                </label>
                <div className="relative w-full">
                  <select className="appearance-none w-full p-3 pr-10 bg-white/15 border border-white/10 text-white text-sm rounded-lg">
                    <option className="bg-black text-white">Instagram</option>
                    <option className="bg-black text-white">LinkedIn</option>
                    <option className="bg-black text-white">Facebook</option>
                    <option className="bg-black text-white">frind</option>
                    <option className="bg-black text-white">Google</option>
                    <option className="bg-black text-white">Other</option>
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-white">
                    <IoIosArrowDown />
                  </div>
                </div>
              </div>

              {/* Submit Button */}
              <div className="mt-4 text-center">
                <Btn btnText="Submit Application" />
              </div>
            </form>
            <div className="hidden lg:block bg-white rounded-lg">
              <ReactPlayer
                url="https://youtu.be/pJBHe0XOR4U"
                controls
                playing
                muted
                width="100%"
                height="100%"
                className="rounded-3xl"
                config={{
                  youtube: {
                    playerVars: { modestbranding: 1 },
                  },
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
export default Contact;
