import { getBroadcasterByName } from "@/lib/broadcasters"

interface BroadcasterLogoOptimizedProps {
  broadcasterName: string
  className?: string
  size?: "sm" | "md" | "lg"
}

export function BroadcasterLogoOptimized({ 
  broadcasterName, 
  className = "", 
  size = "md" 
}: BroadcasterLogoOptimizedProps) {
  const broadcaster = getBroadcasterByName(broadcasterName)
  
  if (!broadcaster) {
    return (
      <div className={`bg-gray-200 rounded flex items-center justify-center ${className}`}>
        <span className="text-gray-500 text-xs">N/A</span>
      </div>
    )
  }

  const sizeClasses = {
    sm: "w-24 h-8",
    md: "w-32 h-10", 
    lg: "w-48 h-16"
  }

  // Ottimizza il logo per il broadcaster specifico
  const getOptimizedLogo = (logo: string, broadcasterId: string) => {
    switch (broadcasterId) {
      case "dazn":
        // DAZN ha un aspect ratio più largo
        return logo.replace('viewBox="0 0 674.3 200"', 'viewBox="0 0 674.3 200" preserveAspectRatio="xMidYMid meet"')
      case "rai-sport":
        // Rai Sport ha un aspect ratio quadrato
        return logo.replace('viewBox="0 0 1251.777 1000"', 'viewBox="0 0 1251.777 1000" preserveAspectRatio="xMidYMid meet"')
      case "sky-sport":
        // Sky Sport ha un aspect ratio molto largo
        return logo.replace('viewBox="0 0 2114.8 500"', 'viewBox="0 0 2114.8 500" preserveAspectRatio="xMidYMid meet"')
      default:
        return logo
    }
  }

  return (
    <div 
      className={`${sizeClasses[size]} ${className} flex-shrink-0`}
      dangerouslySetInnerHTML={{ __html: getOptimizedLogo(broadcaster.logo, broadcaster.id) }}
    />
  )
}
