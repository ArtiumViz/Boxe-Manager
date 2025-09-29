import { broadcasters } from "@/lib/broadcasters"
import { BroadcasterLogo } from "@/components/broadcaster-logo"
import { EventDayHeader } from "@/components/event-day-header"

export default function TestBroadcastersPage() {
  return (
    <div className="container mx-auto py-10 px-4">
      <h1 className="text-3xl font-bold mb-8">Test Loghi Broadcaster</h1>
      
      <div className="space-y-8">
        <div>
          <h2 className="text-xl font-semibold mb-4">Dimensioni Small (24x8)</h2>
          <div className="flex gap-6 items-center">
            {broadcasters.map((broadcaster) => (
              <div key={broadcaster.id} className="text-center">
                <BroadcasterLogo 
                  broadcasterName={broadcaster.name} 
                  size="sm"
                  className="mb-2"
                />
                <p className="text-sm text-muted-foreground">{broadcaster.name}</p>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-4">Dimensioni Medium (32x10)</h2>
          <div className="flex gap-6 items-center">
            {broadcasters.map((broadcaster) => (
              <div key={broadcaster.id} className="text-center">
                <BroadcasterLogo 
                  broadcasterName={broadcaster.name} 
                  size="md"
                  className="mb-2"
                />
                <p className="text-sm text-muted-foreground">{broadcaster.name}</p>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-4">Dimensioni Large (48x16)</h2>
          <div className="flex gap-6 items-center">
            {broadcasters.map((broadcaster) => (
              <div key={broadcaster.id} className="text-center">
                <BroadcasterLogo 
                  broadcasterName={broadcaster.name} 
                  size="lg"
                  className="mb-2"
                />
                <p className="text-sm text-muted-foreground">{broadcaster.name}</p>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-4">Test Fallback</h2>
          <div className="flex gap-4 items-center">
            <BroadcasterLogo 
              broadcasterName="Broadcaster Inesistente" 
              size="md"
              className="mb-2"
            />
            <p className="text-sm text-muted-foreground">Broadcaster Inesistente (Fallback)</p>
          </div>
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-4">Test EventDayHeader</h2>
          <div className="space-y-4">
            {broadcasters.map((broadcaster) => (
              <div key={broadcaster.id} className="border rounded-lg p-4">
                <EventDayHeader 
                  eventDay={{
                    id: "test",
                    date: new Date(),
                    location: "PalaSport Roma",
                    broadcaster: broadcaster.name
                  }}
                  size="md"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
