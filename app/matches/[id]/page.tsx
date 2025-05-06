// Modifichiamo app/matches/[id]/page.tsx
import { getMatch } from "@/lib/matches"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"
import { notFound } from "next/navigation"
import { MatchGraphics } from "@/components/match-graphics"

interface MatchPageProps {
  params: {
    id: string
  }
}

export default async function MatchPage({ params }: MatchPageProps) {
  const match = await getMatch(params.id)

  if (!match) {
    notFound()
  }

  return (
      <main className="container mx-auto py-10 px-4 md:px-6">
        <div className="flex flex-col gap-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="sm" asChild className="mb-auto">
                <Link href={`/event-days/${match.eventDayId}`}>
                  <ArrowLeft className="h-4 w-4" />
                  <span className="ml-2">Torna agli incontri</span>
                </Link>
              </Button>
            </div>
            <Button asChild>
              <Link href={`/matches/${match.id}/edit`}>
                Modifica Incontro
              </Link>
            </Button>
          </div>

          <div>
            <h1 className="text-3xl font-bold tracking-tight mb-2">{match.name}</h1>
            <p className="text-muted-foreground">
              {match.tipoGara} {match.nomeCampionato && `• ${match.nomeCampionato}`}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="border rounded-lg p-6">
              <h2 className="text-xl font-semibold mb-4">Pugile 1</h2>
              <div className="space-y-2">
                <p><span className="font-medium">Nome:</span> {match.nomePL1}</p>
                <p><span className="font-medium">Record:</span> {match.recordPL1}</p>
                <p><span className="font-medium">Città:</span> {match.cittaPL1}</p>
                <p><span className="font-medium">Nazionalità:</span> {match.nazionalitaPL1}</p>
                <p><span className="font-medium">Età:</span> {match.etàPL1}</p>
                <p><span className="font-medium">Peso:</span> {match.pesoPL1}</p>
                <p><span className="font-medium">Altezza:</span> {match.altezzaPL1}</p>
              </div>
            </div>

            <div className="border rounded-lg p-6">
              <h2 className="text-xl font-semibold mb-4">Pugile 2</h2>
              <div className="space-y-2">
                <p><span className="font-medium">Nome:</span> {match.nomePL2}</p>
                <p><span className="font-medium">Record:</span> {match.recordPL2}</p>
                <p><span className="font-medium">Città:</span> {match.cittaPL2}</p>
                <p><span className="font-medium">Nazionalità:</span> {match.nazionalitaPL2}</p>
                <p><span className="font-medium">Età:</span> {match.etàPL2}</p>
                <p><span className="font-medium">Peso:</span> {match.pesoPL2}</p>
                <p><span className="font-medium">Altezza:</span> {match.altezzaPL2}</p>
              </div>
            </div>
          </div>

          <div>
            <MatchGraphics matchId={match.id} matchName={match.name} />
          </div>
        </div>
      </main>
  )
}