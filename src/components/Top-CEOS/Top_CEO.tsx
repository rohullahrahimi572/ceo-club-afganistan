import React, { useEffect, useState } from "react";
import items from "./Data"; // Import the data file
const ScrollSpyExample: React.FC = () => {
  useEffect(() => {
    const sections = document.querySelectorAll("[id^='item']");
    const navLinks = document.querySelectorAll("nav a");

    const onScroll = () => {
      let current: string = "";

      // ScrollSpy logic
      sections.forEach((section) => {
        const sectionTop = section.getBoundingClientRect().top + window.scrollY;
        const sectionHeight = section.clientHeight;

        if (
          window.scrollY >= sectionTop - 100 &&
          window.scrollY < sectionTop + sectionHeight
        ) {
          current = section.getAttribute("id") || "";
        }
      });

      navLinks.forEach((link) => {
        link.classList.remove("active");
        if (link.getAttribute("href") === `#${current}`) {
          link.classList.add("active");
        }
      });
    };

    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <div className="bg-[#0F0F0F]">
        <div className="pt-12 px-6 lg:px-24 2xl:px-32 py-4 text-white flex flex-col">
          <h1 className="text-3xl font-bold 2xl:text-left 2xl:text-3xl pb-3">
            <span className="text-orange-300">Top CEO Of</span> Afghanistan
          </h1>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 px-6 lg:px-24 2xl:px-32 gap-8  2xl:space-x-8 2xl:space-y-0">
          {/* Side navigation */}
          <nav className="sticky top-24 h-[80vh] bg-[#191919] p-4 space-y-2 self-start rounded shadow hidden lg:block">
            {items.map((data) => (
              <div
                key={data.id}
                className="relative h-24 rounded bg-cover bg-center p-5 items-end"
                style={{
                  backgroundImage: `linear-gradient(to bottom, rgba(9.9, 8, 0, 0.6), rgba(0.9, 0, 0, 3.0)), url(${data.img})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  borderRadius: "8px",
                }}
              >
                <div className="w-24">
                  <a
                    href={`#item${data.id}`}
                    className="block text-white font-bold text-sm w-full px-1 py-1"
                  >
                    {data.title}
                  </a>
                </div>
                <div className="">
                  <p className="text-white text-sm">{data.text}</p>
                </div>
              </div>
            ))}
          </nav>

          {/* Content */}
          <main className="lg:col-span-2 space-y-4 ">
            {items.map((alldata) => (
              <div className="" id={`item${alldata.id}`} key={alldata.id}>
                {" "}
                <div className="flex flex-col mb-4">
                  <h1 className="font-semibold text-3xl bg-gradient-to-r from-white to-gray-600 bg-clip-text text-transparent ">
                    {alldata.title}
                  </h1>
                  <h1 className="font-semibold text-3xl bg-gradient-to-r from-white to-gray-600 bg-clip-text text-transparent ">
                    {alldata.text}
                  </h1>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 rounded-2xl">
                  {alldata.Chapter.map((allcard) => (
                    <div
                      key={allcard.id}
                      className="border border-white/10 p-4 flex flex-col gap-3 rounded-2xl bg-[#191919]"
                    >
                      <div className="relative">
                        <header className="absolute top-[-20px] right-[1px] rotate-3 backdrop-blur-md bg-[#BB7900]/40 px-3 py-2 text-white">
                          <h2 className="text-xl font-bold">
                            {allcard.Sprint}
                          </h2>
                        </header>
                      </div>

                      <img src={allcard.img} alt="" />
                      <h1 className="text-white">{allcard.title}</h1>
                      <hr className="border border-b-gray-500 my-2" />
                      <ExpandableText
                        text={allcard.text}
                        intro={allcard.intro}
                      />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </main>

          {/* Tailwind class for active link */}
          <style>
            {`
              nav a.active {
                backdrop-filter: blur(12px);
                background-color: rgba(187, 121, 0, 0.4);
                color: white;
              }
            `}
          </style>
        </div>
      </div>

    
    </>
  );
};

// ExpandableText Component
const ExpandableText = ({ text, intro }: { text: string; intro: string }) => {
  const [open, setOpen] = useState(false);

  return (
    <div className="text-white text-sm">
      <div
        className="flex justify-between items-center cursor-pointer"
        onClick={() => setOpen(!open)}
      >
        <span>{open ? text : intro}</span>
        <span className="ml-2 text-lg">{open ? "−" : "+"}</span>
      </div>
    </div>
  );
};

export default ScrollSpyExample;
