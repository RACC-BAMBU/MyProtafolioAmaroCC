import MotionTransition from "./transition-component";
import Link from "next/link";

const Header = () => {
    return ( 
        <MotionTransition 
            position="bottom" 
            className="absolute z-40 w-full top-5 md:top-10"
        >
            <header>
                <div className="container mx-auto flex justify-center items-center">
                    <Link href="/">
                        <h1 className="my-3 text-4xl font-bold text-center">
                            Portafolio{" "}
                            <span className="text-[#DAA520]">
                                Amaro
                            </span>
                        </h1>
                    </Link>
                </div>
            </header>
        </MotionTransition>
    );
}

 
export default Header;