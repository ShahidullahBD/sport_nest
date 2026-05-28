import Image from "next/image";
import HeroSlider from "./components/HeroSlider";

export default function Home() {
  return (
    <div className="w-[90%] mx-auto my-5">
      <HeroSlider/>
    </div>
  );
}
