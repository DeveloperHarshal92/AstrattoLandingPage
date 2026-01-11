import React from "react";
import Navbar from "../components/Navbar";
import Container from "../components/Container";
import Service from "./Service";

const Home = () => {
  return (
    <div>
      <div className="h-screen w-full sm:overflow-y-auto no-scrollbar">
        <Navbar />
        <Container />
        <Service />
      </div>
    </div>
  );
};

export default Home;
