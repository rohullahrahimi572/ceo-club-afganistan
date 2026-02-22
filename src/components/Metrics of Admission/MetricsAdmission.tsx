import ExperienceImg from "../../assets/imgs/placement.png";
import Btn from "../Btn";
import MetricsSection from "./MetricsSection";

function MetricsAdmission() {
  return (
    <>
      <main className="bg-black text-white">
        <MetricsSection/>
        {/* Metrics Section */}
        

        {/* Experience CTA Section */}
        <section
          aria-labelledby="experience-heading"
          className="backdrop-blur-md bg-white/5 px-5 lg:px-44 2xl:px-64 py-8 "
        >
          <div className="backdrop-blur-md bg-white/5 text-white p-5  rounded-2xl grid grid-cols-1 md:grid-cols-2 gap-2">
            <div className="flex flex-col justify-center items-center lg:items-start gap-8 p-7">
              <h2 id="experience-heading" className="text-4xl font-semibold">
                Live the Hive <br /> Experience
              </h2>
              <Btn btnText="Apply now" />
            </div>
            <figure>
              <img
                className="h-full w-full rounded-lg object-cover"
                src={ExperienceImg}
                alt="Students engaging in the Hive learning experience"
              />
            </figure>
          </div>
        </section>
      </main>
    </>
  );
}

export default MetricsAdmission;
