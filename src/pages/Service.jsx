import React, { useContext } from "react";
import { ServiceDataContext } from "../context/ServiceContext";
import Card from "../components/Card";
import About from "./About";
import Work from "../pages/Work";
import ContactUs from "./ContactUs";

const Service = () => {
  const data = useContext(ServiceDataContext);
  return (
    <div className="w-full flex flex-col gap-10">
      <div className="h-fit w-full border-2 bg-[#FEFEFE] border-[#8800FB] rounded-3xl my-10 mx-2 sm:mx-5">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:h-20 p-2 mt-5">
          <div className="w-full sm:w-70 sm:ml-10">
            <h1 className="text-4xl font-bold">Our Services</h1>
          </div>
          <div className="w-full sm:w-100 sm:mr-7 opacity-50 text-lg">
            <p>
              Discover a wide range of opportunities through a comprehensive range of qualified services
            </p>
          </div>
        </div>
        <div className="min-h-75 mx-2 p-5 flex flex-col sm:flex-row sm:overflow-x-scroll no-scrollbar gap-6">
            {data.map(function(elem,idx){
              return <Card key={idx} data={elem}/>
            })}
        </div>
        <About/>
      </div>
      <div className="m-5">
        <Work/>
      </div>
      <div className="m-5">
        <ContactUs/>
      </div>
    </div>
  );
};

export default Service;
