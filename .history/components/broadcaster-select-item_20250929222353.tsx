import { Broadcaster } from "@/lib/broadcasters"

interface BroadcasterSelectItemProps {
  broadcaster: Broadcaster
}

export function BroadcasterSelectItem({ broadcaster }: BroadcasterSelectItemProps) {
  return (
    <div className="flex items-center gap-3 py-2">
      <div 
        className="w-12 h-8 flex-shrink-0 rounded overflow-hidden"
        dangerouslySetInnerHTML={{ __html: broadcaster.logo }}
      />
      <span className="font-medium">{broadcaster.name}</span>
    </div>
  )
}
