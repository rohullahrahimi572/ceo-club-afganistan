import { useParams } from "react-router-dom";
import { FaLinkedin } from "react-icons/fa";
import courseData from "./CEOData";

const CEOs = () => {
  const { id } = useParams();
  const course = courseData.find((item) => item.id === parseInt(id ?? "0"));

  if (!course) {
    return <div className="text-white p-10">Course not found.</div>;
  }

  return (
    <div className="bg-black text-white min-h-screen mt-11">
      <div className="grid grid-cols-1 px-6 gap-9 md:px-24 py-15 justify-center md:grid-cols-2 lg:gap-60 xl:gap-20">
        <div className="h-72 w-full overflow-hidden max-w-md md:max-w-lg lg:w-5xl">
          <img
            src={course.image}
            alt={course.title}
            className="rounded-xl w-full h-full object-cover lg:w-4xl"
          />
        </div>
        <div className="space-y-3">
          <div>
            <h1 className="text-xl md:text-2xl font-bold">{course.title}</h1>
            <p className="text-[12px] text-gray-400 md:text-sm font-semibold py-2 md:w-82">
              {course.description}
            </p>
          </div>
          <div>
            <h1 className="text-lg md:text-xl font-bold">{course.title2}</h1>
            <p className="text-[12px] text-gray-400 md:text-sm font-semibold py-2 md:w-82">
              {course.description2}
            </p>
          </div>
          <div className="flex items-center gap-6">
            <button className="cursor-pointer border border-gray-800 w-[130px] h-[36px] text-[12px] md:w-[200px] md:h-[50px] lg:w-[200px] lg:h-[40px] lg:text-sm  bg-[radial-gradient(circle_at_left,_black,_orange)] rounded-lg">
              {course.btn}
            </button>
            <FaLinkedin size={40} />
          </div>
        </div>
      </div>

      <span className="flex justify-center h-[2px] bg-gray-600 w-82 ml-5 sm:w-sm sm:ml-6 md:ml-24 md:w-xl lg:w-3xl xl:w-4xl"></span>

      <div className="px-6 space-y-5 pt-6 pb-10 md:w-5xl md:px-24">
        <h1 className="text-xl md:text-3xl font-bold mb-2">About</h1>
        <p className="text-gray-400 text-[12px] md:text-sm leading-6 md:w-xl lg:w-2xl xl:w-4xl">
          {course.about}
        </p>
        <h1 className="text-xl md:text-3xl font-bold mb-2">Education</h1>
        <p className="text-gray-400 text-[12px] md:text-sm leading-6 md:w-xl lg:w-2xl xl:w-4xl">
          {course.education}
        </p>
        <h1 className="text-xl md:text-3xl font-bold mb-2">Languages</h1>
        <p className="text-gray-400 text-[12px] md:text-sm leading-6 md:w-2xl lg:w-5xl">
          {course.languages}
        </p>
      </div>
    </div>
  );
};

export default CEOs;
