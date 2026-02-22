import { FaArrowRightLong } from "react-icons/fa6";
import ChallengeData from "./ChallengeData";
import ChallengeData2 from "./ChallengeData2";
import ChallengeData3 from "./ChallengeData3";
import ship from "../../assets/imgs/ship.png";
function Approach() {
  return (
    <>
      <section className="relative overflow-hidden ">
        <main className="p-6 lg:px-24 2xl:px-32 bg-black pt-20 text-white relative ">
          {/* Section 1 */}
          <section aria-labelledby="learn-uniquely">
            <div className="flex flex-col justify-center items-center">
              <h1 className="text-lg lg:text-4xl font-semibold">
                Learn uniquely with a zero classes approach
              </h1>
              <div className="absolute transform -translate-x-[-3rem] lg:-translate-x-[-6rem] h-10 lg:h-14 w-28 lg:w-52 rotate-3 bg-[#BB7900]/40"></div>
            </div>
            <p className="mt-8 text-gray-400">
              No lectures, just real-world challenges
            </p>

            <div className="flex justify-between items-center flex-wrap mt-8">
              <h2 className="text-3xl lg:text-5xl font-semibold text-gray-500">
                Build Founder's Persona
              </h2>
              <h3 className="flex items-center gap-3  text-gray-500 text-3xl lg:text-5xl font-semibold">
                Challenge 1 <FaArrowRightLong /> 3
              </h3>
            </div>

            <div className="overflow-x-auto">
              <div className="min-w-[800px]">
                <div className="grid grid-cols-3 gap-3.5 mt-7 ">
                  {ChallengeData.map((data, index) => (
                    <a href="#" key={index}>
                      <article
                        key={`challenge1-${index}`}
                        className="relative z-10 flex flex-col items-start gap-4 backdrop-blur-md bg-white/5 rounded-2xl shadow-lg text-white p-5"
                      >
                        <header className="absolute top-[-5px] left-[-6px] rotate-3 backdrop-blur-md bg-[#BB7900]/40 px-3 py-2">
                          <h4 className="text-xl font-bold">
                            Challenge {data.Challenge}
                          </h4>
                        </header>
                        <img
                          className="w-full"
                          src={data.cardImg}
                          alt={`Challenge ${data.Challenge} visual`}
                        />
                        <h5 className="text-lg font-bold">
                          <span className="text-[#a2b3ff]">
                            {data.cardTitle}{" "}
                          </span>
                          <br />
                          {data.cardTitle2}
                        </h5>
                        <p className="text-gray-500">{data.cardDescription}</p>
                      </article>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Section 2 */}
          <section aria-labelledby="challenge-4-6" className="mt-20  ">
            <div className="flex justify-between items-center flex-wrap mt-8 relative z-10">
              <h2 className="text-3xl lg:text-5xl font-semibold text-gray-500">
                Build Founder's Persona
              </h2>
              <h3 className="flex items-center gap-3 text-gray-500 text-3xl lg:text-5xl font-semibold">
                Challenge 4 <FaArrowRightLong /> 6
              </h3>
            </div>
            <div className="overflow-x-auto">
              <div className="min-w-[800px]">
                <div className="grid grid-cols-3 gap-3.5 mt-7 ">
                  {ChallengeData2.map((data, index) => (
                    <a href="#" key={data.cardId}>
                      <article
                        key={`challenge2-${index}`}
                        className="relative z-10 flex flex-col items-start gap-4 backdrop-blur-md bg-white/5 rounded-2xl shadow-lg text-white p-5"
                      >
                        <header className="absolute top-[-5px] left-[-6px] rotate-3 backdrop-blur-md bg-[#BB7900]/40 px-3 py-2">
                          <h4 className="text-xl font-bold">
                            Challenge {data.Challenge}
                          </h4>
                        </header>
                        <img
                          className="w-full"
                          src={data.cardImg}
                          alt={`Challenge ${data.Challenge} image`}
                        />
                        <h5 className="text-lg font-bold">
                          <span className="text-[#a2b3ff]">
                            {data.cardTitle}{" "}
                          </span>
                          <br />
                          {data.cardTitle2}
                        </h5>
                        <p className="text-gray-500">{data.cardDescription}</p>
                      </article>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Section 3 */}
          <section aria-labelledby="challenge-7-8" className="mt-20">
            <div className="flex justify-between items-center flex-wrap mt-8">
              <h2 className="text-3xl lg:text-5xl font-semibold text-gray-500">
                Marketing
              </h2>
              <h3 className="flex items-center gap-3 text-gray-500 text-3xl lg:text-5xl font-semibold">
                Challenge 7 <FaArrowRightLong /> 8
              </h3>
            </div>
            <div className="overflow-x-auto">
              <div className="min-w-[800px]">
                <div className="grid grid-cols-2 gap-3.5 mt-7 ">
                  {ChallengeData3.map((data, index) => (
                    <a href="#" key={data.cardId}>
                      <article
                        key={`challenge3-${index}`}
                        className="relative flex flex-col items-start gap-4 backdrop-blur-md bg-white/5 rounded-2xl shadow-lg text-white p-5"
                      >
                        <header className="absolute top-[-5px] left-[-6px] rotate-3 backdrop-blur-md bg-[#BB7900]/40 px-3 py-2">
                          <h4 className="text-xl font-bold">
                            Challenge {data.Challenge}
                          </h4>
                        </header>
                        <img
                          className="w-full"
                          src={data.cardImg}
                          alt={`Challenge ${data.Challenge} preview`}
                        />
                        <h5 className="text-lg font-bold">
                          <span className="text-[#a2b3ff]">
                            {data.cardTitle}{" "}
                          </span>
                          <br />
                          {data.cardTitle2}
                        </h5>
                        <p className="text-gray-500">{data.cardDescription}</p>
                      </article>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </section>
        </main>
        <img
          src={ship}
          className="absolute top-[40rem] md:top-96 lg:top-[36rem] left-1/2 transform -translate-x-1/2  h-auto w-auto"
          alt=""
        />
      </section>
    </>
  );
}

export default Approach;
