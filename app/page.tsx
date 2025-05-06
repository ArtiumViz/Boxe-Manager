import Link from "next/link";
import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";
import { getEventDays } from "@/lib/event-days";
// Importa correttamente il componente EventDayList
import EventDayList from "@/components/event-day-list";
// In alternativa, puoi usare l'importazione con nome:
// import { EventDayList } from "@/components/event-day-list";
import "./globals.css"
export default async function Home() {
  // Ottieni gli eventi dal database
  const eventDays = await getEventDays();

  return (
      <main className="container py-6">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
            <p className="text-muted-foreground">
              Gestisci i tuoi eventi di boxe, match e grafiche in tempo reale
            </p>
          </div>
          <Button asChild>
            <Link href="/events/new" className="flex items-center">
              <PlusCircle className="mr-2 h-4 w-4" />
              Nuovo Evento
            </Link>
          </Button>
        </div>

        <div className="space-y-10">
          <div>
            <h2 className="text-xl font-semibold mb-4">Eventi Recenti</h2>
            <EventDayList eventDays={eventDays} />
          </div>
        </div>
      </main>
  );
}