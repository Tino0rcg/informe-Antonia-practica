
"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Menu, Home, BookOpen, Info, Building2, Briefcase } from "lucide-react"

const routes = [
  { label: "Portada", href: "/", icon: Home },
  { label: "Índice", href: "/sections/indice", icon: BookOpen },
  { label: "Resumen", href: "/sections/resumen", icon: BookOpen },
  { label: "Introducción", href: "/sections/introduccion", icon: Info },
  { label: "Capítulo 1: IDOM", href: "/sections/capitulo-1", icon: Building2 },
  { label: "Capítulo 2: Proyectos", href: "/sections/capitulo-2", icon: Briefcase },
]

export function Navigation() {
  const pathname = usePathname()
  const [open, setOpen] = React.useState(false)

  const SidebarContent = () => (
    <div className="flex flex-col h-full bg-background border-r">
      <div className="p-6 border-b">
        <h1 className="font-headline text-xl font-bold text-primary tracking-tight">
          ARCHIVIEW <span className="text-accent">DIGITAL</span>
        </h1>
        <p className="text-xs text-muted-foreground mt-1 uppercase tracking-widest font-medium">Informe Profesional</p>
      </div>
      <ScrollArea className="flex-1 p-4">
        <nav className="space-y-2">
          {routes.map((route) => (
            <Link
              key={route.href}
              href={route.href}
              onClick={() => setOpen(false)}
              className={cn(
                "flex items-center gap-3 px-3 py-2 rounded-lg transition-colors group",
                pathname === route.href 
                  ? "bg-primary text-primary-foreground" 
                  : "hover:bg-accent/10 text-muted-foreground hover:text-accent"
              )}
            >
              <route.icon className={cn("h-5 w-5", pathname === route.href ? "text-primary-foreground" : "text-primary group-hover:text-accent")} />
              <span className="font-headline font-medium text-sm">{route.label}</span>
            </Link>
          ))}
        </nav>
      </ScrollArea>
      <div className="p-4 border-t space-y-4">
        <Button asChild variant="outline" className="w-full font-headline justify-center gap-2 border-primary/20 text-primary hover:bg-primary hover:text-primary-foreground print:hidden">
          <Link href="/exportar-pdf" target="_blank">
            Descargar PDF
          </Link>
        </Button>
        <p className="text-[10px] text-muted-foreground text-center">© 2024 Proyecto de Práctica</p>
      </div>
    </div>
  )

  return (
    <>
      <div className="hidden md:block fixed left-0 top-0 bottom-0 w-64 z-40 print:hidden">
        <SidebarContent />
      </div>

      <div className="md:hidden fixed top-4 left-4 z-50 print:hidden">
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button variant="outline" size="icon" className="bg-background shadow-lg border-primary/20">
              <Menu className="h-5 w-5 text-primary" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="p-0 w-64">
            <SidebarContent />
          </SheetContent>
        </Sheet>
      </div>
    </>
  )
}
