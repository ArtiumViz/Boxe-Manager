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
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-white text-4xl">Caricamento...</div>
      </div>
    )
  }

  const currentMatch = selectedEventDay?.matches?.[currentMatchIndex]

  return (
    <div className="min-h-screen bg-black text-white p-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center space-x-8">
            <div className="text-5xl font-bold">ArtiumVizSport</div>
            <div className="text-3xl">Boxing Manager</div>
          </div>
          
          <div className="text-right">
            <div className="text-4xl font-mono font-bold">
              {format(currentTime, "HH:mm:ss", { locale: it })}
            </div>
            <div className="text-xl text-gray-300">
              {format(currentTime, "EEEE d MMMM yyyy", { locale: it })}
            </div>
            <div className="text-sm text-gray-400">
              {Intl.DateTimeFormat().resolvedOptions().timeZone}
            </div>
          </div>
        </div>

        {/* Event Day Info */}
        {selectedEventDay && (
          <div className="flex items-center justify-between bg-gray-900 rounded-lg p-6">
            <div className="flex items-center space-x-8">
              <BroadcasterLogo 
                broadcasterName={selectedEventDay.broadcaster} 
                size="lg" 
              />
              <div>
                <div className="text-3xl font-bold text-white">
                  {format(new Date(selectedEventDay.date), "EEEE d MMMM yyyy", { locale: it })}
                </div>
                <div className="flex items-center space-x-6 mt-2 text-lg text-gray-300">
                  <div className="flex items-center space-x-2">
                    <MapPin className="h-6 w-6" />
                    <span>{selectedEventDay.location}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Users className="h-6 w-6" />
                    <span>{selectedEventDay.matches?.length || 0} incontri</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="text-right">
              <Badge variant="outline" className="text-xl px-6 py-3 border-white text-white">
                {selectedEventDay.broadcaster}
              </Badge>
            </div>
          </div>
        )}
      </div>

      {/* Current Match Display */}
      {currentMatch ? (
        <div className="space-y-8">
          {/* Match Header */}
          <div className="text-center">
            <div className="text-4xl font-bold text-white mb-2">{currentMatch.name}</div>
            <div className="text-xl text-gray-300 mb-1">{currentMatch.tipoGara}</div>
            {currentMatch.nomeCampionato && (
              <div className="text-lg text-gray-400">{currentMatch.nomeCampionato}</div>
            )}
            <div className="flex justify-center space-x-4 mt-4">
              <Badge variant="secondary" className="bg-blue-600 text-white text-lg px-4 py-2">
                {currentMatch.numeroRound} Round
              </Badge>
              <Badge variant="outline" className="text-lg px-4 py-2 border-white text-white">
                {currentMatch.durataRound}
              </Badge>
            </div>
          </div>

          {/* Match Content */}
          <div className="grid grid-cols-2 gap-8">
            {/* Red Corner */}
            <div className="bg-red-900/20 border-2 border-red-700 rounded-xl p-8">
              <div className="text-center mb-6">
                <div className="text-red-400 font-bold text-3xl mb-2">Red Corner</div>
                <div className="text-white text-4xl font-bold">{currentMatch.nomeRedCorner}</div>
                {currentMatch.ringnameRedCorner && (
                  <div className="text-red-300 text-xl mt-2">"{currentMatch.ringnameRedCorner}"</div>
                )}
              </div>
              
              <div className="space-y-4">
                <div className="bg-red-800/30 rounded-lg p-4">
                  <div className="text-center text-2xl font-bold text-white">
                    {currentMatch.vittorieRedCorner}W - {currentMatch.sconfitteRedCorner}L - {currentMatch.pareggiRedCorner}D
                  </div>
                  {currentMatch.koRedCorner > 0 && (
                    <div className="text-center mt-2">
                      <Badge variant="destructive" className="text-lg px-4 py-2">
                        {currentMatch.koRedCorner} KO
                      </Badge>
                    </div>
                  )}
                </div>
                
                <div className="grid grid-cols-2 gap-4 text-lg">
                  <div className="bg-gray-800 rounded-lg p-3">
                    <div className="text-gray-400 text-sm">Città</div>
                    <div className="text-white font-semibold">{currentMatch.cittaRedCorner}</div>
                  </div>
                  <div className="bg-gray-800 rounded-lg p-3">
                    <div className="text-gray-400 text-sm">Nazionalità</div>
                    <div className="text-white font-semibold">{currentMatch.nazionalitaRedCorner}</div>
                  </div>
                  <div className="bg-gray-800 rounded-lg p-3">
                    <div className="text-gray-400 text-sm">Età</div>
                    <div className="text-white font-semibold">{currentMatch.etàRedCorner}</div>
                  </div>
                  <div className="bg-gray-800 rounded-lg p-3">
                    <div className="text-gray-400 text-sm">Peso</div>
                    <div className="text-white font-semibold">{currentMatch.pesoRedCorner}</div>
                  </div>
                  <div className="bg-gray-800 rounded-lg p-3">
                    <div className="text-gray-400 text-sm">Altezza</div>
                    <div className="text-white font-semibold">{currentMatch.altezzaRedCorner}</div>
                  </div>
                  {currentMatch.guardiaRedCorner && (
                    <div className="bg-gray-800 rounded-lg p-3">
                      <div className="text-gray-400 text-sm">Guardia</div>
                      <div className="text-white font-semibold">{currentMatch.guardiaRedCorner}</div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Blue Corner */}
            <div className="bg-blue-900/20 border-2 border-blue-700 rounded-xl p-8">
              <div className="text-center mb-6">
                <div className="text-blue-400 font-bold text-3xl mb-2">Blue Corner</div>
                <div className="text-white text-4xl font-bold">{currentMatch.nomeBlueCorner}</div>
                {currentMatch.ringnameBlueCorner && (
                  <div className="text-blue-300 text-xl mt-2">"{currentMatch.ringnameBlueCorner}"</div>
                )}
              </div>
              
              <div className="space-y-4">
                <div className="bg-blue-800/30 rounded-lg p-4">
                  <div className="text-center text-2xl font-bold text-white">
                    {currentMatch.vittorieBlueCorner}W - {currentMatch.sconfitteBlueCorner}L - {currentMatch.pareggiBlueCorner}D
                  </div>
                  {currentMatch.koBlueCorner > 0 && (
                    <div className="text-center mt-2">
                      <Badge variant="destructive" className="text-lg px-4 py-2">
                        {currentMatch.koBlueCorner} KO
                      </Badge>
                    </div>
                  )}
                </div>
                
                <div className="grid grid-cols-2 gap-4 text-lg">
                  <div className="bg-gray-800 rounded-lg p-3">
                    <div className="text-gray-400 text-sm">Città</div>
                    <div className="text-white font-semibold">{currentMatch.cittaBlueCorner}</div>
                  </div>
                  <div className="bg-gray-800 rounded-lg p-3">
                    <div className="text-gray-400 text-sm">Nazionalità</div>
                    <div className="text-white font-semibold">{currentMatch.nazionalitaBlueCorner}</div>
                  </div>
                  <div className="bg-gray-800 rounded-lg p-3">
                    <div className="text-gray-400 text-sm">Età</div>
                    <div className="text-white font-semibold">{currentMatch.etàBlueCorner}</div>
                  </div>
                  <div className="bg-gray-800 rounded-lg p-3">
                    <div className="text-gray-400 text-sm">Peso</div>
                    <div className="text-white font-semibold">{currentMatch.pesoBlueCorner}</div>
                  </div>
                  <div className="bg-gray-800 rounded-lg p-3">
                    <div className="text-gray-400 text-sm">Altezza</div>
                    <div className="text-white font-semibold">{currentMatch.altezzaBlueCorner}</div>
                  </div>
                  {currentMatch.guardiaBlueCorner && (
                    <div className="bg-gray-800 rounded-lg p-3">
                      <div className="text-gray-400 text-sm">Guardia</div>
                      <div className="text-white font-semibold">{currentMatch.guardiaBlueCorner}</div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Match Counter */}
          {selectedEventDay?.matches && selectedEventDay.matches.length > 1 && (
            <div className="text-center">
              <div className="text-lg text-gray-400">
                Incontro {currentMatchIndex + 1} di {selectedEventDay.matches.length}
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="text-center py-16">
          <div className="text-3xl text-gray-400">Nessun incontro disponibile</div>
        </div>
      )}
    </div>
  )
}
