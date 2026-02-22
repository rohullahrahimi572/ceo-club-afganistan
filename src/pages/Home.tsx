import About from "../components/about/About";
import Achive from "../components/Achive/Achive";
import Gallery from "../components/Gallery/Gallery";
import Hero from "../components/Hero/Hero";
import Challenge from "../components/Learn uniquely/Challenge";
import Learnuniquely from "../components/Learn uniquely/Learnuniquely";
import MetricsAdmission from "../components/Metrics of Admission/MetricsAdmission";
import TheNewAge from "../components/Metrics of Admission/TheNewAge";
import Placement from "../components/Placement/Placement";
import StudentsOutshined from "../components/Students-outshined/StudentsOutshined";

import { useEffect, useRef } from "react";
import { useParams } from "react-router-dom";
function Home() {
  const { section } = useParams();

  const heroRef = useRef<HTMLDivElement>(null);
  const highlightsRef = useRef<HTMLDivElement>(null);
  const challengesRef = useRef<HTMLDivElement>(null);
  const admissionRef = useRef<HTMLDivElement>(null);
  const residencyRef = useRef<HTMLDivElement>(null);
  const financingRef = useRef<HTMLDivElement>(null);

  const sectionMap = {
    hero: heroRef,
    highlights: highlightsRef,
    challenges: challengesRef,
    admission: admissionRef,
    residency: residencyRef,
    financing: financingRef,
  } as const;

  useEffect(() => {
    const ref = sectionMap[section as keyof typeof sectionMap];
    if (ref?.current) {
      const topOffset = ref.current.getBoundingClientRect().top + window.pageYOffset - 100; 
      window.scrollTo({ top: topOffset, behavior: "smooth" });
    }
  }, [section]);

  return (
    <div className="text-white bg-black px-4 py-8 space-y-20">
      {/* Hero Section */}
      <div ref={heroRef} aria-labelledby="hero">
        <Hero />
      </div>

      {/* About Section */}
      <section id="about" aria-labelledby="about-us">
        <About />
      </section>

      {/* Placement Section */}
      <section id="placement" aria-labelledby="placement">
        <Placement />
      </section>

      {/* Achieve Section */}
      <section id="achievements" aria-labelledby="achievements">
        <Achive />
      </section>

      {/* Highlights Section */}
      <section ref={highlightsRef} id="highlights" aria-labelledby="highlights">
        <Learnuniquely />
      </section>

      {/* Challenges Section */}
      <section ref={challengesRef} id="challenges" aria-labelledby="challenges">
        <Challenge />
      </section>

      {/* Gallery Section */}
      <section id="gallery" aria-labelledby="gallery">
        <Gallery />
      </section>

      {/* Students Outshined Section */}
      <section id="students" aria-labelledby="students-outshined">
        <StudentsOutshined />
      </section>

      {/* Admission Section */}
      <section ref={admissionRef} id="admission" aria-labelledby="admission">
        <MetricsAdmission />
      </section>

      {/* Residency Section */}
      <section ref={residencyRef} id="residency" aria-labelledby="residency">
        <MetricsAdmission />
      </section>

      {/* Financing Section */}
      <section ref={financingRef} id="financing" aria-labelledby="financing">
        <TheNewAge />
      </section>
    </div>
  );
}

export default Home;
