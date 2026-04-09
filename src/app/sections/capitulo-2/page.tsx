import Image from "next/image"
import { Navigation } from "@/components/Navigation"
import { PlaceHolderImages } from "@/lib/placeholder-images"
import { PageSheet } from "@/components/PageSheet"

export default function Capitulo2Page() {
  const mapImg = PlaceHolderImages.find(img => img.id === 'linea-1-map')

  return (
    <div className="min-h-screen bg-background flex">
      <Navigation />
      <main className="flex-1 md:ml-64 flex flex-col items-center py-10 px-4 md:p-16">
        
        {/* PAG 13 */}
        <PageSheet folioText="Documento Académico // Cap. 2" pageNumber={13}>
          <header className="mb-10 text-center relative border-b-2 border-primary pb-8">
            <span className="block font-code text-accent font-bold tracking-[0.3em] text-xs uppercase mb-4">Capítulo Dos</span>
            <h1 className="font-headline text-4xl md:text-5xl font-bold text-primary uppercase tracking-widest leading-tight">
              Trabajos<br/>& Rol Práctico
            </h1>
          </header>

          <h2 className="font-headline text-2xl font-bold text-primary mb-6 flex items-center gap-3">
            <span className="w-2 h-2 bg-accent inline-block"></span>
            Proyecto de Salas PDA
          </h2>
          <p className="drop-cap mb-6">El presente proyecto es del sector de Rail and Transit, ubicado en el piso 20 del edificio. Este es uno de varios que actualmente está realizando el sector, y en específico está en jefatura el Ingeniero Jorge Luis Peñaloza, y coordinado por Simón Moncada y Natalia Bublik en cuanto al sector de Arquitectura.</p>
          <p className="mb-6">Este proyecto consiste en el diseño, detalle y posterior construcción de las "Puertas de Andén" propuestas para la Línea 1 del Metro de Santiago, siendo el cliente directo Metro S.A. Quienes han desarrollado y ganado la propuesta de implementación integral para todo el trazado estratégico del Metro es exclusivamente Idom.</p>
        </PageSheet>

        {/* PAG 14 */}
        <PageSheet pageNumber={14}>
          <p className="drop-cap mb-6 mt-4">Este proyecto comenzó en 2023, siguiendo distintas etapas estructuradas. Primeramente, se empezó diseñando la Ingeniería Conceptual (IC), la cual consistía en la propuesta inicial volumétrica y espacial de las Puertas en conjunto con sus Salas Puertas de Andén (Salas PDA), logrando la aprobación del directorio.</p>
          <p className="mb-6">Luego siguió la etapa de Ingeniería Básica (IB), con una propuesta sólida y dimensionada en medidas reales, aprobada a mitad de 2025.</p>
          <p className="mb-6">Finalmente inició la fase de Ingeniería Detalle (ID) a principios de enero de 2026. Aquí se desarrolla la totalidad de la propuesta constructiva detallada milimétricamente para ser emitida para construcción mediante licitación.</p>
          
          <div className="bg-[#10059F] text-white p-8 my-10 shadow-2xl relative border-t-4 border-accent">
            <h3 className="font-headline text-xl font-bold mb-4">La criticidad de las Salas PDA</h3>
            <p className="font-body text-sm leading-relaxed opacity-90">Las Salas PDA son el único punto de control operativo para el funcionamiento automático. Regulan la apertura y cierre milimétrico durante todo el día. Al depender intrínsecamente de subsistemas eléctricos de alta vulnerabilidad, su revestimiento y acondicionamiento arquitectónico exige los más altos estándares tecnológicos. Esto resolverá drásticamente las clásicas y dañinas interrupciones del servicio en la histórica Línea 1.</p>
          </div>

          <h2 className="font-headline text-2xl font-bold text-primary mt-12 mb-6 flex items-center gap-3">
            <span className="w-2 h-2 bg-accent inline-block"></span>
            Desarrollo del Trámite
          </h2>
          <p className="mb-6">A mi llegada al proyecto de Ingeniería de Detalles, el primer tramo (San Pablo a La Moneda) ya había sido emitido. Luego de una licitación en donde Metro invitó a competir para el segmento posterior, Idom validó su supremacía adjudicándose el segundo tramo de alta complejidad crítica: desde Universidad de Chile hasta Los Dominicos.</p>
        </PageSheet>

        {/* PAG 15 */}
        <PageSheet pageNumber={15}>
          <figure className="-mx-[25mm] w-[calc(100%+50mm)] mb-12 relative overflow-hidden">
            <div className="relative aspect-[21/7] w-full border-y-[8px] border-[#10059F]">
              <Image src="https://raw.githubusercontent.com/Tino0rcg/fotos-anto-info/main/esquema%20linea%201%20metro%20de%20stgo.png" fill priority className="object-cover object-center grayscale hover:grayscale-0 transition-all duration-1000" alt="Esquema Línea 1" unoptimized />
            </div>
            <figcaption className="mt-4 font-code text-[10px] text-primary/60 uppercase tracking-widest flex items-center justify-center gap-4">
              <span className="w-8 h-px bg-primary/20"></span>
              <strong>FIG. 2.1</strong> — Esquema de línea 1
              <span className="w-8 h-px bg-primary/20"></span>
            </figcaption>
          </figure>

          <p className="drop-cap mb-8">Actualmente, en coordinación sincronizada, se desarrollan en fase de detalles avanzados las estaciones de intermodalidad crítica (Universidad de Chile, Santa Lucía), mientras Baquedano, Salvador y Manuel Montt inician modelación. Cada paquete de entrega debe ser validado por flujos de revisión de alta tensión técnica:</p>
            
          <div className="space-y-6 mt-8">
            <div className="border-l-[3px] border-accent pl-6 py-2">
              <strong className="text-[#10059F] block text-lg font-headline tracking-widest uppercase mb-2">Revisión A</strong>
              <p className="text-sm opacity-80">Revisión interna (Quality Assurance). Los arquitectos validan interferencias con estructuras para detectar omisiones antes del envío formal.</p>
            </div>
            <div className="border-l-[3px] border-accent pl-6 py-2">
              <strong className="text-[#10059F] block text-lg font-headline tracking-widest uppercase mb-2">Revisión B</strong>
              <p className="text-sm opacity-80">Llegada al cliente (Metro S.A.). El área revisora devuelve el informe catalogando observaciones Menores (detalles a corregir) o Mayores (errores logísticos o arquitectónicos críticos).</p>
            </div>
            <div className="border-l-[3px] border-accent pl-6 py-2">
              <strong className="text-[#10059F] block text-lg font-headline tracking-widest uppercase mb-2">Revisión C</strong>
              <p className="text-sm opacity-80">Validación final de la iteración. Se asegura el cumplimiento total de la normativa en vísperas del cierre de estación.</p>
            </div>
            <div className="border-l-[3px] border-[#10059F] pl-6 py-2 bg-primary/5">
              <strong className="text-primary block text-lg font-headline tracking-widest uppercase mb-2">Revisión 0 (CERO)</strong>
              <p className="text-sm opacity-90 font-medium">Sello de Oro. El plano adquiere el grado "As-Built / Emitido para Construcción". La firma arquitectónica confía el documento a las constructoras encargadas de materializar la obra físicamente.</p>
            </div>
          </div>
        </PageSheet>

      </main>
    </div>
  )
}
