
import Image from "next/image"
import { Navigation } from "@/components/Navigation"
import { AISummary } from "@/components/AISummary"
import { PlaceHolderImages } from "@/lib/placeholder-images"

export default function Capitulo2Page() {
  const content = `Este proyecto consiste en el diseño, detalle y posterior construcción de las “Puertas de Andén” (PDA) propuestas para la Línea 1 del Metro de Santiago, siendo el cliente directo Metro S.A. 

Las Salas PDA son el único punto de control para el funcionamiento automático de las Puertas de andén, esto quiere decir, en la apertura y cierre automático de estas puertas para el momento en que los vagones lleguen y salgan de la estación a lo largo de todo el día. El desarrollo de este proyecto evitará múltiples problemas que ocurren en la Línea 1, la cual está caracterizada por sufrir varios retrasos, detenciones o evacuaciones al mes por objetos o personas en las vías.

En la etapa en la que me integré, se trabajaba en la Ingeniería de Detalles (ID) del segundo tramo: desde Universidad de Chile hasta Los Dominicos. Las estaciones críticas en desarrollo actual son Santa Lucía, Universidad Católica y Baquedano.`;

  const mapImg = PlaceHolderImages.find(img => img.id === 'linea-1-map')
  const pdaImg = PlaceHolderImages.find(img => img.id === 'pda-diagram')

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="md:ml-64 p-6 md:p-16 max-w-6xl mx-auto">
        <header className="mb-16">
          <span className="font-headline font-bold text-accent text-sm tracking-widest uppercase mb-4 block">Capítulo 2</span>
          <h1 className="font-headline text-5xl md:text-8xl font-bold text-primary leading-tight">TRABAJOS & ROL <span className="text-accent">PDA</span></h1>
        </header>

        <section className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start mb-24">
          <div className="lg:col-span-8">
            <h2 className="font-headline text-3xl font-bold text-primary mb-8 italic">Proyecto de Salas PDA: Línea 1</h2>
            <div className="columns-1 md:columns-2 gap-12 font-body text-primary leading-relaxed">
              <p className="mb-6 font-medium text-lg text-accent uppercase tracking-tighter">Infraestructura Crítica</p>
              <p className="mb-6">Ubicado en el piso 20, el área de Rail and Transit desarrolla actualmente uno de los proyectos más ambiciosos para el transporte público capitalino. Bajo la jefatura de Jorge Luis Peñaloza y coordinación de Simón Moncada y Natalia Bublik.</p>
              <p className="mb-6">El proyecto ha transitado por diversas etapas: Ingeniería Conceptual (IC) en 2023, Ingeniería Básica (IB) finalizada en 2025 y actualmente la fase de <span className="font-bold border-b-2 border-accent">Ingeniería de Detalle (ID)</span>.</p>
              <p className="mb-6">Las Salas PDA controlan la seguridad y automatización del cierre de puertas en sincronía con los trenes. Su implementación es clave para reducir las interrupciones por caídas a las vías en la línea más transitada de la red.</p>
            </div>
            <AISummary content={content} />
          </div>
          
          <aside className="lg:col-span-4 space-y-8">
            <div className="bg-primary/5 p-6 rounded-2xl border border-primary/10">
              <h4 className="font-headline font-bold text-primary mb-4 text-sm uppercase tracking-widest">Grados de Revisión</h4>
              <ul className="space-y-4">
                <li className="flex flex-col">
                  <span className="font-bold text-accent">REVISIÓN A:</span>
                  <span className="text-xs text-muted-foreground">Control interno de láminas entre colegas.</span>
                </li>
                <li className="flex flex-col">
                  <span className="font-bold text-accent">REVISIÓN B:</span>
                  <span className="text-xs text-muted-foreground">Primera entrega oficial al cliente (Metro S.A.).</span>
                </li>
              </ul>
            </div>
            
            <figure>
              <div className="relative aspect-square rounded-2xl overflow-hidden shadow-lg border-4 border-white mb-2">
                <Image src={pdaImg?.imageUrl || ""} alt="PDA Diagram" fill className="object-cover" data-ai-hint="technical architectural diagram" />
              </div>
              <figcaption className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest text-center">Esquema Técnico PDA</figcaption>
            </figure>
          </aside>
        </section>

        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center bg-primary text-primary-foreground p-12 rounded-[4rem]">
          <div className="lg:col-span-5 relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl">
            <Image src={mapImg?.imageUrl || ""} alt="L1 Map" fill className="object-cover brightness-75 hover:brightness-100 transition-all duration-700" data-ai-hint="subway transit map" />
          </div>
          <div className="lg:col-span-7 space-y-6">
            <h3 className="font-headline text-4xl font-bold leading-tight">Despliegue Territorial:<br/><span className="text-accent">Tramo 2 Universidad de Chile - Los Dominicos</span></h3>
            <p className="font-body text-primary-foreground/80 leading-relaxed">
              Tras completar con éxito el primer tramo (San Pablo - La Moneda), IDOM se adjudicó la licitación para el segundo tramo. Mi rol se integró en la fase crítica de Universidad de Chile, Santa Lucía y Universidad Católica, donde la precisión del modelado BIM es fundamental para la factibilidad constructiva.
            </p>
          </div>
        </section>
      </main>
    </div>
  )
}
