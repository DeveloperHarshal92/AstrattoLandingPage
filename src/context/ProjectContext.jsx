import React, { createContext } from "react";
export const ProjectDataContext = createContext();

const ProjectContext = ({ children }) => {
  const projectData = [
    [
      {
        title: "The Lighthouse",
        description:
          "Adding a new dimension to projects through thoughtfully designed 2D animations.",
        field: "2D Animation",
        image: "https://picsum.photos/seed/project1/800/600",
      },
      {
        title: "Snowscape Haven",
        description:
          "Crafting a visual identity that mirrors the serenity and allure of a winter sanctuary.",
        field: "Visual Identity",
        image: "https://picsum.photos/seed/project2/800/600",
      },
    ],
    [
      {
        title: "Navigating Possibilities",
        description:
          "Motion graphics breathe life into the project, blending direction and creativity.",
        field: "Motion Graphics",
        image: "https://picsum.photos/seed/project3/800/600",
      },
      {
        title: "Nocturnal Symphony",
        description:
          "An animated ode to the evening, a dance of shadows and dreams.",
        field: "3D Animation",
        image: "https://picsum.photos/seed/project4/800/600",
      },
    ],
    [
      {
        title: "Aurora Studio",
        description:
          "A vibrant creative space built with imagination and color harmony.",
        field: "Brand Design",
        image: "https://picsum.photos/seed/project5/800/600",
      },
    ],
  ];

  return (
    <div>
      <ProjectDataContext.Provider value={projectData}>
        {children}
      </ProjectDataContext.Provider>
    </div>
  );
};

export default ProjectContext;
