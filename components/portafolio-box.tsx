import Image from "next/image"
import Link from "next/link";
interface PorfolioBoxProps{
    data:{
        id: number,
        title: string,
        image: string,
        urlGithub: string,
        urlDemo: string,
    }
}

const PorfolioBox = (props: PorfolioBoxProps) => {
    const{ data } = props
    const{id, title, image, urlGithub, urlDemo} = data
    return ( 
        <div className="p-4 border border-teal-50 rounded-xl">
            <h3 className="mb-4 text-xl"> 
                {title}
            </h3>
            <Image src={image} alt="imagen product" width={200} height={200}
                className="w-full md:w-[180px] rounded-2xl h-auto" />
            <Link
                href={urlGithub || "https://github.com/RACC-BAMBU"} 
                target="_blank" 
                rel="noopener noreferrer"
                className="px-3 py-1.5 mt-2 text-sm text-[#DAA520] bg-gray-800 rounded-md hover:bg-gray-700 transition-colors duration-300"
            >
                GitHub
            </Link>

        </div>
    );
}
 
export default PorfolioBox;