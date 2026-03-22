import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Filter from "./components/Filter";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <div className="flex flex-col h-screen bg-[#F4FBFF]">
      <Header />
      <div className="flex-1 max-w-300 m-auto w-full">
        <Filter />
      </div>
    </div>
  </StrictMode>,
);
