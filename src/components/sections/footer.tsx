import { PrimaryButton } from "../buttons/primary";

const Footer = () => {
  return (
    <footer className=" lg:my-10 bg-white relative overflow-clip p-5 rounded-2xl">
      <div className="uppercase text-[20vw] text-orange-500 -left-10 absolute text-center -top-36 font-bold">
        Company
      </div>
      <div className=" w-full flex flex-col lg:flex-row justify-between items-center  lg:mt-72">
        <div className=" lg:w-1/3 flex flex-col justify-center items-center lg:items-start gap-2">
          <h1 className=" text-4xl font-semibold">
            Stay Connected with the Latest Design Trends
          </h1>
          <p className="text-gray-600 mb-6 lg:w-2/3">
            Sign up to receive design tips, exclusive offers, and updates about
            our newest furniture collections — curated to inspire your space.
          </p>
          <PrimaryButton invert>Get Started</PrimaryButton>
        </div>
        <div className=" w-full mt-10 lg:mt-0 lg:w-1/2 flex flex-col lg:flex-row justify-around items-start gap-10 lg:gap-0">
          <div className=" flex flex-col justify-start items-start gap-2">
            <p className=" font-semibold pb-2 text-lg">Company</p>
            <p className=" text-black/60">About Us</p>
            <p className=" text-black/60">Our Team</p>
            <p className=" text-black/60">Careers</p>
            <p className=" text-black/60">Press & Media</p>
            <p className=" text-black/60">Blog</p>
          </div>
          <div className=" flex flex-col justify-start items-start gap-2">
            <p className=" font-semibold pb-2 text-lg">Explore</p>
            <p className=" text-black/60">Living Room</p>
            <p className=" text-black/60">Bedroom</p>
            <p className=" text-black/60">Office Furniture</p>
            <p className=" text-black/60">Lighting</p>
            <p className=" text-black/60">Accessories</p>
          </div>
          <div className=" flex flex-col justify-start items-start gap-2">
            <p className=" font-semibold pb-2 text-lg">Support</p>
            <p className=" text-black/60">Contact Us</p>
            <p className=" text-black/60">FAQs</p>
            <p className=" text-black/60">Warrenty</p>
            <p className=" text-black/60">Return Policy</p>
            <p className=" text-black/60">Terms & Privacy</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
