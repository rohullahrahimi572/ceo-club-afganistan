import TheNewAgeData from "./TheNewAgeData";
import ship from "../../assets/imgs/ship.png";
function TheNewAge() {
  return (
    <>
      <section
        aria-labelledby="hive-residency-heading"
        className="py-8 bg-black/90 backdrop-blur-md text-white"
      >
        {/* <h1
          id="hive-residency-heading"
          className="text-white flex justify-center text-3xl font-semibold pt-6 text-center"
        >
          The New-Age
          <span className="backdrop-blur-md bg-[#BB7900]/40 rotate-2 py-2 inline-block">
            Hive Residency
          </span>
        </h1> */}
        <div className="flex flex-col justify-center items-center">
          <h1 className="text-lg z-50 lg:text-4xl font-semibold">
            The New-Age Hive Residency
          </h1>
          <div className="absolute transform -translate-x-[-3.7rem] lg:-translate-x-[-7.3rem] h-8 lg:h-12 w-[8rem] lg:w-64 rotate-3 bg-[#BB7900]/40"></div>
        </div>

        <div className="p-6 lg:px-44 2xl:px-60 pt-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 z-50 relative overflow-hidden ">
            {TheNewAgeData.map((data, index) => (
              <figure
                key={index}
                className="flex flex-col gap-3 items-center text-center z-10"
              >
                <img
                  className="w-full rounded-lg"
                  src={data.cardImg}
                  alt={`Hive Residency feature: ${data.cardTitle} ${data.cardTitle2}`}
                />
                <figcaption>
                  <h2 className="text-lg font-semibold">{data.cardTitle}</h2>
                  <h2 className="text-lg font-semibold">{data.cardTitle2}</h2>
                </figcaption>
              </figure>
            ))}
            <img
              src={ship}
              className="absolute top-32 md:top-0 left-1/2 transform -translate-x-1/2  h-auto w-auto"
              alt=""
            />
          </div>
        </div>
      </section>
    </>
  );
}

export default TheNewAge;
