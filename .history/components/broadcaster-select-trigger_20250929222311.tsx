import { getBroadcasterByName } from "@/lib/broadcasters"

interface BroadcasterSelectTriggerProps {
  value?: string
  placeholder?: string
}

export function BroadcasterSelectTrigger({ value, placeholder = "Seleziona broadcaster" }: BroadcasterSelectTriggerProps) {
  const broadcaster = value ? getBroadcasterByName(value) : null

  return (
    <div className="flex items-center gap-3">
      {broadcaster ? (
        <>
          <div 
            className="w-10 h-6 flex-shrink-0 rounded overflow-hidden"
            dangerouslySetInnerHTML={{ __html: broadcaster.logo }}
          />
          <span>{broadcaster.name}</span>
        </>
      ) : (
        <span className="text-muted-foreground">{placeholder}</span>
      )}
    </div>
  )
}
