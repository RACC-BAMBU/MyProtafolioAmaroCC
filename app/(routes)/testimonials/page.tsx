import CircleImage from "@/components/circle-image";
import CoverParticles from "@/components/cover-particles";
import TransitionPage from "@/components/trasition-page";

const TestimonialPage = () => {
  return ( 
    <>
      <TransitionPage />

      
      <div className="relative flex flex-col items-center justify-center min-h-screen px-4 sm:px-6 lg:px-12">
        <CircleImage />
        <CoverParticles />

        
        <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-center mt-6 mb-10 sm:mb-12">
          Comentarios De{" "}
          <span className="font-bold text-[#DAA520]">
            Personas
          </span>
        </h1>

        
        <div className="grid gap-6 sm:gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 max-w-6xl w-full">
          
          {/* Testimonio 1 */}
          <div className="p-4 sm:p-6 bg-white/10 rounded-2xl shadow-lg text-center hover:scale-105 transition-transform duration-300">
            <p className="italic text-gray-200 text-sm sm:text-base">
              “Gracias a tus consejos logré organizarme mejor en mis estudios de programación. 
              Me diste la motivación que necesitaba.”
            </p>
            <h3 className="mt-3 sm:mt-4 font-semibold text-[#DAA520]">María González</h3>
          </div>

          {/* Testimonio 2 */}
          <div className="p-4 sm:p-6 bg-white/10 rounded-2xl shadow-lg text-center hover:scale-105 transition-transform duration-300">
            <p className="italic text-gray-200 text-sm sm:text-base">
              “Tus recomendaciones sobre bases de datos me ayudaron muchísimo a entender 
              mejor mis proyectos en la universidad.”
            </p>
            <h3 className="mt-3 sm:mt-4 font-semibold text-[#DAA520]">Carlos Ramírez</h3>
          </div>

          {/* Testimonio 3 */}
          <div className="p-4 sm:p-6 bg-white/10 rounded-2xl shadow-lg text-center hover:scale-105 transition-transform duration-300">
            <p className="italic text-gray-200 text-sm sm:text-base">
              “Siempre tienes la paciencia de explicar y compartir lo que aprendes en la carrera 
              de Programación. Gracias!”
            </p>
            <h3 className="mt-3 sm:mt-4 font-semibold text-[#DAA520]">Fernanda López</h3>
          </div>
        
        </div> 
      </div> 
    </>
  );
}
 
export default TestimonialPage