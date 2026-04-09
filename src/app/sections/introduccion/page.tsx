import Image from "next/image"
import { Navigation } from "@/components/Navigation"
import { PageSheet } from "@/components/PageSheet"

export default function IntroduccionPage() {
  return (
    <div className="min-h-screen bg-background flex">
      <Navigation />
      <main className="flex-1 md:ml-64 flex flex-col items-center py-10 px-4 md:p-16">
        
        {/* PAGINA 5 */}
        <PageSheet folioText="Documento Académico // Intro" pageNumber={2}>
          <header className="mb-10 text-center relative border-b-2 border-primary pb-8">
            <span className="block font-code text-accent font-bold tracking-[0.3em] text-xs uppercase mb-4">Contexto Académico</span>
            <h1 className="font-headline text-4xl md:text-5xl font-bold text-primary uppercase tracking-widest leading-tight">
              Introducción
            </h1>
          </header>

          <p className="drop-cap mb-6">El presente informe tiene como objetivo exponer y reflexionar sobre el proceso de práctica profesional desarrollado en la empresa Idom, específicamente en el área de infraestructura ferroviaria (Rail), participando en proyectos vinculados al sistema Metro de Santiago. Esta experiencia se enmarca dentro de los requerimientos académicos de la asignatura de práctica profesional, cuyo propósito es vincular al estudiante con el entorno laboral real, permitiendo la aplicación de conocimientos adquiridos durante la formación universitaria, así como el desarrollo de nuevas competencias técnicas y profesionales.</p>
          <p className="mb-6">Durante el desarrollo de la práctica, se han abordado diversas actividades relacionadas con la revisión, modificación y elaboración de documentación técnica, principalmente en torno al proyecto de implementación de Puertas de Andén (PDA) en distintas estaciones de Metro. Este trabajo ha implicado el uso de herramientas digitales como Revit y AutoCAD, así como la comprensión de estándares técnicos, coordinación interdisciplinaria y procesos de entrega a cliente.</p>
          <p className="mb-6">El informe contempla, en primer lugar, una descripción general de la empresa, abordando su estructura organizacional, áreas de desarrollo y principales líneas de trabajo. Posteriormente, se presenta el contexto del proyecto en el cual se enmarca la práctica, detallando sus objetivos, alcance y relevancia dentro del sistema de transporte urbano.</p>
          <p className="mb-6">En una siguiente sección, se describen las actividades realizadas durante el periodo de práctica, enfatizando tanto en los aspectos técnicos como en los procesos de aprendizaje asociados. Asimismo, se incluye una reflexión sobre la experiencia personal, considerando la adaptación al entorno laboral, el trabajo en equipo y la adquisición de habilidades blandas.</p>
          <p className="mb-6">Finalmente, se presentan conclusiones preliminares que permiten evaluar el impacto de la práctica en la formación profesional, identificando fortalezas, desafíos y proyecciones a futuro.</p>
          <p className="">En términos de resultados de aprendizaje, esta experiencia ha permitido fortalecer competencias tales como la interpretación y elaboración de documentación técnica, el manejo de herramientas digitales aplicadas al desarrollo de proyectos, la capacidad de trabajo en equipo y la adaptación a dinámicas propias del ámbito profesional, contribuyendo de manera significativa al proceso formativo como futura arquitecta.</p>
        </PageSheet>

      </main>
    </div>
  )
}
