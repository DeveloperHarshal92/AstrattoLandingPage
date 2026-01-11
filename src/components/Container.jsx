import img from "../assets/img1.png";
import { RxMagicWand } from "react-icons/rx";

const Container = () => {
  return (
    <div
      className=" min-h-screen w-full relative text-black bg-no-repeat bg-center bg-cover"
      style={{ backgroundImage: `url(${img})` }}
    >
      <div className="min-h-[20vh] flex flex-col sm:flex-row justify-between gap-4 mt-1 px-4 sm:px-15">
        <div className="sm:mr-80 lg:ml-140 lg:w-fit lg:mr-60">
          <h1 className="mt-20 opacity-50 leading-relaxed">
            Igniting the spark of inspiration
          </h1>
        </div>
        <div className="flex flex-col gap-2 mt-4">
          <button className="w-full sm:w-60 bg-[#8A02F8] font-bold hover:scale-105 transition rounded-3xl p-2 text-white">
            Vai della creavtivita,23
          </button>
          <button className="w-full sm:w-30 sm:ml-30 ml-30 bg-[#8A02F8] font-bold hover:scale-105 transition rounded-3xl p-2 text-white">
            20121 Milano
          </button>
        </div>
      </div>
      <div className="min-h-[40vh] flex items-center justify-center text-center px-4">
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold leading-tight opacity-80">
          Unleash Your <br />
          Brand{" "}
          <span className="inline-block align-middle">
            <svg
              width="80"
              height="80"
              viewBox="0 0 60 60"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <circle cx="30" cy="30" r="26" stroke="#FF753E" strokeWidth="3" />
              <circle cx="30" cy="30" r="12" fill="#FF753E" />
              <path
                d="M18 38C22 42 38 42 42 38"
                stroke="#000"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <circle cx="44" cy="16" r="3" fill="#FF753E" />
            </svg>
          </span>{" "}
          with Our <br />
          <span className="bg-yellow-200 px-1 py-0.2 rounded-lg my-10 text-[#8902EB] inline-block -rotate-6">
            Mágico
          </span>{" "}
          Design
        </h1>
      </div>
      <div>
        <div className="w-full flex justify-center px-4 sm:px-10">
          <button className="w-full sm:w-auto px-4 py-3 sm:px-8 sm:py-4 bg-[#8800FB] text-white rounded-full text-sm sm:text-base flex items-center justify-center gap-2">
            <span>Create Magic</span>
            <RxMagicWand className="text-lg sm:text-xl" />
          </button>
        </div>

      </div>
    </div>
  );
};

export default Container;
