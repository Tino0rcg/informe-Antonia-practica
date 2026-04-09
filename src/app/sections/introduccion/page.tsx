
import Image from "next/image"
import { Navigation } from "@/components/Navigation"
import { AISummary } from "@/components/AISummary"
import { PlaceHolderImages } from "@/lib/placeholder-images"

export default function IntroduccionPage() {
  const content = `El presente informe tiene como objetivo exponer y reflexionar sobre el proceso de práctica profesional desarrollado en la empresa Idom, específicamente en el área de infraestructura ferroviaria (Rail), participando en proyectos vinculados al sistema Metro de Santiago. Esta experiencia se enmarca dentro de los requerimientos académicos de la asignatura de práctica profesional, cuyo propósito es vincular al estudiante con el entorno laboral real, permitiendo la aplicación de conocimientos adquiridos durante la formación universitaria, así como el desarrollo de nuevas competencias técnicas y profesionales.

Durante el desarrollo de la práctica, se han abordado diversas actividades relacionadas con la revisión, modificación y elaboración de documentación técnica, principalmente en torno al proyecto de implementación de Puertas de Andén (PDA) en distintas estaciones de Metro. Este trabajo ha implicado el uso de herramientas digitales como Revit y AutoCAD, así como la comprensión de estándares técnicos, coordinación interdisciplinaria y procesos de entrega a cliente.

El informe contempla, en primer lugar, una descripción general de la empresa, abordando su estructura organizacional, áreas de desarrollo y principales líneas de trabajo. Posteriormente, se presenta el contexto del proyecto en el cual se enmarca la práctica, detallando sus objetivos, alcance y relevancia dentro del sistema de transporte urbano.

En una siguiente sección, se describen las actividades realizadas durante el periodo de práctica, enfatizando tanto en los aspectos técnicos como en los procesos de aprendizaje asociados. Asimismo, se incluye una reflexión sobre la experiencia personal, considerando la adaptación al entorno laboral, el trabajo en equipo y la adquisición de habilidades blandas.

Finalmente, se presentan conclusiones preliminares que permiten evaluar el impacto de la práctica en la formación profesional, identificando fortalezas, desafíos y proyecciones a futuro.`;

  const metroImg = PlaceHolderImages.find(img => img.id === 'metro-santiago')

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="md:ml-64 p-6 md:p-16 max-w-6xl mx-auto">
        <header className="mb-12 text-center max-w-3xl mx-auto">
          <h2 className="text-accent font-headline font-bold uppercase tracking-widest text-sm mb-2">Contexto Académico</h2>
          <h1 className="font-headline text-5xl md:text-7xl font-bold text-primary mb-6">INTRODUCCIÓN</h1>
        </header>

        <div className="relative w-full aspect-[21/9] rounded-2xl overflow-hidden mb-12 shadow-xl">
          <Image
            src={metroImg?.imageUrl || ""}
            alt="Infraestructura Metro"
            fill
            className="object-cover"
            data-ai-hint="metro station architecture"
          />
          <div className="absolute inset-0 bg-primary/20 mix-blend-multiply" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          <div className="space-y-6 text-primary leading-relaxed font-body">
            {content.split('\n\n').slice(0, 3).map((para, i) => (
              <p key={i} className={i === 0 ? "text-lg font-medium" : ""}>{para}</p>
            ))}
          </div>
          <div className="space-y-6 text-primary leading-relaxed font-body">
            {content.split('\n\n').slice(3).map((para, i) => (
              <p key={i}>{para}</p>
            ))}
            <AISummary content={content} />
          </div>
        </div>
      </main>
    </div>
  )
}
