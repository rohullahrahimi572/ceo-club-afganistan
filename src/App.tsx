
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";
import ScrollTop from "./pages/ScrollTop";
import Home from "./pages/Home";
import Contact from "./pages/Contact/Contact";
import CEOTalks from "./pages/CEOs-Talks/CEOTalks"; // renamed folder & file
import CEOs from "./components/CEOs-Info/CEOs";
import NotFound from "./pages/NotFound";

function App() {
  return (
    <Router>
      <ScrollTop />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/home/:section" element={<Home />} />
        <Route path="/ceo-talks" element={<CEOTalks />} />
        <Route path="/course/:id" element={<CEOs />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;

