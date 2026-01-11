import { BsTwitterX } from "react-icons/bs";
import { FaLinkedinIn } from "react-icons/fa6";
import { BsInstagram } from "react-icons/bs";

const ContactUs = () => {
  return (
    <div className=" w-full my-3 mx-2 sm:mx-4 lg:mx-10 rounded-3xl border-black lg:p-5 lg:my-5">
      <div className="h-full w-full border-2 border-[#8800FB] rounded-3xl flex flex-col items-center gap-5 pt-10 lg:pt-20">
        <div className=" text-[#CEA7D2] font-medium lg:text-2xl sm:text-lg">
          <h2>Open the door to forging your brand's story</h2>
        </div>
        <div className="text-3xl sm:text-4xl lg:text-5xl font-bold text-center px-3">
          <h1 className="leading-relaxed my-6">
            Embark on a Transformative
            Journey <br /> Shaping{" "}
            <button className="bg-yellow-300 rounded-2xl p-2 rotate-2">
              Your Brand's Destiny
            </button>{" "}
            throught our <br />
            Dedicated Partnership
          </h1>
        </div>
        <div className="text-lg opacity-50 border-b-2 border-b-black w-full sm:w-4/5 px-3 text-center pb-5">
          <h3>
            Join us on a transformative journey to shape your brand's destiny
            through our <br />{" "}
            dedicated partnership, crafting a narrative that resonates
          </h3>
        </div>
        <div className="flex flex-col lg:flex-row items-center gap-6 lg:gap-10 mb-10 text-center lg:text-left">
          <div>
            <h1>Via della Creativitä, 23, 20121 Milano</h1>
          </div>
          <div className="flex gap-9 text-2xl mx-0 lg:mx-20">
            <BsTwitterX className="cursor-pointer hover:text-[#8800FB]" />
            <FaLinkedinIn className="cursor-pointer hover:text-[#8800FB]" />
            <BsInstagram className="cursor-pointer hover:text-[#8800FB]" />
          </div>
          <div>
            <a href="">Privacy & Cookie Policy</a>
            <a href="">Astratto 2023</a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactUs;
