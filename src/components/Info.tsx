// Usando useState para controlar o estado do componente
import { useState } from "react";
// Criando função Info que retorna um componente React
import { LockKeyhole, TvMinimalPlay } from "lucide-react";

// Criando variavéis reativas
const Info = () => {
  const [show, setShow] = useState(false);

  return (
    <div className="mt-6 flex w-full justify-between items-center">
      <div className="flex flex-col gap-2 text-[#00A2F7]">
        <p className="text-[#00A2F7] font-bold">Pratique com projetos reais</p>
        <p className="text-[#09A3FB] text-xs text-wrap">
          Em vez de apenas ensinar teoria, focamos em código real para inspirar
          seu próximo projeto. Aprender não precisa ser chato.
        </p>
        {/* Aplicando onclick para somar 0 + 2 a cada interação de click */}
        <div className="items-center flex gap-4 ">
          {/* // Criando função para mostrar o link */}
          <button
            className="w-[180px] h-8 bg-[#00A2F7] text-white rounded-md cursor-pointer flex justify-center items-center gap-1 hover:opacity-70"
            onClick={() => setShow(!show)}
          >
            {/* 'invocando' função com condicional ternário */}
            <LockKeyhole size={14} />
            {show ? "Bloquear aula" : "Desbloquear aula"}
          </button>

          {show && (
            <p className="flex items-center gap-2 cursor-pointer">
              <TvMinimalPlay size={14} />
              Clique aqui para assistir sua aula
            </p>
          )}
        </div>
      </div>
      <div className="text-[#00A2F7] w-2xs h-32 flex flex-col gap-1 p-2 bg-white">
        <p className="font-bold text-md">Curso Rápido</p>
        <p className="text-sm">Cursos práticos de curta duração</p>
        <button className="font-bold cursor-pointer w-36 border rounded-md py-1">
          Assistir
        </button>
      </div>
    </div>
  );
};

export default Info;
