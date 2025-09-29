"use client"

import { useState, useEffect } from "react"
import { format } from "date-fns"
import { it } from "date-fns/locale"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { BroadcasterLogo } from "@/components/broadcaster-logo"
import { EventDay, Match } from "@/lib/types"
import { MapPin, Users } from "lucide-react"

export default function FullscreenProductionPage() {
  const [eventDays, setEventDays] = useState<EventDay[]>([])
  const [currentTime, setCurrentTime] = useState(new Date())
  const [selectedEventDay, setSelectedEventDay] = useState<EventDay | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [currentMatchIndex, setCurrentMatchIndex] = useState(0)

  // Update time every second
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date())
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  // Fetch event days
  useEffect(() => {
    async function fetchEventDays() {
      try {
        const response = await fetch("/api/event-days")
        if (response.ok) {
          const data = await response.json()
          setEventDays(data)
          if (data.length > 0) {
            setSelectedEventDay(data[0])
            setCurrentMatchIndex(0)
          }
        }
      } catch (error) {
        console.error("Error fetching event days:", error)
      } finally {
        setIsLoading(false)
      }
    }

    fetchEventDays()
  }, [])

  // Auto-refresh data every 30 seconds
  useEffect(() => {
    const interval = setInterval(async () => {
      try {
        const response = await fetch("/api/event-days")
        if (response.ok) {
          const data = await response.json()
          setEventDays(data)
          if (selectedEventDay) {
            const updatedEventDay = data.find((ed: EventDay) => ed.id === selectedEventDay.id)
            if (updatedEventDay) {
              setSelectedEventDay(updatedEventDay)
            }
          }
        }
      } catch (error) {
        console.error("Error refreshing data:", error)
      }
    }, 30000)

    return () => clearInterval(interval)
  }, [selectedEventDay])

  // Auto-cycle through matches every 10 seconds
  useEffect(() => {
    if (selectedEventDay?.matches && selectedEventDay.matches.length > 1) {
      const interval = setInterval(() => {
        setCurrentMatchIndex((prev) => 
          prev + 1 >= selectedEventDay.matches.length ? 0 : prev + 1
        )
      }, 10000) // 10 seconds per match

      return () => clearInterval(interval)
    }
  }, [selectedEventDay])

  // Enter fullscreen on mount
  useEffect(() => {
    const enterFullscreen = async () => {
      try {
        if (document.documentElement.requestFullscreen) {
          await document.documentElement.requestFullscreen()
        }
      } catch (error) {
        console.log("Fullscreen not supported or denied")
      }
    }

    enterFullscreen()
  }, [])

  if (isLoading) {
    return (
      <div className="h-screen bg-black flex items-center justify-center">
        <div className="text-white text-4xl">Caricamento...</div>
      </div>
    )
  }

  const currentMatch = selectedEventDay?.matches?.[currentMatchIndex]

  return (
    <div className="h-screen bg-black text-white flex flex-col overflow-hidden">
      {/* Current Match Display - Full Height */}
      <div className="flex-1 overflow-hidden p-8">
        {currentMatch ? (
          <div className="h-full flex flex-col space-y-6">
            {/* Match Header with Event Info */}
            <div className="text-center flex-shrink-0">
              {/* Event Day Info */}
              {selectedEventDay && (
                <div className="mb-4 flex justify-center items-center space-x-4">
                  <BroadcasterLogo 
                    broadcasterName={selectedEventDay.broadcaster} 
                    size="md" 
                  />
                  <div className="text-sm text-gray-300">
                    {format(new Date(selectedEventDay.date), "EEEE d MMMM yyyy", { locale: it })} - {selectedEventDay.location}
                  </div>
                  <div className="text-sm font-mono text-gray-400">
                    {format(currentTime, "HH:mm:ss", { locale: it })}
                  </div>
                </div>
              )}
              
              {/* Match Info */}
              <div className="text-4xl font-bold text-white mb-2">{currentMatch.name}</div>
              <div className="text-xl text-gray-300 mb-1">{currentMatch.tipoGara}</div>
              {currentMatch.nomeCampionato && (
                <div className="text-sm text-gray-400 mb-3">{currentMatch.nomeCampionato}</div>
              )}
              <div className="flex justify-center space-x-4">
                <Badge variant="secondary" className="bg-blue-600 text-white text-base px-4 py-2">
                  {currentMatch.numeroRound} Round
                </Badge>
                <Badge variant="outline" className="text-base px-4 py-2 border-white text-white">
                  {currentMatch.durataRound}
                </Badge>
              </div>
            </div>

            {/* Match Content - Flexible */}
            <div className="flex-1 grid grid-cols-2 gap-6 min-h-0">
              {/* Red Corner */}
              <div className="bg-red-900/20 border-2 border-red-700 rounded-xl p-6 flex flex-col">
                <div className="text-center mb-4 flex-shrink-0">
                  <div className="text-red-400 font-bold text-2xl mb-2">Red Corner</div>
                  <div className="text-white text-3xl font-bold">{currentMatch.nomeRedCorner}</div>
                  {currentMatch.ringnameRedCorner && (
                    <div className="text-red-300 text-lg mt-1">"{currentMatch.ringnameRedCorner}"</div>
                  )}
                </div>
                
                <div className="flex-1 space-y-3">
                  <div className="bg-red-800/30 rounded-lg p-3 flex-shrink-0">
                    <div className="text-center text-xl font-bold text-white">
                      {currentMatch.vittorieRedCorner}W - {currentMatch.sconfitteRedCorner}L - {currentMatch.pareggiRedCorner}D
                    </div>
                    {currentMatch.koRedCorner > 0 && (
                      <div className="text-center mt-2">
                        <Badge variant="destructive" className="text-sm px-3 py-1">
                          {currentMatch.koRedCorner} KO
                        </Badge>
                      </div>
                    )}
                  </div>
                  
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div className="bg-gray-800 rounded-lg p-2">
                      <div className="text-gray-400 text-xs">Città</div>
                      <div className="text-white font-semibold">{currentMatch.cittaRedCorner}</div>
                    </div>
                    <div className="bg-gray-800 rounded-lg p-2">
                      <div className="text-gray-400 text-xs">Nazionalità</div>
                      <div className="text-white font-semibold">{currentMatch.nazionalitaRedCorner}</div>
                    </div>
                    <div className="bg-gray-800 rounded-lg p-2">
                      <div className="text-gray-400 text-xs">Età</div>
                      <div className="text-white font-semibold">{currentMatch.etàRedCorner}</div>
                    </div>
                    <div className="bg-gray-800 rounded-lg p-2">
                      <div className="text-gray-400 text-xs">Peso</div>
                      <div className="text-white font-semibold">{currentMatch.pesoRedCorner}</div>
                    </div>
                    <div className="bg-gray-800 rounded-lg p-2">
                      <div className="text-gray-400 text-xs">Altezza</div>
                      <div className="text-white font-semibold">{currentMatch.altezzaRedCorner}</div>
                    </div>
                    {currentMatch.guardiaRedCorner && (
                      <div className="bg-gray-800 rounded-lg p-2">
                        <div className="text-gray-400 text-xs">Guardia</div>
                        <div className="text-white font-semibold">{currentMatch.guardiaRedCorner}</div>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Blue Corner */}
              <div className="bg-blue-900/20 border-2 border-blue-700 rounded-xl p-6 flex flex-col">
                <div className="text-center mb-4 flex-shrink-0">
                  <div className="text-blue-400 font-bold text-2xl mb-2">Blue Corner</div>
                  <div className="text-white text-3xl font-bold">{currentMatch.nomeBlueCorner}</div>
                  {currentMatch.ringnameBlueCorner && (
                    <div className="text-blue-300 text-lg mt-1">"{currentMatch.ringnameBlueCorner}"</div>
                  )}
                </div>
                
                <div className="flex-1 space-y-3">
                  <div className="bg-blue-800/30 rounded-lg p-3 flex-shrink-0">
                    <div className="text-center text-xl font-bold text-white">
                      {currentMatch.vittorieBlueCorner}W - {currentMatch.sconfitteBlueCorner}L - {currentMatch.pareggiBlueCorner}D
                    </div>
                    {currentMatch.koBlueCorner > 0 && (
                      <div className="text-center mt-2">
                        <Badge variant="destructive" className="text-sm px-3 py-1">
                          {currentMatch.koBlueCorner} KO
                        </Badge>
                      </div>
                    )}
                  </div>
                  
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div className="bg-gray-800 rounded-lg p-2">
                      <div className="text-gray-400 text-xs">Città</div>
                      <div className="text-white font-semibold">{currentMatch.cittaBlueCorner}</div>
                    </div>
                    <div className="bg-gray-800 rounded-lg p-2">
                      <div className="text-gray-400 text-xs">Nazionalità</div>
                      <div className="text-white font-semibold">{currentMatch.nazionalitaBlueCorner}</div>
                    </div>
                    <div className="bg-gray-800 rounded-lg p-2">
                      <div className="text-gray-400 text-xs">Età</div>
                      <div className="text-white font-semibold">{currentMatch.etàBlueCorner}</div>
                    </div>
                    <div className="bg-gray-800 rounded-lg p-2">
                      <div className="text-gray-400 text-xs">Peso</div>
                      <div className="text-white font-semibold">{currentMatch.pesoBlueCorner}</div>
                    </div>
                    <div className="bg-gray-800 rounded-lg p-2">
                      <div className="text-gray-400 text-xs">Altezza</div>
                      <div className="text-white font-semibold">{currentMatch.altezzaBlueCorner}</div>
                    </div>
                    {currentMatch.guardiaBlueCorner && (
                      <div className="bg-gray-800 rounded-lg p-2">
                        <div className="text-gray-400 text-xs">Guardia</div>
                        <div className="text-white font-semibold">{currentMatch.guardiaBlueCorner}</div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Match Counter */}
            {selectedEventDay?.matches && selectedEventDay.matches.length > 1 && (
              <div className="text-center flex-shrink-0">
                <div className="text-sm text-gray-400">
                  Incontro {currentMatchIndex + 1} di {selectedEventDay.matches.length}
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="h-full flex items-center justify-center">
            <div className="text-2xl text-gray-400">Nessun incontro disponibile</div>
          </div>
        )}
      </div>
    </div>
  )
}