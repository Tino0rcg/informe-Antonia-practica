import Image from "next/image"
import { Navigation } from "@/components/Navigation"
import { PlaceHolderImages } from "@/lib/placeholder-images"
import { PageSheet } from "@/components/PageSheet"

export default function ResumenPage() {
  const charlaImg = PlaceHolderImages.find(img => img.id === 'charla')

  return (
    <div className="min-h-screen bg-background flex">
      <Navigation />
      <main className="flex-1 md:ml-64 flex flex-col items-center py-10 px-4 md:p-16">
        
        <PageSheet folioText="Documento Académico // Resumen" pageNumber={1}>
          <header className="mb-10 text-center relative border-b-2 border-primary pb-8">
            <span className="block font-code text-accent font-bold tracking-[0.3em] text-xs uppercase mb-4">Prólogo</span>
            <h1 className="font-headline text-4xl md:text-5xl font-bold text-primary uppercase tracking-widest leading-tight">
              Resumen
            </h1>
          </header>

          <p className="drop-cap mb-6">Mi proceso de postulación a la práctica profesional tomó más tiempo del que esperaba, sin embargo, quedé en IDOM, los cuales vinieron el año pasado dando una charla acerca del trabajo que hacían y motivando a los alumnos de mi generación a postular con ellos. Éramos varios en esa sala, unos 25 alumnos, y recuerdo a mi amiga Andrea Hernández a mi lado decirme “Este lugar te gustaría, como siempre dices que quieres trabajar con Metro…”. Yo siempre mencioné que me encantaba el funcionamiento, complejidad y el prestigio que tiene Metro de Santiago a nivel Latinoamérica y mundial, era eso por lo que quería trabajar para el metro.</p>

          <figure className="-mx-[25mm] w-[calc(100%+50mm)] my-10 relative overflow-hidden">
            <div className="relative aspect-[21/9] w-full border-y-[8px] border-[#10059F]">
              <Image 
                src="https://raw.githubusercontent.com/Tino0rcg/fotos-anto-info/main/Mikel-Gonzalez-CIBSE-UK-IDOM-charla-horizontal.jpg" 
                fill 
                priority 
                className="object-cover object-center grayscale hover:grayscale-0 transition-all duration-1000" 
                alt="Charla IDOM" 
                unoptimized
              />
            </div>
            <figcaption className="mt-4 font-code text-xs text-primary/60 uppercase tracking-widest flex items-center justify-center gap-4">
              <span className="w-8 h-px bg-primary/20"></span>
              <strong>FIG. 1.1</strong> — Charla IDOM
              <span className="w-8 h-px bg-primary/20"></span>
            </figcaption>
          </figure>

          <p className="mb-6">En ese momento pensé, sí, me encantaría hacer mi práctica con ellos, sin embargo, se veían planos complejos que me dieron un poco de miedo, y también pensé que éramos varios en esa sala que quizá iban a postular ahí, ¿Cuánta probabilidad tenía de quedar en ese lugar? Hice un par de consultas mientras varios se quedaron callados respecto a la presentación, y cuando salimos muchos dijeron que no les interesaba mucho. Guardé el contacto y meses después mandé el correo junto con mi currículum y portafolio, siendo mi primera opción, sin embargo, me dijeron que tenían que aceptar el contrato del proyecto que harían y de momento no buscaban practicantes en pleno diciembre. Ya no quedaba nada para la fecha límite, la cual era el 10 de enero.</p>
          <p className="mb-4">De una forma casi milagrosa recibí una llamada el martes 13 de enero ofreciéndome práctica en IDOM, pero les dije que no en un principio ya que el periodo de postulación era máximo el 10 y me sentí muy triste, estuve dándole vueltas toda la semana, y subí una historia a Instagram comentando un poco la situación a mis amigos, donde varios de la Universidad me dijeron que se había extendido el plazo, sin nadie hacer algún anuncio al respecto. Me sentí más insegura de haberlos rechazado, y así llegó el fin de semana en donde hablé con unos familiares que me motivaron a postular a pesar de todo.</p>
          <p className="">El lunes mandé correos temprano a IDOM y a la Universidad, primero IDOM me citó a una entrevista donde probarían mis habilidades de Revit al siguiente día, y Marco Beovic dijo que si se podía postular a la práctica en ese periodo, así que con muchos nervios e inseguridad hice las pruebas que consistían en responder una prueba escrita y luego crear un modelo en base a unos planos de CAD. Estuve muy tensa los días siguientes y finalmente el viernes me respondieron que estaba aceptada. Fueron un alivio y felicidad sumamente grandes para mí, y con mucho orgullo puedo decir que estoy en el lugar donde quise en un principio.</p>
        </PageSheet>

      </main>
    </div>
  )
}
