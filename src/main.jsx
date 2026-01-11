import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter } from "react-router-dom";
import ServiceContext from "./context/ServiceContext.jsx";
import ProjectContext from "./context/ProjectContext.jsx";

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <ServiceContext>
      <ProjectContext>
        <App />
      </ProjectContext>
    </ServiceContext>
  </BrowserRouter>
);
