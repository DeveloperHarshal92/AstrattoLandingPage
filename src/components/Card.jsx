import arrow from "../assets/arrowOutward.svg";

const Card = ({ data }) => {
  return (
    <div className="h-105 w-full sm:w-100 rounded-3xl sm:ml-10 p-3 border-[#8800FB] border-2 flex flex-col justify-between">
      <div className="flex justify-between items-start m-2 border-b-2 border-b-[#8800FB] gap-4 sm:gap-15 pb-3 min-h-22.5">
        <div className="text-xl sm:text-3xl leading-tight min-h-15">
          {data.header}
        </div>
        <div className="bg-[#8800FB] rounded-full h-12 w-12 flex justify-center items-center cursor-pointer hover:scale-110 transition self-start">
          <img className="h-6 sm:h-10" src={arrow} alt="" />
        </div>
      </div>
      <div className="m-2 font-medium text-sm sm:text-base opacity-70 mb-1 min-h-17.5">
        <p>
          {data.description}
        </p>
      </div>
      <div className="h-55 w-full overflow-hidden rounded-3xl p-1">
        <img
          className="w-full h-full object-cover object-center rounded-3xl block"
          src={data.image}
          alt=""
        />
      </div>
    </div>
  );
};

export default Card;
