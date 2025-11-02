import CollectionsSection from "./components/sections/collections";
import Footer from "./components/sections/footer";
import HeroSection from "./components/sections/hero";
import LivingRoomSection from "./components/sections/living-room";
import SubsSection from "./components/sections/subscribe";
import WoodenFeatureSection from "./components/sections/wooden";
import TopNav from "./components/top-nav";

export default function App() {
  return (
    <div className=" w-full min-h-screen bg-main-bg overflow-clip">
      <TopNav />
      <div className=" flex flex-col mx-3 rounded-2xl overflow-clip">
        <HeroSection />
        <CollectionsSection />
        <LivingRoomSection />
        <WoodenFeatureSection />
      </div>
      <SubsSection />
      <div className=" flex flex-col mx-3 rounded-2xl overflow-clip">
        <Footer />
      </div>
    </div>
  );
}
