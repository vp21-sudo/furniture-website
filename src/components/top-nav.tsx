import { Handbag, Search, User } from "lucide-react";

export default function TopNav() {
  return (
    <div className=" w-screen h-14 flex justify-between items-center px-6">
      <h1 className=" text-xl font-bold uppercase">company name</h1>
      <div className="hidden lg:flex justify-center items-center gap-6 text-lg">
        <a href="/home" className=" text-slate-950 font-semibold">
          Home
        </a>
        <a href="/home" className={` text-slate-950/60`}>
          Products
        </a>
        <a href="/home" className={` text-slate-950/60`}>
          Collections
        </a>
        <a href="/home" className={` text-slate-950/60`}>
          About Us
        </a>
        <a href="/home" className={` text-slate-950/60`}>
          Gallery
        </a>
        <a href="/home" className={` text-slate-950/60`}>
          Contact
        </a>
      </div>
      <div className=" flex justify-center items-center gap-6">
        <button className=" hidden md:block">
          <Search size={20} />
        </button>
        <button className=" hidden md:block">
          <Handbag size={20} />
        </button>
        <button className=" border-2 rounded-full pt-0.5">
          <User size={16} />
        </button>
      </div>
    </div>
  );
}
