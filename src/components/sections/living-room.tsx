import { PrimaryButton } from "../buttons/primary";

const LivingRoomSection = () => {
  return (
    <div className=" my-20 h-[90vh] w-full bg-[linear-gradient(to_bottom,rgba(0,0,0,0.4),rgba(0,0,0,0.4)),url('/living-room.jpg')] rounded-2xl object-cover bg-center bg-no-repeat aspect-video flex flex-col p-5">
      <div className=" w-full h-full flex justify-start items-start">
        <p className=" text-2xl lg:text-6xl font-medium lg:w-1/2 text-white">
          Bring warmth and character into your living space.
        </p>
      </div>
      <div className=" w-full h-full flex justify-end items-end">
        <div className=" lg:w-1/5 flex flex-col gap-5">
          <p className=" text-lg text-white/90">
            Discover handcrafted furniture that blends natural textures with
            timeless design — made to complement your home’s unique story.
          </p>
          <PrimaryButton>View All Collections</PrimaryButton>
        </div>
      </div>
    </div>
  );
};

export default LivingRoomSection;
