
import Link from "next/link"
import Image from "next/image"
import { Navigation } from "@/components/Navigation"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export default function Home() {
  return (
    <div className="min-h-screen bg-background flex">
      <Navigation />
      
      <main className="flex-1 md:ml-64 flex flex-col items-center justify-center p-6 md:p-12">
        <div className="max-w-4xl w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 order-2 md:order-1">
            <div className="space-y-2">
              <h2 className="text-accent font-headline font-bold tracking-widest text-sm uppercase">Edición Especial 2024</h2>
              <h1 className="text-5xl md:text-7xl font-headline font-bold text-primary leading-tight">
                INFORME DE PRÁCTICA <span className="block italic text-accent">IDOM RAIL</span>
              </h1>
            </div>
            
            <p className="text-lg text-muted-foreground font-body max-w-md leading-relaxed">
              Un recorrido por el proceso de postulación, integración y desarrollo técnico en proyectos de infraestructura ferroviaria para el Metro de Santiago.
            </p>
            
            <div className="flex gap-4">
              <Button asChild size="lg" className="bg-primary text-primary-foreground font-headline px-8">
                <Link href="/sections/resumen" className="flex items-center gap-2">
                  Abrir Revista <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
          
          <div className="relative aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl order-1 md:order-2">
            <Image
              src="https://picsum.photos/seed/archcover/800/1066"
              alt="Archiview Cover"
              fill
              className="object-cover"
              data-ai-hint="architectural drawing"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 text-white font-headline">
              <p className="text-xs font-bold tracking-widest uppercase mb-1">Autor</p>
              <p className="text-lg">Futura Arquitecta</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
