import Learn from "../../components/Learning-Pedagogy/Learn"
import TechAndEntrepreneurship from "../../components/TEC & Enter/TechAndEntrepreneurship";
import Top_CEO from "../../components/Top-CEOS/Top_CEO";
import ScholarshipAvenues from "../../components/Scholarship Avenues/ScholarshipAvenues";
import Hostel from "../../components/Scholarship Avenues/Hostel";
import PropertyList from "../../components/Scholarship Avenues/PropertyList";
import Approach from "../../components/Learn uniquely/Challenge";
import Home from "../../components/CEOs-Info/Home";
function CEOTalks() {
  return (


    //
    <div className="mt-16">
      <TechAndEntrepreneurship />
      <Learn/>
      <Home />
      <Top_CEO />
      <Approach />
      <ScholarshipAvenues />
      <Hostel />
      <PropertyList />
    </div>
  );
}

export default CEOTalks;
