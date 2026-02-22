import {
  CiInstagram,
  CiLinkedin,
  CiTwitter,
  CiYoutube,
} from "react-icons/ci";
import logo from "../../assets/CEO-CLUB-Afg-logo.png"

function Footer() {
  return (
    <footer className="bg-black text-white px-0 2xl:px-32 ">
      {/* Top Section */}
      <div className="px-5 lg:px-12 2xl:px-32 py-6">
        <div className="flex flex-col lg:flex-row justify-between items-center text-center gap-8">
          {/* Socials */}
          <div className="flex flex-col items-center gap-2">
            <h2 className="text-lg font-medium">Follow Us</h2>
            <div className="flex gap-3">
              <a
                href="#"
                aria-label="LinkedIn"
                className="hover:text-blue-600 transition-transform duration-200 hover:scale-110"
              >
                <CiLinkedin className="text-2xl" />
              </a>
              <a
                href="#"
                aria-label="Instagram"
                className="hover:text-pink-500 transition-transform duration-200 hover:scale-110"
              >
                <CiInstagram className="text-2xl" />
              </a>
              <a
                href="#"
                aria-label="Twitter"
                className="hover:text-sky-500 transition-transform duration-200 hover:scale-110"
              >
                <CiTwitter className="text-2xl" />
              </a>
              <a
                href="#"
                aria-label="YouTube"
                className="hover:text-red-600 transition-transform duration-200 hover:scale-110"
              >
                <CiYoutube className="text-2xl" />
              </a>
            </div>
          </div>

          {/* Logo Placeholder */}
          <div><img src={logo} alt="" /></div>

          {/* Contact */}
          <div className="text-center lg:text-right">
            <h2 className="text-lg font-medium">Contact Us</h2>
            <a href="mailto:info@ceoclub.af" className="text-gray-300 hover:underline">
              info@ceoclub.af
            </a>
          </div>
        </div>
      </div>

      <hr className="border-gray-700" />

      {/* Bottom Links */}
      <div className="px-5 lg:px-12 py-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400">
          <div className="flex gap-4 flex-wrap justify-center">
            <a href="#" className="hover:underline">
              Terms & Conditions
            </a>
            <a href="#" className="hover:underline">
              Privacy Policy
            </a>
            <a href="#" className="hover:underline">
              Refund Policy
            </a>
          </div>
          <div>
            <p>&copy; 2025 CEO Club. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
