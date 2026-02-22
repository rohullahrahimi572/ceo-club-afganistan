import React, { useState } from "react";
import {
  FaAngleDown,
  FaBars,
  FaList,
  FaStar,
  FaPencil,
  FaSpeakerDeck,
} from "react-icons/fa6";
import { PiListChecksBold, PiSpeakerHighFill } from "react-icons/pi";
import { TbTargetArrow, TbBellRinging } from "react-icons/tb";
import { GiStarFormation } from "react-icons/gi";
import { HiOutlineBellAlert, HiAcademicCap } from "react-icons/hi2";
import { BsCalendar2Date } from "react-icons/bs";
import logo from "../../assets/CEO-CLUB-Afg-logo.png";
import img1 from "../../assets/imgs/about2.png";
import { TiTick } from "react-icons/ti";
import { FaTimes } from "react-icons/fa";

import { Link } from "react-router-dom";

const Navbar = () => {
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [sidebar, setSidebar] = useState(false);

  return (
    <div className="flex justify-between items-center h-[40px] fixed top-5 right-0 left-0 z-50">
      <div className="bg-black w-full text-white h-24 flex justify-between items-center px-6 ">
        <div className="w-32 h-10">
          <Link to="/">
            <img src={logo} alt="" />
          </Link>
        </div>

        <div className="hidden lg:flex gap-12">
          <ul className="flex justify-center items-center w-[660px] border border-gray-700 h-12 rounded-full text-main-color-3 lg:gap-10 xl:gap-12 font-normal text-md">
            {/* CEO's Talks */}
            <li
              onMouseOver={() => setActiveMenu("pgp")}
              onMouseLeave={() => setActiveMenu(null)}
              className="relative flex items-center gap-1"
            >
              <div className="flex items-center relative gap-1">
                <p className="px-2 py-1  text-[9px] font-bold text-black bg-red-400 top-1 -left-8 rounded-full absolute">
                  NEW
                </p>
                <Link to="/ceo-talks">
                  <div className="flex items-center gap-1 cursor-pointer font-bold text-[14px] text-gray-400">
                    CEO's Talks <FaAngleDown className="mt-2" />
                  </div>
                </Link>

                <div className="relative mt-[70px] right-80">
                  {activeMenu === "pgp" && (
                    <div className="absolute ml-32 border border-gray-700 w-[700px] h-[420px] overflow-hidden flex justify-evenly gap-10 text-[15px] rounded-md bg-black text-white">
                      <div className="w-[80%] px-2 flex flex-col">
                        <Link to="/home/highlights">
                          <DropdownItem
                            icon={<FaSpeakerDeck size={16} />}
                            title="Highlights"
                            subtitle="Duration, Cohort Size & More"
                          />
                        </Link>

                        <Link to="/home/challenges">
                          <DropdownItem
                            icon={<PiListChecksBold size={16} />}
                            title="Challenges"
                            subtitle="No lectures, just real world challenges"
                          />
                        </Link>
                        <Link to="/home/admission">
                          <DropdownItem
                            icon={<TbTargetArrow size={16} />}
                            title="Admission Process"
                            subtitle="No exams, 180 minutes of conversation"
                          />
                        </Link>
                        <Link to="/home/residency">
                          <DropdownItem
                            icon={<GiStarFormation size={16} />}
                            title="Hive Residency"
                            subtitle="6 Months Hive Residency"
                          />
                        </Link>
                        <Link to="/home/financing">
                          <DropdownItem
                            icon={<HiOutlineBellAlert size={16} />}
                            title="Fees and Financing"
                            subtitle="Admission fee and Scholarship Avenues"
                          />
                        </Link>
                      </div>

                      <div className="h-[250px] relative w-[400px] border-gray-500 border mr-20 mt-10 rounded-md">
                        <p className="absolute right-2 top-1 font-bold text-black px-2 py-1 text-[8px] rounded-full bg-red-400">
                          WATCH
                        </p>
                        <h1 className="pl-2 text-sm pt-8">
                          Check out the new Hive Campus
                        </h1>
                        <div className="flex justify-center items-center px-5 w-[240px] h-[130px]">
                          <img src={img1} alt="Hive Campus" />
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </li>

            {/* Other dropdowns like Membership remain the same */}
            <li
              onMouseOver={() => setActiveMenu("course")}
              onMouseLeave={() => setActiveMenu(null)}
              className="relative flex items-center gap-1 rounded-full h-8 text-[14px] pl-5"
            >
              <div className="flex items-center gap-1">
                <div className="flex items-center gap-1 font-bold cursor-pointer text-[14px] text-gray-400">
                  MemberShip <FaAngleDown className="mt-2" />
                </div>
              </div>
            </li>

            <li className="text-gray-400 cursor-pointer font-bold text-[14px]">
              Events
            </li>
            <li className="text-gray-400 cursor-pointer font-bold text-[14px]">
              Blogs
            </li>
            <li className="text-gray-400 cursor-pointer font-bold text-[14px]">
              About Us
            </li>
          </ul>
        </div>

        <div className="flex justify-center gap-4 items-center">
          <div className="border border-gray-700 rounded-lg px-1 md:px-2 py-1">
            <Link to="/contact">
              <button className="bg-gradient-to-r from-[#091e2f] to-[#E69500] text-[12px] w-[90px] h-[30px] md:w-[120px] md:h-[40px] md:text-sm rounded-lg hover:scale-105 active:scale-95 transition-all duration-500 ease-in-out shadow-md">
                Join The CEO
              </button>
            </Link>
          </div>
          <div className="lg:hidden z-50">
            <button onClick={() => setSidebar(!sidebar)}>
              {sidebar ? <FaTimes size={22} /> : <FaBars size={22} />}
            </button>
          </div>
        </div>
      </div>
      {/* Mobile Menu stays unchanged */}
      {/* Mobile Menu */}{" "}
      <div
        className={`lg:hidden fixed top-[70px] left-0 right-0 w-full bg-black text-white overflow-hidden transition-all duration-500 ease-in-out ${
          sidebar ? "h-screen py-4" : "max-h-0 py-0"
        }`}
      >
        <ul className=" group flex flex-col px-6 gap-4 text-sm hover:border border-gray-600">
          {/* <li className="border-gray-700 pb-2 cursor-pointer md:ml-10">
            Offline PGP Program
          </li> */}
          <Link to="/ceo-talks">
            <div className="flex items-center gap-1 cursor-pointer font-bold text-[14px] text-white">
              CEO's Talks
            </div>
          </Link>
          <div className="grid grid-cols-2 gap-8 md:ml-14">
            <Link to="/home/highlights">
              <DropdownMobile icon={<TiTick size={20} />} label="Curriculum" />
            </Link>
            <Link to="/home/challenges">
              <DropdownMobile icon={<FaList size={16} />} label="Challenges" />
            </Link>
            <Link to="/home/admission">
              <DropdownMobile
                icon={<PiSpeakerHighFill size={16} />}
                label="Shark Tank"
              />
            </Link>
            <Link to="/home/residency">
              <DropdownMobile
                icon={<TbBellRinging size={16} />}
                label="Asmission Process"
              />
            </Link>
            <Link to="/home/financing">
              <DropdownMobile
                icon={<TbTargetArrow size={16} />}
                label="Hive Residency"
              />
            </Link>
            <Link to="/home/financing">
              <DropdownMobile
                icon={<GiStarFormation size={16} />}
                label="Fees and Financing"
              />
            </Link>
          </div>

          <li className="border-gray-700 pb-2 pt-10 cursor-pointer md:ml-10">
            Online Launchpad Program
          </li>
          <div className="grid grid-cols-2 gap-8 md:ml-14">
            <Link to="/home/residency">
              <DropdownMobile
                icon={<FaPencil size={12} />}
                label="Projects that stand out"
              />
            </Link>
            <Link to="/home/residency">
              <DropdownMobile
                icon={<BsCalendar2Date size={16} />}
                label="Weekly Outline"
              />
            </Link>
            <Link to="/home/residency">
              <DropdownMobile
                icon={<HiAcademicCap size={16} />}
                label="Mentors"
              />
            </Link>
            <Link to="/home/residency">
              <DropdownMobile
                icon={<FaStar size={16} />}
                label="Sales Leaders"
              />
            </Link>
          </div>

          <div className="flex w-xl md:w-3xl md:px-10 md:gap-40 items-center pt-4 gap-10">
            <button className="bg-gray-900 px-12 py-2 md:px-20 rounded-lg">
              Events
            </button>
            <button className="bg-gray-900 px-12 py-2 md:px-20 rounded-lg">
              Blogs
            </button>
          </div>
        </ul>
      </div>
    </div>
  );
};

// Reusable Desktop Dropdown Item
// const DropdownItem = ({
//   icon,
//   title,
//   subtitle,
// }: {
//   icon: React.ReactNode;
//   title: string;
//   subtitle: string;
// }) => (
//   <div className="flex gap-2 mt-2 items-center cursor-pointer text-white rounded-lg  border border-black hover:border hover:border-gray-600 hover:bg-gray-950 hover:transform transition-all px-2 py-2">
//     <span className="border-1 rounded-lg px-2 border-gray-700 py-2">
//       {icon}
//     </span>
//     <h1 className="text-sm font-semibold">
//       {title}
//       <br />
//       <span className="text-gray-500 text-sm">{subtitle}</span>
//     </h1>
//   </div>
// );

// Reusable Mobile Dropdown Item
// const DropdownMobile = ({
//   icon,
//   label,
// }: {
//   icon: React.ReactNode;
//   label: string;
// }) => (
//   <div className="flex items-center gap-3">
//     <span className="px-1 py-1 rounded-lg  hover:border border-gray-500">
//       {icon}
//     </span>
//     <p>{label}</p>
//   </div>
// );

//     </div>
//   );
// };

const DropdownItem = ({
  icon,
  title,
  subtitle,
}: {
  icon: React.ReactNode;
  title: string;
  subtitle: string;
}) => (
  <div className="flex gap-2 mt-2 items-center cursor-pointer text-white rounded-lg border border-black hover:border hover:border-gray-600 hover:bg-gray-950 hover:transform transition-all px-2 py-2">
    <span className="border-1 rounded-lg px-2 border-gray-700 py-2">
      {icon}
    </span>
    <h1 className="text-sm font-semibold">
      {title}
      <br />
      <span className="text-gray-500 text-sm">{subtitle}</span>
    </h1>
  </div>
);

const DropdownMobile = ({
  icon,
  label,
}: {
  icon: React.ReactNode;
  label: string;
}) => (
  <div className="flex items-center gap-3">
    <span className="px-1 py-1 rounded-lg hover:border border-gray-500">
      {icon}
    </span>
    <p>{label}</p>
  </div>
);

export default Navbar;
