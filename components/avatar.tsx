import MotionTransition from "./transition-component";
import Image from "next/image";

const Avatar = () => {
    return ( 
        <MotionTransition position="bottom" className="bottom-0 right-0 hidden md:inline-block md:absolute">
            <Image src="/sherlockh.png" width={800} height={800}
            className="w-full h-full" alt="Sherlockh"
            />
        </MotionTransition>
     );
}
 
export default Avatar;