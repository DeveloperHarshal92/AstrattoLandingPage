import React from "react";

const About = () => {
  return (
    <div className="h-fit flex flex-col justify-center items-center gap-7 p-4 sm:p-5 my-7">
      
      <h3 className="text-sm uppercase tracking-widest text-gray-500">
        — About Astratto
      </h3>

      <h1 className="text-3xl sm:text-4xl lg:text-5xl font-medium leading-tight text-black text-center px-2">
        Our <span className="text-gray-400">visionary</span>{" "}
        <span className="text-orange-500 font-semibold">artisans</span>{" "}
        collaborate <br />

        <span className="text-purple-500 font-semibold">seamlessly</span> to craft
        <span className="inline-block align-middle mx-2 w-10 h-10 sm:w-14 sm:h-14">
          <svg viewBox="0 0 60 60" fill="none" className="w-full h-full">
            <circle cx="30" cy="30" r="26" stroke="#6A00FF" strokeWidth="3" />
            <circle cx="30" cy="30" r="12" fill="#6A00FF" />
            <path
              d="M18 38C22 42 38 42 42 38"
              stroke="#000"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <circle cx="44" cy="16" r="3" fill="#6A00FF" />
          </svg>
        </span>
        inspiring{" "}
        <span className="text-purple-500 font-semibold">experiences,</span>
        <br />

        <span className="text-orange-500 font-semibold">leaving</span> lasting{" "}
        <span className="text-gray-400">imprints</span> on{" "}
        <span className="text-purple-500 font-semibold">brands</span>
        <br /> and spaces.
      </h1>
    </div>
  );
};

export default About;
