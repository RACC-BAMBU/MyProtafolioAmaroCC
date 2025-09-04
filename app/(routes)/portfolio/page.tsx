import AvatarPortafolio from "@/components/avatar-portafolio";
import CircleImage from "@/components/circle-image";
import ContainerPage from "@/components/container";
import TransitionPage from "@/components/trasition-page";
import CoverParticles from "@/components/cover-particles";
import PorfolioBox from "@/components/portafolio-box";
import { dataPortfolio } from "@/data";
const PortfolioPage = () => {
    return ( 
        <div>
            <ContainerPage>
                <TransitionPage />
                <CoverParticles/>
                <AvatarPortafolio />
                <CircleImage />

                <div className="flex flex-col justify-center h-full">
                    <h1 className="text-2xl leading-tight text-center md:text-4xl md:mb-5">
                     Mis Ultimos 
                        <span className="font-bold text-[#DAA520]">
                           Trabajos Realizados 
                        </span>
                    </h1>
                    <div className="relative z-10 grid max-w-5xl gap-6 mx-auto mt-4 md:grid-cols-4">
                        {dataPortfolio.map((data) => (
                            <PorfolioBox key={data.id} data={data}/>
                        ))}
                      
                        
                    </div>
                </div>
            </ContainerPage>
        </div>
     );
}
 
export default PortfolioPage;