
import Image from "next/image"
import { Navigation } from "@/components/Navigation"
import { AISummary } from "@/components/AISummary"
import { PlaceHolderImages } from "@/lib/placeholder-images"

export default function ResumenPage() {
  const content = `Mi proceso de postulación a la práctica profesional tomó más tiempo del que esperaba, sin embargo, quedé en IDOM, los cuales vinieron el año pasado dando una charla acerca del trabajo que hacían y motivando a los alumnos de mi generación a postular con ellos. Éramos varios en esa sala, unos 25 alumnos, y recuerdo a mi amiga Andrea Hernández a mi lado decirme “Este lugar te gustaría, como siempre dices que quieres trabajar con Metro…”. Yo siempre mencioné que me encantaba el funcionamiento, complejidad y el prestigio que tiene Metro de Santiago a nivel Latinoamérica y mundial, era eso por lo que quería trabajar para el metro. 

En ese momento pensé, sí, me encantaría hacer mi práctica con ellos, sin embargo, se veían planos complejos que me dieron un poco de miedo, y también pensé que éramos varios en esa sala que quizá iban a postular ahí, ¿Cuánta probabilidad tenía de quedar en ese lugar? Hice un par de consultas mientras varios se quedaron callados respecto a la presentación, y cuando salimos muchos dijeron que no les interesaba mucho. Guardé el contacto y meses después mandé el correo junto con mi currículum y portafolio, siendo mi primera opción, sin embargo, me dijeron que tenían que aceptar el contrato del proyecto que harían y de momento no buscaban practicantes en pleno diciembre. Ya no quedaba nada para la fecha límite, la cual era el 10 de enero.

De una forma casi milagrosa recibí una llamada el martes 13 de enero ofreciéndome práctica en IDOM, pero les dije que no en un principio ya que el periodo de postulación era máximo el 10 y me sentí muy triste, estuve dándole vueltas toda la semana, y subí una historia a Instagram comentando un poco la situación a mis amigos, donde varios de la Universidad me dijeron que se había extendido el plazo, sin nadie hacer algún anuncio al respecto. Me sentí más insegura de haberlos rechazado, y así llegó el fin de semana en donde hablé con unos familiares que me motivaron a postular a pesar de todo. 

El lunes mandé correos temprano a IDOM y a la Universidad, primero IDOM me citó a una entrevista donde probarían mis habilidades de Revit al siguiente día, y Marco Beovic dijo que si se podía postular a la práctica en ese periodo, así que con muchos nervios e inseguridad hice las pruebas que consistían en responder una prueba escrita y luego crear un modelo en base a unos planos de CAD. Estuve muy tensa los días siguientes y finalmente el viernes me respondieron que estaba aceptada. Fueron un alivio y felicidad sumamente grandes para mí, y con mucho orgullo puedo decir que estoy en el lugar donde quise en un principio.`;

  const charlaImg = PlaceHolderImages.find(img => img.id === 'charla-idom')

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="md:ml-64 p-6 md:p-16 max-w-6xl mx-auto">
        <header className="mb-12 border-b pb-8">
          <h1 className="font-headline text-5xl md:text-7xl font-bold text-primary mb-4">RESUMEN</h1>
          <p className="font-headline text-xl text-accent font-medium uppercase tracking-tight">El inicio de un camino profesional</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7 space-y-6">
            <AISummary content={content} />
            <div className="md:columns-2 gap-8 text-sm md:text-base leading-relaxed text-primary/90 font-body">
              <p className="mb-6 first-letter:text-5xl first-letter:font-headline first-letter:font-bold first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:text-primary">
                {content.split('\n\n')[0]}
              </p>
              {content.split('\n\n').slice(1).map((para, i) => (
                <p key={i} className="mb-6">{para}</p>
              ))}
            </div>
          </div>
          
          <div className="lg:col-span-5">
            <div className="sticky top-12 space-y-8">
              <figure className="group">
                <div className="relative aspect-[4/3] rounded-xl overflow-hidden shadow-xl mb-4">
                  <Image
                    src={charlaImg?.imageUrl || ""}
                    alt="Charla IDOM"
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    data-ai-hint="architecture lecture"
                  />
                </div>
                <figcaption className="text-xs text-muted-foreground font-body italic border-l-2 border-accent pl-3">
                  {charlaImg?.description}
                </figcaption>
              </figure>
              
              <div className="bg-primary text-primary-foreground p-8 rounded-2xl shadow-lg font-headline">
                <blockquote className="text-lg italic mb-4 leading-snug">
                  "Este lugar te gustaría, como siempre dices que quieres trabajar con Metro…"
                </blockquote>
                <cite className="text-sm font-bold text-accent not-italic">— Andrea Hernández</cite>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
