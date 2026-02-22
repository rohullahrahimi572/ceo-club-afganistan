import { IoLocationOutline } from "react-icons/io5";
import PropertyData from "./PropertyData";
import { GoLink } from "react-icons/go";
function PropertyList() {
  return (
    <>
      <div className="bg-black text-white">
        <div className="px-6 lg:px-24 2xl:px-32 py-9 ">
        
          <div className="overflow-x-auto">
            <div className="min-w-[800px]">
              <div>
                <div className="grid grid-cols-6 gap-2 py-8">
                  <div className="h-12 text-center flex flex-wrap justify-center items-center">
                    <h1 className=" text-lg">Property Name</h1>
                  </div>
                  <div className="h-12 text-center flex flex-wrap justify-center items-center">
                    <h1 className=" text-lg">Location </h1>
                  </div>

                  <div className="h-12 text-center flex flex-wrap justify-center items-center">
                    <h1 className=" text-lg">Minimum Sharing Rent</h1>
                  </div>

                  <div className="h-12 text-center flex flex-wrap justify-center items-center">
                    <h1 className=" text-lg">Maximum Sharing Rent</h1>
                  </div>
                  <div className="h-12 text-center flex flex-wrap justify-center items-center">
                    <h1 className=" text-lg">Minimum Solo Rent</h1>
                  </div>
                  <div className="bg-black w-40"></div>
                </div>

                <div className="space-y-2">
                  {PropertyData.map((Data) => (
                    <div
                      className="grid grid-cols-6 gap-2 backdrop-blur-md bg-white/10 shadow-lg p-2 rounded-2xl"
                      key={Data.PropertyId}
                    >
                      <div className="h-12 w-full px-3 rounded-xl shadow-white bg-black flex justify-center items-center">
                        <h2 className="text-md overflow-hidden flex text-center justify-center items-center">
                          {Data.PropertyName}
                        </h2>
                      </div>
                      <div className="h-12 w-full px-3 rounded-xl shadow-white bg-black flex justify-center items-center">
                        <h2 className="text-md overflow-hidden flex">
                          <a
                            href="#"
                            className="flex justify-between items-center gap-3 text-[#869DFF] underline"
                          >
                            <IoLocationOutline />
                            {Data.Location}
                          </a>
                        </h2>
                      </div>
                      <div className="h-12 w-full px-3 rounded-xl shadow-white bg-black flex justify-center items-center">
                        <h2 className="overflow-hidden flex text-xl pr-1">
                          {Data.MinimumSharingRent}
                        </h2>
                        <p className="text-sm text-gray-400">plus tax</p>
                      </div>
                      <div className="h-12 w-full px-3 rounded-xl shadow-white bg-black flex justify-center items-center">
                        <h2 className="overflow-hidden flex text-xl pr-1">
                          {Data.MaximumSharingRent}
                        </h2>
                        <p className="text-sm text-gray-400">plus tax</p>
                      </div>
                      <div className="h-12 w-full px-3 rounded-xl shadow-white bg-black flex justify-center items-center">
                        <h2 className="overflow-hidden flex text-xl pr-1">
                          {Data.MinimumSoloRent}
                        </h2>
                        <p className="text-sm text-gray-400">plus tax</p>
                      </div>
                      <div className="h-12 w-full px-3 rounded-xl shadow-white bg-black flex justify-center items-center">
                        <GoLink className="text-[#869DFF] font-extralight" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
export default PropertyList;
