import { getBroadcasterByName } from "@/lib/broadcasters"

interface BroadcasterLogoProps {
  broadcasterName: string
  className?: string
  size?: "sm" | "md" | "lg"
}

export function BroadcasterLogo({ 
  broadcasterName, 
  className = "", 
  size = "md" 
}: BroadcasterLogoProps) {
  const broadcaster = getBroadcasterByName(broadcasterName)
  
  if (!broadcaster) {
    return (
      <div className={`bg-gray-200 rounded flex items-center justify-center ${className}`}>
        <span className="text-gray-500 text-xs">N/A</span>
      </div>
    )
  }

  const sizeClasses = {
    sm: "w-12 h-6",
    md: "w-16 h-8", 
    lg: "w-24 h-12"
  }

  return (
    <div 
      className={`${sizeClasses[size]} ${className}`}
      dangerouslySetInnerHTML={{ __html: broadcaster.logo }}
    />
  )
}
