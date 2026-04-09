"use client"

import React, { useEffect } from "react"
import HomePage from "@/app/page"
import IndicePage from "@/app/sections/indice/page"
import ResumenPage from "@/app/sections/resumen/page"
import IntroduccionPage from "@/app/sections/introduccion/page"
import Capitulo1Page from "@/app/sections/capitulo-1/page"
import Capitulo2Page from "@/app/sections/capitulo-2/page"

export default function ExportarPdfPage() {
  useEffect(() => {
    // Retrasar el print para asegurar que las imágenes y componentes se carguen
    const timer = setTimeout(() => {
      window.print()
    }, 1000)

    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="print:bg-white print:text-black">
      <HomePage />
      <IndicePage />
      <ResumenPage />
      <IntroduccionPage />
      <Capitulo1Page />
      <Capitulo2Page />
    </div>
  )
}
