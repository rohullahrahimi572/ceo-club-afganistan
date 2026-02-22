import { useNavigate } from "react-router-dom";
import courses from "./CEOData";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useState } from "react";

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-black text-white min-h-screen px-6 py-10 lg:px-24 2xl:px-32">
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3  gap-6">
        {courses.map((course) => (
          <div
            key={course.id}
            className="cursor-pointer bg-gray-950 p-4 rounded-xl border space-y-5 border-gray-700"
          >
            <div className="h-72 w-full overflow-hidden max-w-md md:max-w-lg lg:max-w-2xl">
              <img
                onClick={() => navigate(`/course/${course.id}`)}
                src={course.image}
                alt={course.title}
                className="rounded-xl w-full h-full object-cover"
              />
            </div>
            <div
              onClick={() => navigate(`/course/${course.id}`)}
              className="flex justify-between items-center"
            >
              <h2 className="text-xl font-semibold">{course.title}</h2>
              <FontAwesomeIcon icon={course.icon} />
            </div>
            <hr className="text-gray-700" />
            <ExpandableText
              intro={course.description}
              text={course.descriptionIntro}
            />
            {/* <p className="text-gray-300">{course.description}</p> */}
          </div>
        ))}
      </div>
    </div>
  );
};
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

export default Home;
