import React, { createContext } from "react";
export const ServiceDataContext = createContext();

const ServiceContext = ({ children }) => {
  const card = [
    {
      header: "Motion Graphics",
      description: "Dynamic visuals that bring stories to life.",
      image: "https://picsum.photos/seed/motion1/600/400",
    },
    {
      header: "2D Animation",
      description: "Smooth and expressive animated storytelling.",
      image: "https://picsum.photos/seed/animation2/600/400",
    },
    {
      header: "3D Animation",
      description: "Realistic and stylized 3D visuals.",
      image: "https://picsum.photos/seed/animation3/600/400",
    },
    {
      header: "Visual Identity",
      description: "Designing brands that feel unique.",
      image: "https://picsum.photos/seed/branding4/600/400",
    },
    {
      header: "UI/UX Design",
      description: "User-friendly and modern interfaces.",
      image: "https://picsum.photos/seed/uiux5/600/400",
    },
    {
      header: "Illustration",
      description: "Creative visuals for digital and print.",
      image: "https://picsum.photos/seed/illustration6/600/400",
    },
    {
      header: "Product Design",
      description: "From idea to real-world product.",
      image: "https://picsum.photos/seed/product7/600/400",
    },
    {
      header: "Video Editing",
      description: "Clean and engaging video content.",
      image: "https://picsum.photos/seed/video8/600/400",
    },
    {
      header: "Marketing Design",
      description: "Designs that sell and connect.",
      image: "https://picsum.photos/seed/marketing9/600/400",
    },
    {
      header: "Creative Strategy",
      description: "Ideas that shape strong brands.",
      image: "https://picsum.photos/seed/strategy10/600/400",
    },
  ];

  return (
    <div>
      <ServiceDataContext.Provider value={card}>
        {children}
      </ServiceDataContext.Provider>
    </div>
  );
};

export default ServiceContext;
