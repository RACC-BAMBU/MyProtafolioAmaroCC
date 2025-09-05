"use client"
import Image from "next/image";
import { TypeAnimation } from "react-type-animation";
import CoverParticles from "./cover-particles";
import Link from "next/link";

const Introduction = () => {
    return ( 
        <div className="relative z-20 w-full min-h-screen bg-whiteBg/60 flex items-center justify-center">
            <div className="grid items-center justify-center w-full h-full p-6 py-16 gap-8 md:py-0 md:grid-cols-2">
                
                {/* Imagen */}
                <div className="flex justify-center md:justify-end">
                    <Image 
                        src="/Star.webp" 
                        priority 
                        width={500} 
                        height={500} 
                        alt="Profile pic"
                        className="w-40 h-40 sm:w-64 sm:h-64 md:w-[400px] md:h-[400px] lg:w-[500px] lg:h-[500px] object-contain"
                    />
                </div>

                {/* Texto + Animación */}
                <div className="flex flex-col justify-center items-center md:items-start max-w-lg text-center md:text-left">
                    
                    <h1 className="mt-4 text-xl sm:text-2xl md:text-4xl font-bold leading-tight">
                        ¿Pueden tus ideas <br />
                        <TypeAnimation
                            sequence={[
                                "cambiar al mundo?",
                                1000,
                                "cambiar a las personas?",
                                1000,
                                "cambiar a las personas?",
                                1000,
                                "cambiar al mundo?",
                                1000
                            ]} 
                            wrapper="span"
                            speed={50}
                            repeat={Infinity}
                            className="font-bold text-[#DAA520]"
                        />
                    </h1>

                    <p className="mx-auto my-4 text-base sm:text-lg md:text-xl md:mx-0 md:mb-6">
                        Hola soy Amaro <br />
                        Desarrollador Frontend 
                    </p>

                    {/* Botones */}
                    <div className="flex flex-wrap items-center justify-center gap-4 md:justify-start md:gap-8">
                        <Link
                            href="/projects" 
                            className="px-4 py-2 border-2 cursor-pointer text-sm sm:text-base w-fit rounded-xl hover:shadow-xl hover:shadow-white/50 transition-all"
                        >
                            Ver Proyectos
                        </Link>
                        <Link
                            href="/contact" 
                            className="px-4 py-2 border-2 cursor-pointer text-sm sm:text-base w-fit rounded-xl hover:shadow-xl hover:shadow-white/50 transition-all"
                        >
                            Contacta Conmigo
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Introduction;
