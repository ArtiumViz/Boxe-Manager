"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Monitor, Maximize } from "lucide-react"
import Link from "next/link"

export default function ProductionAccessPage() {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-bold">Accesso Produzione</CardTitle>
          <p className="text-gray-600">Seleziona la modalità di visualizzazione per la produzione</p>
        </CardHeader>
        <CardContent className="space-y-4">
          <Button asChild className="w-full" size="lg">
            <Link href="/production">
              <Monitor className="mr-2 h-5 w-5" />
              Vista Produzione Standard
            </Link>
          </Button>
          <Button asChild variant="outline" className="w-full" size="lg">
            <Link href="/production/fullscreen">
              <Maximize className="mr-2 h-5 w-5" />
              Vista Fullscreen Automatica
            </Link>
          </Button>
          <div className="text-center pt-4">
            <Link href="/" className="text-sm text-gray-500 hover:text-gray-700">
              ← Torna alla homepage
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
