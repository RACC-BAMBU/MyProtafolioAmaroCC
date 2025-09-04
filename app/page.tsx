import CoverParticles from "@/components/cover-particles";
import Image from "next/image";
import TransitionPage from "@/components/trasition-page";
import Introduction from "@/components/introduction";

export default function Home() {
  return (
    <main>
      <TransitionPage />
      
      <div className="flex flex-col min-h-[100vh] h-full bg-no-repeat bg-gradient-cover">
        <CoverParticles/>
        <Introduction/>
      </div>
    </main>
    
  );

}
