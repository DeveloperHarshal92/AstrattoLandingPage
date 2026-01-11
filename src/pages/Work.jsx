import { useContext } from "react"
import { ProjectDataContext } from "../context/ProjectContext";
import ProjectCard from "../components/ProjectCard";

const Work = () => {
  const projectData = useContext(ProjectDataContext);
  return (
    <div className='w-full '>
      <div className='h-full w-full my-1.5 mx-3 rounded-3xl border-black'>
        <div className='flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 p-5'>
          <div className='text-3xl sm:text-5xl font-medium w-full sm:w-150 sm:ml-7'>Recent Projects</div>
          <div className='w-full sm:w-120 sm:mr-10 text-base sm:text-lg opacity-50'>Step into the world of our most recent projects, a showcase of our unwavering commitment to progressive design</div>
        </div>
        {projectData.map(function(elem,idx){
          return <ProjectCard key={idx} data={elem} />
        })}
      </div>
    </div>
  )
}

export default Work