function MetricsSection() {
  return (
    <>
      <section
        aria-labelledby="metrics-heading"
        className="backdrop-blur-md bg-white/5 px-6 lg:px-[7rem] 2xl:px-60 py-8"
      >
        <div className="flex items-center">
          <h1 className="text-lg z-50 lg:text-4xl font-semibold">
            Metrics of Admission & Scholarship Decision
          </h1>
          <div className="absolute transform  h-8 lg:h-12 w-[4rem] lg:w-40 rotate-3 bg-[#BB7900]/40"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 mt-12 gap-3">
          {[
            { percent: "5%", label: "Profile and Background" },
            { percent: "15%", label: "Discovery Discussion" },
            { percent: "45%", label: "Solving a Business Case" },
            { percent: "33%", label: "Founder’s Culture Fit Call" },
          ].map((item, index) => (
            <article
              key={index}
              className="backdrop-blur-md bg-white/5 rounded-lg p-5 flex gap-3 items-center "
            >
              <h2 className="text-6xl text-[#BB7900]">{item.percent}</h2>
              <p className="text-sm">{item.label}</p>
            </article>
          ))}
        </div>

        <p className="pt-4 text-lg mt-6">
          Founding Cohort Strength: Handpicking{" "}
          <span className="text-amber-400 font-semibold">40 folks</span>
        </p>
      </section>
    </>
  );
}

export default MetricsSection;
