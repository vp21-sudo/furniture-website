import { PrimaryButton } from "../buttons/primary";

const HeroSection = () => {
  return (
    <div className=" w-full h-screen bg-[linear-gradient(to_bottom,rgba(0,0,0,0.2),rgba(0,0,0,0.7)),url('/furniture.jpg')] bg-cover bg-center bg-no-repeat flex flex-col justify-start items-center text-white py-20 rounded-2xl">
      <div className=" px-1 w-full lg:w-1/2 flex flex-col justify-center items-center gap-10 lg:gap-4">
        <h1 className=" capitalize text-3xl lg:text-8xl font-medium text-center">
          Redefine your living space
        </h1>
        <p className=" text-base lg:text-xl text-center text-white/80">
          Discover timeless furniture crafted with precision and passion. Every
          detail of Liviaro design enriches your home with elegance that lasts.
        </p>
        <PrimaryButton>Discover More</PrimaryButton>
      </div>
    </div>
  );
};

export default HeroSection;
