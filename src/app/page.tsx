import Image from "next/image"
import { Navigation } from "@/components/Navigation"
import { PageSheet } from "@/components/PageSheet"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background flex">
      <Navigation />
      
      <main className="flex-1 md:ml-64 flex flex-col items-center py-10 px-4 md:p-16">
        <PageSheet folioText="Edición Especial — 01 // IDOM Rail">
          
          <div className="text-center space-y-2 border-b border-primary/20 pb-8 mb-12">
            <h2 className="font-headline font-bold text-lg uppercase tracking-[0.15em] text-primary">Universidad Mayor</h2>
            <h3 className="font-body text-sm uppercase tracking-widest text-primary/70">Facultad De Ciencias Sociales Y Artes</h3>
            <h3 className="font-body text-sm uppercase tracking-widest text-primary/70">Carrera de Arquitectura</h3>
          </div>

          <div className="text-center space-y-8 flex-1 flex flex-col justify-center relative">
            <h1 className="text-4xl md:text-5xl font-headline font-bold text-primary uppercase leading-snug tracking-wide">
              Informe de Práctica <br/> Profesional
            </h1>
            <div className="flex items-center justify-center gap-4">
              <span className="w-8 h-px bg-accent"></span>
              <p className="text-sm md:text-base font-headline font-bold text-accent uppercase tracking-[0.3em]">
                IDOM Rail - Metro de Santiago
              </p>
              <span className="w-8 h-px bg-accent"></span>
            </div>

            <div className="relative aspect-[3/2] w-full max-w-lg mx-auto my-12">
              <div className="absolute inset-4 border border-accent/20 -translate-x-6 translate-y-6 z-0 group-hover:translate-x-0 group-hover:translate-y-0 transition-transform duration-700 hidden md:block"></div>
              <div className="relative z-10 w-full h-full shadow-lg border border-primary/10 overflow-hidden bg-white">
                <Image
                  src="https://raw.githubusercontent.com/Tino0rcg/fotos-anto-info/main/ChatGPT%20Image%209%20abr%202026%2C%2002_45_18%20a.m..png"
                  alt="Cover Image"
                  fill
                  priority
                  className="object-contain grayscale"
                  unoptimized
                />
              </div>
            </div>
          </div>

          <div className="border-t border-primary/20 pt-8 mt-12 grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <p className="font-headline text-xs font-bold text-primary uppercase tracking-widest">Autor</p>
              <p className="font-body text-sm text-primary/80">Antonia Constanza de Jesús Orrego S.</p>
            </div>
            <div className="space-y-1 text-right">
              <p className="font-headline text-xs font-bold text-primary uppercase tracking-widest">Profesor Guía</p>
              <p className="font-body text-sm text-primary/80">[Nombre Profesor]</p>
            </div>
            <div className="space-y-1 col-span-2 text-center mt-4">
              <p className="font-headline text-xs font-bold text-primary uppercase tracking-widest">Fecha</p>
              <p className="font-body text-sm text-primary/80">Abril 2026</p>
            </div>
          </div>
        </PageSheet>
      </main>
    </div>
  )
}
