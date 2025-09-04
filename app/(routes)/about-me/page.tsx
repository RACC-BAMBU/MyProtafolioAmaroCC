import Avatar from "@/components/avatar";
import ContainerPage from "@/components/container";
import CounterServices from "@/components/counter-services";
import TransitionPage from "@/components/trasition-page";
import CoverParticles from "@/components/cover-particles";
import TimeLine from "@/components/time-line";

const PageAboutMe = () => {
    return ( 
        <>
            <TransitionPage />
            <CoverParticles/>
            <ContainerPage>
                <Avatar />
                <h1 className="text-2xl leading-tight text-center 
                md:text-left md:text-5xl md:mt-10"> Toda Mi {' '}
                    <span className="font-bold text-[#DAA520]">Trayectoria Profesional</span>
                </h1>
                <CounterServices />
                <TimeLine />
            </ContainerPage>
        </>
     );
}
 
export default PageAboutMe;