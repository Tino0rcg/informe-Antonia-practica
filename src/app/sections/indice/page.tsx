import { Navigation } from "@/components/Navigation"
import { PageSheet } from "@/components/PageSheet"

export default function IndicePage() {
  return (
    <div className="min-h-screen bg-background flex">
      <Navigation />
      <main className="flex-1 md:ml-64 flex flex-col items-center py-10 px-4 md:p-16">
        
        {/* PARTE 1 DEL ÍNDICE */}
        <PageSheet folioText="Documento Académico // Índice I">
          
          <header className="mb-16 border-b-4 border-primary pb-8 relative">
            <span className="absolute -top-4 -left-4 text-primary/5 font-headline font-bold text-9xl pointer-events-none select-none">#</span>
            <span className="block font-code text-accent font-bold tracking-[0.4em] text-xs uppercase mb-4 pl-1">Documento Técnico</span>
            <h1 className="font-headline text-5xl md:text-6xl font-black text-primary uppercase tracking-widest leading-none">
              Índice <span className="text-3xl text-primary/40 font-light">/ 01</span>
            </h1>
          </header>

          <div className="font-body text-primary space-y-6 flex-1 pr-4 md:pr-12 relative z-10">
            
            {/* INDICE ALTO NIVEL */}
            <div className="group cursor-default">
              <div className="flex items-baseline gap-4 mb-2">
                <span className="font-headline font-bold text-2xl w-8 text-accent">I.</span>
                <span className="flex-1 font-headline font-bold text-xl uppercase tracking-widest group-hover:text-accent transition-colors">Resumen</span>
                <span className="font-code font-bold text-lg text-primary/60">01</span>
              </div>
              <div className="w-full h-px bg-primary/20"></div>
            </div>

            <div className="group cursor-default pt-4">
              <div className="flex items-baseline gap-4 mb-2">
                <span className="font-headline font-bold text-2xl w-8 text-accent">II.</span>
                <span className="flex-1 font-headline font-bold text-xl uppercase tracking-widest group-hover:text-accent transition-colors">Introducción</span>
                <span className="font-code font-bold text-lg text-primary/60">02</span>
              </div>
              <div className="w-full h-px bg-primary/20"></div>
            </div>

            {/* CAPITULO 1 */}
            <div className="group cursor-default pt-12">
              <div className="flex items-baseline gap-4 mb-4">
                <span className="flex-1 font-headline font-black text-3xl uppercase tracking-[0.2em] text-[#10059F]">C.01</span>
                <span className="font-code font-black text-2xl text-primary/30">03</span>
              </div>
              <div className="font-headline font-bold text-2xl uppercase tracking-widest mb-6 border-l-4 border-[#10059F] pl-4">Institución / Oficina</div>
              
              <div className="space-y-5 pl-5 md:pl-10 font-code text-sm">
                 <div className="flex justify-between items-end gap-4">
                   <span className="font-bold tracking-wider">1.1 Descripción general de la empresa</span>
                   <span className="flex-1 border-b border-primary/20 border-dashed mb-1"></span>
                   <span className="text-primary/60">03</span>
                 </div>
                 
                 <div className="flex justify-between items-end gap-4">
                   <span className="font-bold tracking-wider">1.2 Presencia en Chile</span>
                   <span className="flex-1 border-b border-primary/20 border-dashed mb-1"></span>
                   <span className="text-primary/60">04</span>
                 </div>
                 <div className="flex justify-between items-end gap-4 pl-6 text-primary/70">
                   <span>1.2.1 Áreas de trabajo y especialidades</span>
                   <span className="flex-1 border-b border-primary/10 border-dotted mb-1"></span>
                   <span className="text-primary/50">04</span>
                 </div>

                 <div className="flex justify-between items-end gap-4">
                   <span className="font-bold tracking-wider">1.3 Proyectos destacados</span>
                   <span className="flex-1 border-b border-primary/20 border-dashed mb-1"></span>
                   <span className="text-primary/60">05</span>
                 </div>

                 <div className="flex justify-between items-end gap-4">
                   <span className="font-bold tracking-wider">1.4 Organización del espacio físico de trabajo</span>
                   <span className="flex-1 border-b border-primary/20 border-dashed mb-1"></span>
                   <span className="text-primary/60">08</span>
                 </div>

                 <div className="flex justify-between items-end gap-4">
                   <span className="font-bold tracking-wider">1.5 Dinámica de trabajo y metodología</span>
                   <span className="flex-1 border-b border-primary/20 border-dashed mb-1"></span>
                   <span className="text-primary/60">09</span>
                 </div>

                 <div className="flex justify-between items-end gap-4">
                   <span className="font-bold tracking-wider">1.6 Organización del equipo de trabajo</span>
                   <span className="flex-1 border-b border-primary/20 border-dashed mb-1"></span>
                   <span className="text-primary/60">09</span>
                 </div>
              </div>
            </div>

          </div>
        </PageSheet>


        {/* PARTE 2 DEL ÍNDICE */}
        <PageSheet folioText="Documento Académico // Índice II">
          
          <header className="mb-16 border-b-4 border-primary/10 pb-8 relative mt-16">
            <span className="block font-code text-accent font-bold tracking-[0.4em] text-xs uppercase mb-4 pl-1">Continuación</span>
            <h1 className="font-headline text-5xl md:text-6xl font-black text-primary/40 uppercase tracking-widest leading-none">
              Índice <span className="text-3xl font-light">/ 02</span>
            </h1>
          </header>

          <div className="font-body text-primary space-y-6 flex-1 pr-4 md:pr-12 relative z-10">

            {/* CAPITULO 2 */}
            <div className="group cursor-default pt-4">
              <div className="flex items-baseline gap-4 mb-4">
                <span className="flex-1 font-headline font-black text-3xl uppercase tracking-[0.2em] text-[#10059F]">C.02</span>
                <span className="font-code font-black text-2xl text-primary/30">10</span>
              </div>
              <div className="font-headline font-bold text-2xl uppercase tracking-widest mb-6 border-l-4 border-[#10059F] pl-4">Trabajos y Rol De Estudiante</div>
              
              <div className="space-y-6 pl-5 md:pl-10 font-code text-sm">
                 <div className="flex justify-between items-end gap-4">
                   <span className="font-bold tracking-wider">4.1 Proyecto de Salas PDA</span>
                   <span className="flex-1 border-b border-primary/20 border-dashed mb-1"></span>
                   <span className="text-primary/60">10</span>
                 </div>
                 
                 <div className="flex justify-between items-end gap-4">
                   <span className="font-bold tracking-wider">4.2 Desarrollo del Proyecto</span>
                   <span className="flex-1 border-b border-primary/20 border-dashed mb-1"></span>
                   <span className="text-primary/60">11</span>
                 </div>
                 
                 <div className="flex justify-between items-end gap-4">
                   <span className="font-bold tracking-wider">4.3 Metodología de Revisiones (A, B, C, 0)</span>
                   <span className="flex-1 border-b border-primary/20 border-dashed mb-1"></span>
                   <span className="text-primary/60">12</span>
                 </div>
              </div>
            </div>

            {/* AREA DE NOTAS (DECORATIVA) */}
            <div className="mt-32 border-t border-primary/10 pt-16">
               <span className="font-code text-xs uppercase tracking-widest font-bold text-primary/30 mb-8 block">Control Documental</span>
               <div className="grid grid-cols-2 gap-8 font-code text-xs text-primary/40">
                  <div className="space-y-2">
                     <div className="border-b border-primary/10 pb-2">FECHA DE EMISIÓN: 2026</div>
                     <div className="border-b border-primary/10 pb-2">ESTADO: FINAL - APROBADO</div>
                  </div>
                  <div className="space-y-2">
                     <div className="border-b border-primary/10 pb-2">REVISOR: COMITÉ ACADÉMICO</div>
                     <div className="border-b border-primary/10 pb-2">AUTOR: ANTONIA</div>
                  </div>
               </div>
            </div>

          </div>

          <div className="absolute bottom-[25mm] left-[25mm] mt-auto font-code text-[10px] tracking-widest uppercase text-primary/30 block !text-left">
            — Fin del Índice <br/> Pase a Página 01
          </div>

        </PageSheet>

      </main>
    </div>
  )
}
