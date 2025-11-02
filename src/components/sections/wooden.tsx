import { Armchair, Brush, Leaf, TreePine } from "lucide-react";

const WoodenFeatureSection = () => {
  return (
    <div className=" w-full py-10 ">
      <div className=" w-full flex flex-col lg:flex-row justify-between items-center gap-4 lg:gap-20">
        <p className=" lg:w-2/5 text-xl lg:text-6xl font-medium capitalize">
          Why choose our wooden furniture
        </p>
        <div className=" lg:w-1/5 h-full flex flex-col justify-center items-start gap-10 ">
          <p className=" text-slate-950/70 text-lg">
            Experience the perfect balance of craftsmanship, durability, and
            natural beauty — furniture that brings lasting comfort into your
            home.
          </p>
        </div>
      </div>
      <div className=" grid grid-cols-1 lg:grid-cols-[33%_repeat(2,1fr)] lg:grid-rows-2 h-full mt-12 gap-4">
        <div className=" lg:row-span-2 w-full h-full bg-[url('/living.jpg')] bg-cover bg-center bg-no-repeat flex flex-col justify-start items-center text-white py-20 rounded-2xl" />
        <div className=" w-full h-full bg-white rounded-2xl flex flex-col p-4 gap-4">
          <div className=" h-full w-full flex justify-start items-start">
            <TreePine size={48} strokeWidth={2.5} className=" text-black" />
          </div>
          <div className=" h-full ">
            <h1 className=" text-2xl font-medium">Premium Solid Wood</h1>
            <p className=" text-black/60">
              We use only carefully selected hardwoods like teak, oak, and
              mahogany — known for their strength, texture, and timeless appeal.
            </p>
          </div>
        </div>
        <div className=" w-full h-full bg-white rounded-2xl flex flex-col p-4 gap-4">
          <div className=" h-full w-full flex justify-start items-start">
            <Brush size={48} strokeWidth={2.5} className=" text-black" />
          </div>
          <div className=" h-full ">
            <h1 className=" text-2xl font-medium">Artisanal Craftsmanship</h1>
            <p className=" text-black/60">
              Every piece is handcrafted by experienced artisans who pour skill
              and dedication into every curve and detail.
            </p>
          </div>
        </div>
        <div className=" w-full h-full bg-white rounded-2xl flex flex-col p-4 gap-4">
          <div className=" h-full w-full flex justify-start items-start">
            <Armchair size={48} strokeWidth={2.5} className=" text-black" />
          </div>
          <div className=" h-full ">
            <h1 className=" text-2xl font-medium">Built for Everyday Life</h1>
            <p className=" text-black/60">
              Strong, stable, and durable — our furniture is designed to stand
              the test of time while maintaining modern elegance.
            </p>
          </div>
        </div>
        <div className=" w-full h-full bg-white rounded-2xl flex flex-col p-4 gap-4">
          <div className=" h-full w-full flex justify-start items-start">
            <Leaf size={48} strokeWidth={2.5} className=" text-black" />
          </div>
          <div className=" h-full ">
            <h1 className=" text-2xl font-medium">Premium Solid Wood</h1>
            <p className=" text-black/60">
              Sourced responsibly and made with eco-friendly finishes to ensure
              both beauty and environmental harmony.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WoodenFeatureSection;
