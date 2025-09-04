"use client"
import Image from "next/image";
import MotionTransition from "./transition-component";


const AvatarPortafolio = () => {
    return ( 
        <MotionTransition position="bottom" className="bottom-0 left-0 hidden md:inline-block md:absolute">
            <Image src="/detective777.webp" width={500} height={500} className="w-full h-full" alt="detective portafolio"/>
        </MotionTransition>
     );
}
 
export default AvatarPortafolio;