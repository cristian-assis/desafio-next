import ConfiraCard from "@/components/LandingPage/ConfiraCard";
import HeroSection from "@/components/LandingPage/HeroSection";
import BestProducts from "@/components/LandingPage/BestProducts";
import SecaoGaranta from "@/components/LandingPage/SecaoGaranta";
import Missao from "@/components/LandingPage/Missao";

export const dynamic = "force-dynamic";

export default function Home() {
  return (
    <>
      <ConfiraCard/>
      <HeroSection/>
      <BestProducts/>
      <SecaoGaranta/>
      <Missao/>
    </>
  );
}
