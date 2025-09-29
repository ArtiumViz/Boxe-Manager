import { format } from "date-fns"
import { it } from "date-fns/locale"
import { BroadcasterLogo } from "@/components/broadcaster-logo"

interface EventDayHeaderProps {
  eventDay: {
    id: string
    date: Date | string
    location: string
    broadcaster: string
  }
  showLogo?: boolean
  size?: "sm" | "md" | "lg"
}

export function EventDayHeader({ 
  eventDay, 
  showLogo = true, 
  size = "lg" 
}: EventDayHeaderProps) {
  return (
    <div className="flex items-center gap-6">
      {showLogo && (
        <BroadcasterLogo 
          broadcasterName={eventDay.broadcaster} 
          size={size}
          className="rounded-lg overflow-hidden flex-shrink-0"
        />
      )}
      <div className="min-w-0 flex-1">
        <h1 className="text-3xl font-bold tracking-tight">
          {format(new Date(eventDay.date), "EEEE d MMMM yyyy", { locale: it })}
        </h1>
        <p className="text-muted-foreground mt-1">
          {eventDay.location} • {eventDay.broadcaster}
        </p>
      </div>
    </div>
  )
}
