import { PrimaryButton } from "../buttons/primary";

const SubsSection = () => {
  return (
    <div className=" my-10 w-full h-[90vh] bg-[linear-gradient(to_bottom,rgba(0,0,0,0.5),rgba(0,0,0,0.2)),url('/couch.jpg')] bg-cover bg-center bg-no-repeat flex flex-col justify-start items-center text-white py-20">
      <div className=" w-full lg:w-2/3 flex flex-col justify-center items-center gap-4">
        <h1 className=" capitalize text-2xl lg:text-8xl font-medium text-center">
          Design your space define your comfort
        </h1>
        <p className=" lg:px-16 text-xl text-center text-white/80">
          Discover timeless furniture crafted with precision and passion. Every
          detail of Liviaro design enriches your home with elegance that lasts.
        </p>
        <div className=" lg:bg-white px-2 py-2 rounded-full flex flex-col lg:flex-row justify-center items-center gap-4 ">
          <input
            type="text"
            placeholder="Enter your email"
            className=" border-none outline-none placeholder-gray-400 px-4 text-lg text-black bg-white rounded py-2 "
          />
          <PrimaryButton invert>Subscribe</PrimaryButton>
        </div>
      </div>
    </div>
  );
};

export default SubsSection;
