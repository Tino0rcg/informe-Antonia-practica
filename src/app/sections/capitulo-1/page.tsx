
import Image from "next/image"
import { Navigation } from "@/components/Navigation"
import { AISummary } from "@/components/AISummary"
import { PlaceHolderImages } from "@/lib/placeholder-images"
import { Card, CardContent } from "@/components/ui/card"
import { MapPin, Phone, Globe, Building } from "lucide-react"

export default function Capitulo1Page() {
  const content = `Fundado en 1957, Bilbao, España. Idom es una empresa de consultoría de ingeniería y arquitectura de origen español, que se ha consolidado como una firma global con presencia en más de 100 países. Su enfoque se basa en el desarrollo de proyectos de alta complejidad técnica, abarcando distintas escalas y disciplinas, desde infraestructura y transporte hasta arquitectura, energía y medio ambiente.

En Chile, Idom cuenta con oficinas ubicadas en Santiago Centro, específicamente en el edificio Huérfanos 670, donde ocupa los pisos 20, 21, 22 y 24. Su localización estratégica permite una conexión directa con el sistema de transporte público.

Áreas de trabajo en Chile:
Rail & Transit, enfocada en infraestructura ferroviaria.
Arquitectura, dedicada al diseño de proyectos en distintas escalas.
Bridge, Tunnels and Roads, infraestructura vial.
Medio Ambiente, evaluaciones y gestión ambiental.
Minería y Metalurgia, vinculada a proyectos industriales.`;

  const officeImg = PlaceHolderImages.find(img => img.id === 'idom-office')
  const stadiumImg = PlaceHolderImages.find(img => img.id === 'stadium-project')
  const line6Img = PlaceHolderImages.find(img => img.id === 'linea-6')

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="md:ml-64 p-6 md:p-16 max-w-6xl mx-auto">
        <header className="mb-16">
          <span className="font-headline font-bold text-accent text-sm tracking-widest uppercase mb-4 block">Capítulo 1</span>
          <h1 className="font-headline text-5xl md:text-8xl font-bold text-primary leading-tight">INSTITUCIÓN <span className="text-accent">&</span> OFICINA</h1>
        </header>

        <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          <div className="space-y-8">
            <h2 className="font-headline text-3xl font-bold text-primary border-b-4 border-accent inline-block pb-2">IDOM</h2>
            <div className="space-y-4 text-primary font-body">
              <p className="text-xl font-medium leading-relaxed">Una firma global con presencia en más de 100 países centrada en la complejidad técnica.</p>
              <p className="text-muted-foreground leading-relaxed">Fundada en 1957 en Bilbao, la empresa se distingue por ser propiedad de sus propios profesionales, fomentando una cultura colaborativa e independiente.</p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Card className="bg-primary text-primary-foreground border-none">
                <CardContent className="p-4 flex items-center gap-3">
                  <MapPin className="h-5 w-5 text-accent" />
                  <span className="text-xs font-headline uppercase font-bold tracking-tight">Huerfanos 670, Santiago</span>
                </CardContent>
              </Card>
              <Card className="bg-accent text-white border-none">
                <CardContent className="p-4 flex items-center gap-3">
                  <Globe className="h-5 w-5" />
                  <span className="text-xs font-headline uppercase font-bold tracking-tight">www.idom.com</span>
                </CardContent>
              </Card>
            </div>
          </div>
          <div className="relative aspect-video rounded-3xl overflow-hidden shadow-2xl">
            <Image
              src={officeImg?.imageUrl || ""}
              alt="IDOM Santiago Office"
              fill
              className="object-cover"
              data-ai-hint="modern skyscraper office"
            />
          </div>
        </section>

        <section className="mb-20">
          <h3 className="font-headline text-2xl font-bold text-primary mb-8 flex items-center gap-3">
            <Building className="h-6 w-6 text-accent" />
            Proyectos Destacados en Chile
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-primary/5 hover:shadow-md transition-shadow">
              <div className="relative aspect-video rounded-xl overflow-hidden mb-4">
                <Image src={stadiumImg?.imageUrl || ""} alt="Claro Arena" fill className="object-cover" data-ai-hint="modern stadium" />
              </div>
              <h4 className="font-headline font-bold text-primary text-xl mb-2">Estadio Claro Arena</h4>
              <p className="text-sm text-muted-foreground font-body leading-relaxed">Transformación sustentable del antiguo Estadio San Carlos de Apoquindo. Uso de madera laminada y diseño perimetral de 360°.</p>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-primary/5 hover:shadow-md transition-shadow">
              <div className="relative aspect-video rounded-xl overflow-hidden mb-4">
                <Image src={line6Img?.imageUrl || ""} alt="Línea 6" fill className="object-cover" data-ai-hint="modern subway station" />
              </div>
              <h4 className="font-headline font-bold text-primary text-xl mb-2">Estaciones Línea 6 Metro</h4>
              <p className="text-sm text-muted-foreground font-body leading-relaxed">Concepto de "MetroParque" y "Estación Abierta". Integración urbana, luz natural y diseño unificado bajo metodología BIM.</p>
            </div>
          </div>
        </section>

        <section className="bg-primary/5 p-12 rounded-[3rem] border border-primary/10">
          <div className="max-w-3xl mx-auto">
            <AISummary content={content} />
            <h3 className="font-headline text-2xl font-bold text-primary mb-6">Organización del Espacio Físico</h3>
            <div className="space-y-4 font-body text-primary">
              <p>La oficina se distribuye estratégicamente en cuatro niveles del edificio Huérfanos 670:</p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <li className="flex gap-2"><span className="font-headline font-bold text-accent">PISO 20:</span> Rail & Transit (Área de Práctica)</li>
                <li className="flex gap-2"><span className="font-headline font-bold text-accent">PISO 21:</span> Infraestructura y Medio Ambiente</li>
                <li className="flex gap-2"><span className="font-headline font-bold text-accent">PISO 22:</span> Arquitectura y Casino</li>
                <li className="flex gap-2"><span className="font-headline font-bold text-accent">PISO 24:</span> Ciudad, Territorio y Minería</li>
              </ul>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
