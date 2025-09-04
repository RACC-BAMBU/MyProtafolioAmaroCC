import MotionTransition from "./transition-component";
import Image from "next/image";
const AvatarSerrvices = () => {
    return ( 
        <MotionTransition position="right"
        className="bottom-0 left-0 hidden md:inline-block md:absolute"
        >
            <Image src="/detective-342.png" width={300} height={300} className="w-[350px] h-full" alt="Señor"/>
        </MotionTransition>
     );
}
 
export default AvatarSerrvices;