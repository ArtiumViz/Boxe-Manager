// components/event-day-list.tsx
import { Calendar } from "lucide-react";
import { EmptyState } from "@/components/empty-state";
import EventDayCard from "@/components/event-day-card";
import type { EventDay } from "@/lib/types";

interface EventDayListProps {
    eventDays: EventDay[];
}

// Verifica che l'esportazione sia corretta
export default function EventDayList({ eventDays }: EventDayListProps) {
    if (!eventDays || eventDays.length === 0) {
        return (
            <EmptyState
                title="Nessun evento trovato"
                description="Inizia creando il tuo primo evento di boxe"
                actionText="Crea Evento"
                actionLink="/events/new"
                icon={<Calendar className="w-12 h-12" />}
            />
        );
    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {eventDays.map((eventDay) => (
                <EventDayCard key={eventDay.id} eventDay={eventDay} />
            ))}
        </div>
    );
}

// Aggiungiamo anche un'esportazione con nome per supportare più modi di importazione
export { EventDayList };