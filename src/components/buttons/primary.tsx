import { ArrowUpRight } from "lucide-react";

type props = {
  children: string;
  invert?: boolean;
  shadow?: boolean;
};
const PrimaryButton = ({ children, invert = false, shadow = false }: props) => {
  return (
    <button
      className={` ${shadow && "shadow-md"} shadow-none shadow-slate-950/30  px-3 py-2 ${invert ? "bg-orange-500 text-white" : "bg-white"} flex justify-center items-center text-slate-950 rounded-full gap-3 w-fit`}
    >
      <span className=" text-lg font-medium">{children}</span>
      <div
        className={`flex justify-center items-center w-8 h-8 ${invert ? " bg-white text-slate-950" : "bg-orange-500 text-white"}  rounded-full `}
      >
        <ArrowUpRight />
      </div>
    </button>
  );
};

export { PrimaryButton };
