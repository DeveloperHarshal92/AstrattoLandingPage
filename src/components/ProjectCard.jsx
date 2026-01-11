
import arrow from "../assets/arrowOutward.svg";

const ProjectCard = ({data}) => {
   const projects = data.flat();
  return (
      <div className="columns-1 md:columns-2 gap-10 mx-10">

      {projects.map((item, index) => (
        <div key={index} className="mb-10 break-inside-avoid">

          <div className="bg-white rounded-3xl p-5 w-full shadow">
            <div className="relative">
              <div className="absolute top-4 left-4 bg-white px-3 py-1 rounded-full text-sm font-semibold shadow z-10">
                {item.field}
              </div>
              <div className="absolute top-4 right-4 bg-white h-12 w-12 rounded-full flex justify-center items-center shadow z-10 hover:scale-110 transition cursor-pointer">
                <img className="h-6" src={arrow} alt="" />
              </div>
              <img
                className="w-full aspect-4/3 object-cover rounded-3xl block"
                src={item.image}
                alt={item.title}
                onError={(e) => (e.target.src = "/fallback.jpg")}
              />
            </div>
            <div className="mt-4">
              <h1 className="text-xl font-semibold">{item.title}</h1>
              <p className="text-gray-500 text-sm mt-1">
                {item.description}
              </p>
            </div>

          </div>

        </div>
      ))}

    </div>
  );
};

export default ProjectCard;
