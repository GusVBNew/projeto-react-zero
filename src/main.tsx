import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Filter from "./components/Filter";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <div className="bg-[#F4FBFF] flex flex-col h-screen">
      <Header />
      <div className="flex-1 max-w-[1200px] m-auto w-full">
        <Filter
          title="Busque o conteúdo que deseja assitir hoje"
          placeholder="Busque seu curso"
        />
        <Filter title="Title dinâmico" placeholder="Placeholder dinâmico" />
      </div>
      <Footer />
    </div>
  </StrictMode>,
);
