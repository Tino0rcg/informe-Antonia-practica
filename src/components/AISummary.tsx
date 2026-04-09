
"use client"

import * as React from "react"
import { Sparkles, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { generateSectionSummary } from "@/ai/flows/generate-section-summary"
import { useToast } from "@/hooks/use-toast"

interface AISummaryProps {
  content: string
}

export function AISummary({ content }: AISummaryProps) {
  const [summary, setSummary] = React.useState<string | null>(null)
  const [isLoading, setIsLoading] = React.useState(false)
  const { toast } = useToast()

  const handleGenerate = async () => {
    setIsLoading(true)
    try {
      const result = await generateSectionSummary({ sectionContent: content })
      setSummary(result.summary)
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "No se pudo generar el resumen en este momento."
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="my-12">
      {!summary ? (
        <Button 
          onClick={handleGenerate} 
          disabled={isLoading}
          className="bg-primary hover:bg-primary/90 text-primary-foreground font-headline flex items-center gap-2 group"
        >
          {isLoading ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Sparkles className="h-4 w-4 group-hover:text-accent transition-colors" />
          )}
          Resumir Sección con AI
        </Button>
      ) : (
        <Card className="border-accent/30 bg-accent/5 overflow-hidden">
          <CardHeader className="bg-accent/10 pb-3 flex flex-row items-center justify-between">
            <CardTitle className="text-sm font-headline font-bold text-primary flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-accent" />
              SÍNTESIS AI
            </CardTitle>
            <Button variant="ghost" size="sm" onClick={() => setSummary(null)} className="h-6 text-[10px] uppercase font-bold tracking-tighter">Cerrar</Button>
          </CardHeader>
          <CardContent className="pt-4 text-sm italic text-primary/80 leading-relaxed font-body">
            {summary}
          </CardContent>
        </Card>
      )}
    </div>
  )
}
