import { IoSearchCircleOutline } from "react-icons/io5";

type FilterProps = {
  title: string;
  placeholder?: string;
};

const Filter = ({ title, placeholder }: FilterProps) => {
  return (
    <div className="flex flex-col items-center">
      <p className="font-bold text-[#00A2F7] font-lg ">{title}</p>
      <p className="text-xs text-[#00A2F7]">Conteúdo exclusivo todos os dias</p>

      <div className="flex gap-2 items-center mt-2">
        <input
          type="text"
          placeholder={placeholder}
          className="bg-white border-[#F2F2F2] rounded-lg w-[615px] h-[30] text-sm px-2"
        />
        <div className="h-[30px] flex justify-center items-center rounded-md bg-[#E1F4FF] cursor-pointer">
          <IoSearchCircleOutline size={30} className="text-[#00A2F7]" />
        </div>
      </div>
    </div>
  );
};

export default Filter;
