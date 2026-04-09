import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Filter from "./components/Filter";
import Card from "./components/Card";
import Info from "./components/Info";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <div className="bg-[#F4FBFF] flex flex-col h-screen">
      <Header />
      <main className="flex-1 max-w-[1200px] m-auto w-full">
        <Filter
          title="Busque o conteúdo que deseja assitir hoje"
          placeholder="Busque seu curso"
        />
        {/* <Filter title="Title dinâmico" placeholder="Placeholder dinâmico" /> */}
        <div className="bg-white rounded-md py-2 mt-4 py-4">
          <p className="text-[#00A2F7] font-bold text-center">
            Os cursos mais baixados
          </p>
          <div className="grid grid-cols-5 gap-2 mt-3">
            <Card
              img="./public/React.png"
              title="Fundamentos do React.js"
              duration="10h"
              button="Inscreva-se"
            />
            <Card
              img="./public/Node.png"
              title="Fundamentos do Node.js"
              duration="15h"
              button="Inscreva-se"
            />
            <Card
              img="./public/Next.png"
              title="Fundamentos do Next.js"
              duration="20h"
              button="Inscreva-se"
            />
            <Card
              img="./public/Tailwindcss.png"
              title="Fundamentos do Tailwindcss"
              duration="12h"
              button="Inscreva-se"
            />
            <Card
              img="./public/Vue.png"
              title="Fundamentos do Vue.js - Tile dinâmico"
              duration="25h - Duração dinâmica"
              button="Inscreva-se - Texto do botão dinâmico"
            />
          </div>
        </div>
        <Info />
      </main>
      <Footer />
    </div>
  </StrictMode>,
);
