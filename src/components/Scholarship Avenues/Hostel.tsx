import HostelImg1 from "../../assets/imgs/Hostel1.png";
import HostelImg2 from "../../assets/imgs/Hostel2.png";
import HostelImg3 from "../../assets/imgs/Hostel3.png";
import HostelImg4 from "../../assets/imgs/Hostel4.png";
const tags = [
  "Growth and Revenue",
  "Demand & Growth Specialist",
  "Partnerships Specialist",
 
];
interface HostelData {
  img: string;
  id: number;
}
const HostelData: HostelData[] = [
  {
    img: HostelImg1,
    id: 1,
  },
  {
    img: HostelImg2,
    id: 2,
  },
  {
    img: HostelImg3,
    id: 3,
  },
  {
    img: HostelImg4,
    id: 4,
  },
];

function Hostel() {
  return (
    <>
      <div className="bg-black text-white">
        <div className="px-6 py-4 lg:px-60">
          <h1 className="text-xl lg:text-5xl font-semibold text-center">
            Hostel in collaboration with Housr
          </h1>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mt-12">
            {HostelData.map((HostelImg) => (
              <div key={HostelImg.id}>
                <img
                  className="h-full w-full rounded-lg"
                  src={HostelImg.img}
                  alt=""
                />
              </div>
            ))}
          </div>
        </div>
        <div className="px-6 lg:px-24 2xl:px-32 mt-4">
          <div className="backdrop-blur-md bg-black/50 shadow-lg border border-gray-700 p-4 rounded-xl">
            <h1 className="text-center text-xl font-bold mb-3">AMENITIES INCLUDED:</h1>
            <div className="flex flex-wrap justify-center gap-2">
              {[...tags].map((tag, idx) => (
                <span
                  key={idx}
                  className="bg-[#1f1f1f] px-4 py-1 rounded-full text-sm xl:text-base mx-2"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
export default Hostel;
