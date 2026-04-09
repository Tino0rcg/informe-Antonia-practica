import Image from "next/image"
import { Navigation } from "@/components/Navigation"
import { PlaceHolderImages } from "@/lib/placeholder-images"
import { PageSheet } from "@/components/PageSheet"

export default function Capitulo1Page() {
  const stadiumImg = PlaceHolderImages.find(img => img.id === 'stadium-project')
  const line6Img = PlaceHolderImages.find(img => img.id === 'linea-6')

  return (
    <div className="min-h-screen bg-background flex">
      <Navigation />
      <main className="flex-1 md:ml-64 flex flex-col items-center py-10 px-4 md:p-16">
        
        {/* PAG 3 */}
        <PageSheet folioText="Documento Académico // Cap. 1" pageNumber={3}>
          <header className="mb-10 text-center relative border-b-2 border-primary pb-8">
            <span className="block font-code text-accent font-bold tracking-[0.3em] text-xs uppercase mb-4">Capítulo Uno</span>
            <h1 className="font-headline text-4xl md:text-5xl font-bold text-primary uppercase tracking-widest leading-tight">
              Institución<br/>Oficina
            </h1>
          </header>

          <h2 className="font-headline text-2xl font-bold text-primary mb-2 flex items-center gap-3">
            <span className="w-2 h-2 bg-accent inline-block"></span>
            IDOM
          </h2>
          <h3 className="font-headline text-lg font-bold text-primary/60 mb-6 uppercase tracking-widest">1.1 Descripción general</h3>
            
          <p className="drop-cap mb-4">Idom es una empresa de consultoría de ingeniería y arquitectura de origen español, fundada en 1957, que se ha consolidado como una firma global con presencia en más de 100 países. Su enfoque se basa en el desarrollo de proyectos de alta complejidad técnica, abarcando distintas escalas y disciplinas, desde infraestructura y transporte hasta arquitectura, energía y medio ambiente.</p>
          
          <div className="bg-[#10059F] text-white p-6 my-8 mx-auto shadow-xl relative overflow-hidden flex flex-col md:flex-row items-start md:items-center justify-between border-l-[6px] border-accent">
            <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'linear-gradient(white 1px, transparent 1px), linear-gradient(90deg, white 1px, transparent 1px)', backgroundSize: '15px 15px' }}></div>
            <div className="relative z-10 space-y-2 text-xs md:text-sm font-code tracking-wide">
              <p className="font-bold tracking-[0.3em] uppercase text-accent mb-4 border-b border-accent/20 pb-2">Central Info</p>
              <p className="flex items-center gap-3"><span className="text-xl">📍</span> Paseo Huérfanos 670, Santiago</p>
              <p className="flex items-center gap-3"><span className="text-xl">📞</span> (2) 2380 0720</p>
              <p className="flex items-center gap-3"><span className="text-xl">🏢</span> Fundado en 1957, Bilbao</p>
            </div>
            <a href="https://www.idom.com/" className="relative z-10 mt-6 md:mt-0 bg-white text-[#10059F] px-6 py-3 font-headline font-bold uppercase tracking-[0.2em] text-xs hover:bg-accent transition-colors">www.idom.com</a>
          </div>

          <p className="mb-4">Uno de los aspectos distintivos de la empresa es su carácter independiente, ya que su propiedad está distribuida entre los propios profesionales que trabajan en ella. Esta estructura fomenta una cultura organizacional colaborativa, donde la toma de decisiones y el desarrollo de proyectos se realiza de manera interdisciplinaria.</p>
          <p className="mb-4">Idom se especializa en la prestación de servicios de consultoría, diseño y gestión de proyectos, participando en todas las etapas de desarrollo, desde la planificación inicial hasta la ejecución. Su metodología de trabajo se apoya fuertemente en el uso de herramientas digitales avanzadas, como el modelado BIM, optimizando la eficiencia en proyectos complejos.</p>
          <p className="">A nivel global, la empresa ha desarrollado proyectos en áreas como infraestructura ferroviaria, hospitales, edificios educacionales, instalaciones deportivas y planificación urbana.</p>
        </PageSheet>

        {/* PAG 4 */}
        <PageSheet pageNumber={4}>
          <h2 className="font-headline text-2xl font-bold text-primary mb-6 flex items-center gap-3">
            <span className="w-2 h-2 bg-accent inline-block"></span>
            1.2 Presencia en Chile
          </h2>
          <p className="drop-cap mb-6">En Chile, Idom cuenta con oficinas ubicadas en Santiago Centro, específicamente en el edificio Huérfanos 670, donde ocupa los pisos 20, 21, 22 y 24. Su localización estratégica permite una conexión directa con el sistema de transporte público, situándose a pocos minutos de estaciones de Metro.</p>
          <p className="mb-10">Desde esta sede se desarrollan proyectos a nivel nacional, así como también colaboraciones internacionales mediante trabajo remoto, integrando equipos multidisciplinarios distribuidos en distintas partes del mundo.</p>

          <h3 className="font-headline text-lg font-bold text-primary/80 mt-6 mb-6 uppercase tracking-widest border-b border-primary/10 pb-2">1.2.1 Áreas de trabajo y especialidades</h3>
          <p className="mb-6">La oficina en Chile se organiza en distintas áreas de especialidad, que trabajan de manera coordinada en el desarrollo de proyectos. Entre las principales se encuentran:</p>
          
          <div className="bg-primary/5 p-8 border border-primary/10 space-y-4 text-sm font-medium">
            <div className="flex items-start gap-4">
               <span className="w-4 h-4 bg-[#10059F] text-white flex items-center justify-center font-bold text-[10px]">1</span>
               <p><strong>Rail & Transit</strong>: Enfocada en infraestructura ferroviaria y transporte público.</p>
            </div>
            <div className="flex items-start gap-4">
               <span className="w-4 h-4 bg-[#10059F] text-white flex items-center justify-center font-bold text-[10px]">2</span>
               <p><strong>Arquitectura</strong>: Dedicada al diseño de proyectos en distintas escalas.</p>
            </div>
            <div className="flex items-start gap-4">
               <span className="w-4 h-4 bg-[#10059F] text-white flex items-center justify-center font-bold text-[10px]">3</span>
               <p><strong>Bridge, Tunnels and Roads</strong>: Orientada al desarrollo de infraestructura vial.</p>
            </div>
            <div className="flex items-start gap-4">
               <span className="w-4 h-4 bg-[#10059F] text-white flex items-center justify-center font-bold text-[10px]">4</span>
               <p><strong>Medio Ambiente</strong>: Encargada de evaluaciones y gestión ambiental.</p>
            </div>
            <div className="flex items-start gap-4">
               <span className="w-4 h-4 bg-[#10059F] text-white flex items-center justify-center font-bold text-[10px]">5</span>
               <p><strong>Minería y Metalurgia</strong>: Vinculada a proyectos industriales críticos.</p>
            </div>
          </div>
          <p className="mt-8 font-bold text-primary/80 italic">Esta organización permite un trabajo interdisciplinario de alto nivel colaborativo.</p>
        </PageSheet>

        {/* PAG 5 */}
        <PageSheet pageNumber={5}>
          <h2 className="font-headline text-2xl font-bold text-primary mb-6 flex items-center gap-3">
            <span className="w-2 h-2 bg-accent inline-block"></span>
            1.3 Proyectos Destacados
          </h2>
          <p className="drop-cap mb-8">Uno de los aspectos más relevantes de la empresa Idom es su participación en proyectos de alta complejidad técnica y arquitectónica, tanto en Chile como en el extranjero. A continuación, se presentan algunos de los más representativos, analizando sus principales características.</p>
            
          <h3 className="font-headline text-xl font-bold text-primary mt-6 mb-6">Estadio Claro Arena <span className="font-normal text-sm block mt-1 text-primary/60 tracking-widest uppercase">Santiago, Chile</span></h3>
          <p className="mb-6">El proyecto del Estadio Claro Arena corresponde a la transformación del antiguo Estadio San Carlos de Apoquindo en un recinto deportivo contemporáneo, con capacidad ampliada de 12.000 a 20.000 espectadores.</p>

          <figure className="-mx-[25mm] w-[calc(100%+50mm)] mt-10 mb-8 relative">
            <div className="relative aspect-[21/9] w-full overflow-hidden border-y-[8px] border-[#10059F]">
              <Image src="https://raw.githubusercontent.com/Tino0rcg/fotos-anto-info/main/Estadio-Claro-Arena-1.jpg" fill priority className="object-cover object-center grayscale hover:grayscale-0 transition-all duration-1000" alt="Estadio Claro Arena" unoptimized />
            </div>
            <figcaption className="mt-4 font-code text-xs text-primary/60 uppercase tracking-widest flex items-center justify-center gap-4">
              <span className="w-8 h-px bg-primary/20"></span>
              <strong>FIG. 1.2</strong> — Remodelación Claro Arena
              <span className="w-8 h-px bg-primary/20"></span>
            </figcaption>
          </figure>
        </PageSheet>

        {/* PAG 6 */}
        <PageSheet pageNumber={6}>
          <p className="drop-cap mb-6">Uno de los aspectos más relevantes del proyecto es que no se plantea como una demolición total, sino como una intervención sobre la estructura existente. Se conserva el graderío original de hormigón, sobre el cual se construye una nueva infraestructura, lo que permite reducir costos, residuos y el impacto ambiental del proyecto.</p>
          <p className="mb-6">A nivel espacial, el diseño introduce un bulevar perimetral de 360°, que organiza las circulaciones y conecta todos los accesos del estadio. Sobre este nivel se desarrolla una nueva estructura ligera que amplía la capacidad del recinto, generando una imagen arquitectónica contemporánea.</p>
          <p className="mb-6">Otro aspecto clave es su enfoque en sostenibilidad, incorporando madera laminada chilena en la cubierta y envolvente, lo que permite reducir la huella de carbono del proyecto y mejorar el confort ambiental.</p>
          <p className="mb-12">En conjunto, el proyecto no solo moderniza una infraestructura existente, sino que redefine la experiencia del usuario dentro de un estadio, integrando criterios de circulación, visibilidad y eficiencia.</p>

          <h3 className="font-headline text-xl font-bold text-primary mt-6 mb-6">Línea 6 del Metro <span className="font-normal text-sm block mt-1 text-primary/60 tracking-widest uppercase">Santiago, Chile</span></h3>
          <figure className="-mx-[25mm] w-[calc(100%+50mm)] my-8 relative">
            <div className="relative aspect-[21/9] w-full overflow-hidden border-y-[8px] border-[#10059F]">
              <Image src="https://raw.githubusercontent.com/Tino0rcg/fotos-anto-info/main/linea%206%20IDOM.jpg" fill priority className="object-cover object-center grayscale hover:grayscale-0 transition-all duration-1000" alt="Línea 6" unoptimized />
            </div>
            <figcaption className="mt-4 font-code text-xs text-primary/60 uppercase tracking-widest flex items-center justify-center gap-4">
              <span className="w-8 h-px bg-primary/20"></span>
              <strong>FIG. 1.3</strong> — Concepto MetroParque
              <span className="w-8 h-px bg-primary/20"></span>
            </figcaption>
          </figure>
        </PageSheet>

        {/* PAG 7 */}
        <PageSheet pageNumber={7}>
          <p className="drop-cap mb-6 mt-4">El proyecto de las estaciones de la Línea 6 del Metro de Santiago consiste en el desarrollo arquitectónico y de ingeniería de 10 estaciones subterráneas, a lo largo de un trazado de 15,3 km.</p>
          <p className="mb-6">Uno de los conceptos principales del proyecto es el de “MetroParque” y “Estación Abierta”, donde las estaciones no se entienden como elementos aislados, sino como parte del espacio público. Muchas de ellas se emplazan en parques o plazas existentes, o bien generan nuevos espacios públicos en superficie.</p>
          <p className="mb-6">A nivel arquitectónico, se reemplaza la idea tradicional del acceso cerrado por un pabellón abierto, permitiendo una relación visual directa entre el interior y el exterior, incorporando iluminación y ventilación natural, y facilitando la orientación de los usuarios.</p>
          <p className="mb-6">Además, el proyecto desarrolla una identidad unificada para toda la línea, utilizando elementos gráficos, colores e iconografía que representan características del entorno de cada estación, reforzando la relación con su contexto urbano.</p>
          <p className="mb-6">Desde el punto de vista técnico, el proyecto fue desarrollado mediante metodología BIM, lo que permitió coordinar arquitectura, estructuras e instalaciones, y resolver interferencias antes de la construcción.</p>
          <p className="">Este proyecto resulta especialmente relevante, ya que no solo resuelve un problema de transporte, sino que también aporta a la construcción de espacio público y mejora la relación entre infraestructura y ciudad.</p>
        </PageSheet>

        {/* PAG 8 */}
        <PageSheet pageNumber={8}>
          <h2 className="font-headline text-2xl font-bold text-primary mb-8 mt-2 flex items-center gap-3">
            <span className="w-2 h-2 bg-accent inline-block"></span>
            1.4 Espacio Físico
          </h2>
          <p className="drop-cap mb-10">La oficina se distribuye en distintos niveles dentro del edificio, donde cada piso alberga áreas específicas de trabajo, permitiendo una organización clara de las especialidades estructurales vinculadas a la firma.</p>
            
          <h4 className="font-code font-bold tracking-[0.2em] text-[#10059F] text-lg mt-6 mb-4 flex items-center gap-2">
            PISO 20 
            <span className="block flex-1 h-px bg-primary/10 ml-4"></span>
          </h4>
          <p className="mb-6">En este nivel se ubica el área de Rail and Transit, donde se desarrolla el proyecto en el cual se enmarca esta práctica profesional. Este espacio está compuesto por zonas de trabajo abiertas, organizadas en grupos según proyectos, lo que facilita la comunicación entre los integrantes del equipo.</p>
          <p className="mb-10">En este mismo piso se encuentran áreas de apoyo fundamentales para el funcionamiento diario, como el equipo de tecnologías de la información (IT), encargado de la habilitación de equipos y software, así como también recursos humanos y prevención de riesgos. Existen salas de reuniones de distintos tamaños, totalmente acristaladas.</p>

          <h4 className="font-code font-bold tracking-[0.2em] text-[#10059F] text-lg mt-8 mb-4 flex items-center gap-2">
            PISO 21 
            <span className="block flex-1 h-px bg-primary/10 ml-4"></span>
          </h4>
          <p className="">El piso 21 alberga áreas relacionadas con infraestructura, como Bridge, Tunnels and Roads, además del equipo de medio ambiente. En este espacio se desarrollan proyectos vinculados a carreteras, puentes y obras civiles, integrando tanto trabajo de oficina como coordinación con labores en terreno.</p>
        </PageSheet>

        {/* PAG 9 */}
        <PageSheet pageNumber={9}>
          <h4 className="font-code font-bold tracking-[0.2em] text-[#10059F] text-lg mb-4 flex items-center gap-2">
            PISO 22 
            <span className="block flex-1 h-px bg-primary/10 ml-4"></span>
          </h4>
          <p className="mb-6">Este nivel está destinado principalmente al área de Arquitectura, donde se desarrollan proyectos de diseño en distintas escalas. Además, en este piso se ubica el casino de la empresa, que funciona como un espacio común y articulador de encuentros.</p>
          <p className="mb-10">El casino cuenta con equipamiento completo para refrigerios y zonas de descanso, y se configura como un punto neurálgico que favorece la interacción libre entre las distintas áreas.</p>

          <h4 className="font-code font-bold tracking-[0.2em] text-[#10059F] text-lg mt-8 mb-4 flex items-center gap-2">
            PISO 24 
            <span className="block flex-1 h-px bg-primary/10 ml-4"></span>
          </h4>
          <p className="mb-12">En el último nivel operativo se encuentran áreas como Ciudad y Territorio y Minería y Metalurgia, rigurosamente enfocadas en macro-proyectos de planificación urbana y desarrollo industrial masivo, respectivamente.</p>

          <h2 className="font-headline text-2xl font-bold text-primary mt-12 mb-6">1.5 Dinámica de Trabajo</h2>
          <p className="mb-6">La empresa trabaja bajo metodologías colaborativas, destacando el uso de BIM (Building Information Modeling), lo que permite que distintos profesionales trabajen simultáneamente sobre modelos digitales compartidos. Esto facilita la coordinación entre disciplinas.</p>

          <h2 className="font-headline text-2xl font-bold text-primary mt-12 mb-6">1.6 Organización de Equipos</h2>
          <p className="mb-4">Debido al tamaño de la empresa, su organigrama general es complejo. En el caso del área de Rail, el equipo se compone de un coordinador de proyecto, arquitectos, ingenieros, y el practicante. La supervisión es continua y rigurosa mediante entregas rotativas.</p>
        </PageSheet>

      </main>
    </div>
  )
}
