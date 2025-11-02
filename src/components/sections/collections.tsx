import { ArrowUpRight } from "lucide-react";
import { PrimaryButton } from "../buttons/primary";

const CollectionsSection = () => {
  return (
    <div className=" w-full py-10 ">
      <div className=" w-full flex flex-col lg:flex-row justify-between items-center gap-4 lg:gap-20">
        <p className=" lg:w-2/5 text-xl lg:text-6xl font-medium capitalize">
          Discover timeless pieces for every corner of your home.
        </p>
        <div className=" w-full lg:w-1/4 h-full flex flex-col justify-center items-center lg:items-start gap-4 lg:gap-10 ">
          <p className=" text-slate-950/60 text-sm lg:text-lg">
            Explore our curated collections, each crafted to bring warmth,
            comfort, and elegance into your living space
          </p>
          <PrimaryButton invert>View All Collections</PrimaryButton>
        </div>
      </div>
      <div className=" flex flex-col lg:flex-row justify-center items-center gap-10 mt-10 px-4 pb-10">
        <div className=" flex-1 flex flex-col h-full justify-center items-center w-full group transition-all ease-in-out duration-200 origin-top hover:scale-[1.15] ">
          <img
            src="/chair.jpg"
            alt="Chair"
            width={200}
            height={200}
            className=" w-full brightness-110  h-full object-cover aspect-square rounded-2xl shadow-sm"
          />
          <div className=" px-4 py-2 flex justify-between items-center w-full">
            <p className=" w-full text-xl">Armchair</p>
            <button className=" opacity-0 group-hover:opacity-100 transition-all ease-in-out duration-300">
              <ArrowUpRight />
            </button>
          </div>
        </div>
        <div className=" flex-1 flex flex-col h-full justify-center items-center w-full group origin-top hover:scale-[1.15]  transition-all ease-in-out duration-200 ">
          <img
            src="/coffe-table.jpg"
            alt="Tabel"
            width={200}
            height={200}
            className=" w-full h-full object-cover aspect-square rounded-2xl shadow-sm"
          />
          <div className=" px-4 py-2 flex justify-between items-center w-full">
            <p className=" w-full text-xl">Table</p>
            <button className=" opacity-0 group-hover:opacity-100 transition-all ease-in-out duration-300">
              <ArrowUpRight />
            </button>
          </div>
        </div>
        <div className=" flex-1 flex flex-col h-full justify-center items-center w-full group origin-top hover:scale-[1.15]  transition-all ease-in-out duration-200 ">
          <img
            src="/light-stand.jpg"
            alt="Light Stand"
            width={200}
            height={200}
            className=" w-full brightness-110 h-full object-cover aspect-square rounded-2xl shadow-sm"
          />
          <div className=" px-4 py-2 flex justify-between items-center w-full">
            <p className=" w-full text-xl">Lighting</p>
            <button className=" opacity-0 group-hover:opacity-100 transition-all ease-in-out duration-300">
              <ArrowUpRight />
            </button>
          </div>
        </div>
        <div className=" flex-1 flex flex-col h-full justify-center items-center w-full group origin-top hover:scale-[1.15]  transition-all ease-in-out duration-200 ">
          <img
            src="/bag.jpg"
            alt="bag"
            width={200}
            height={200}
            className=" w-full h-full brightness-110  object-cover aspect-square rounded-2xl shadow-sm"
          />
          <div className=" px-4 py-2 flex justify-between items-center w-full">
            <p className=" w-full text-xl">Accessories</p>
            <button className=" opacity-0 group-hover:opacity-100 transition-all ease-in-out duration-300">
              <ArrowUpRight />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CollectionsSection;
