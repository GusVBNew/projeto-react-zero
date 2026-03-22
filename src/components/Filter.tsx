import { IoSearchCircle } from "react-icons/io5";

const Filter = () => {
  return (
    <div className="flex flex-col items-center">
      <p className=" text-[#00A2F7] font-bold text-lg">
        Busque o conteúdo que deseja assitir hoje
      </p>
      <p className="text-[#00A2F7] text-xs">Conteúdo exclusivo todos os dias</p>
      <div className="flex gap-2 items-center mt-2">
        <input
          type="text"
          placeholder="Curso de React"
          className="bg-white border border-[#F2F2F2] rounded-md w-[615px] h-[35px] text-sm px-2"
        ></input>
        <div className="h-[35px] w-[35px] flex justify-center bg-[#e1f4ff] rounded-md">
          <IoSearchCircle size={35} className="text-[#00A2F7]" />
        </div>
      </div>
    </div>
  );
};

export default Filter;
