import AvatarSerrvices from "@/components/avatar-services";
import CircleImage from "@/components/circle-image";
import CoverParticles from "@/components/cover-particles";
import TransitionPage from "@/components/trasition-page";
import { CircleIcon } from "lucide-react";
import Avatar from "@/components/avatar";
import SliderServices from "@/components/slider-services";
import Link from "next/link";


const ServicesPage = () => {
    return ( 
        <>
            <CoverParticles />
            <TransitionPage />
            <CircleImage />
            <AvatarSerrvices />
            <div className="flex flex-col items-center justify-start h-screen gap-6 max-w-5xl mx-auto px-4 md:px-20 pt-20">
                
                <CircleImage />
                <AvatarSerrvices />
                <div className="max-w-[450px] mt-10">
                    <h1 className="text-2xl leading-tight md:text-4xl mb-5">
                        Mis {" "}
                        <span className="text-[#DAA520]">
                            Servicios
                        </span>

                    </h1>
                     <p>
                        Como estudiante de la carrera de Programación y Análisis de Sistemas, ofrezco servicios orientados al desarrollo de soluciones tecnológicas eficientes y creativas. 
                        Entre mis competencias destacan la creación de aplicaciones web y de escritorio, análisis y diseño de bases de datos, desarrollo de interfaces intuitivas, implementación de buenas prácticas de programación y trabajo colaborativo mediante metodologías ágiles. 
                        Mi objetivo es aplicar mis conocimientos para generar proyectos innovadores que resuelvan problemas reales y aporten valor en el ámbito tecnológico.
                     </p>
                    <Link href="/contacto">
                        <button className="px-3 py-2 mt-4 rounded-lg bg-yellow-600 hover:bg-yellow-700 text-white">
                            Contacta Conmigo
                        </button>


                    </Link>

                </div>
            </div>
            <div className="mt-10 flex justify-center">
                <SliderServices />
            </div>




        
        </>
     );
}
 
export default ServicesPage;