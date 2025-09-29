"use client"

import { useState, useEffect } from "react"
import { format } from "date-fns"
import { it } from "date-fns/locale"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { BroadcasterLogo } from "@/components/broadcaster-logo"
import { EventDay, Match } from "@/lib/types"
import { MapPin, Users } from "lucide-react"

export default function ProductionPage() {
  const [eventDays, setEventDays] = useState<EventDay[]>([])
  const [currentTime, setCurrentTime] = useState(new Date())
  const [selectedEventDay, setSelectedEventDay] = useState<EventDay | null>(null)
  const [isLoading, setIsLoading] = useState(true)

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
            setSelectedEventDay(data[0]) // Select first event day by default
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
          // Keep current selection if it still exists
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

  if (isLoading) {
    return (
      <div className="h-screen bg-black flex items-center justify-center">
        <div className="text-white text-2xl">Caricamento...</div>
      </div>
    )
  }

  return (
    <div className="h-screen bg-black text-white flex flex-col overflow-hidden">
      {/* Header Ottimizzato per FullHD */}
      <div className="flex-shrink-0 px-10 pt-6 pb-10 border-b border-gray-800">
        <div className="flex justify-between items-center mb-4">
          <div className="flex items-center space-x-8">
            <div className="text-4xl font-bold">ArtiumVizSport</div>
            <div className="text-2xl">Boxing Manager</div>
          </div>
          
          <div className="text-right">
            <div className="text-3xl font-mono font-bold">
              {format(currentTime, "HH:mm:ss", { locale: it })}
            </div>
            <div className="text-lg text-gray-300">
              {format(currentTime, "EEEE d MMMM yyyy", { locale: it })}
            </div>
            <div className="text-sm text-gray-400">
              {Intl.DateTimeFormat().resolvedOptions().timeZone}
            </div>
          </div>
        </div>

        {/* Event Day Selector */}
        {eventDays.length > 0 && (
          <div className="flex space-x-4">
            {eventDays.map((eventDay) => (
              <button
                key={eventDay.id}
                onClick={() => setSelectedEventDay(eventDay)}
                className={`px-6 py-3 rounded-lg border-2 transition-all ${
                  selectedEventDay?.id === eventDay.id
                    ? "border-white bg-white text-black"
                    : "border-gray-600 hover:border-gray-400"
                }`}
              >
                <div className="font-semibold text-base">
                  {format(new Date(eventDay.date), "d MMM", { locale: it })}
                </div>
                <div className="text-sm">{eventDay.location}</div>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Selected Event Day Details - Fixed Height */}
      {selectedEventDay && (
        <div className="flex-shrink-0 px-8 py-4 border-b border-gray-800">
          <Card className="bg-gray-900 border-gray-700">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-6">
                  <BroadcasterLogo 
                    broadcasterName={selectedEventDay.broadcaster} 
                    size="lg" 
                  />
                  <div>
                    <CardTitle className="text-2xl text-white">
                      {format(new Date(selectedEventDay.date), "EEEE d MMMM yyyy", { locale: it })}
                    </CardTitle>
                    <div className="flex items-center space-x-6 mt-2 text-base text-gray-300">
                      <div className="flex items-center space-x-2">
                        <MapPin className="h-5 w-5" />
                        <span>{selectedEventDay.location}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Users className="h-5 w-5" />
                        <span>{selectedEventDay.matches?.length || 0} incontri</span>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="text-right">
                  <Badge variant="outline" className="text-base px-4 py-2 border-white text-white">
                    {selectedEventDay.broadcaster}
                  </Badge>
                </div>
              </div>
            </CardHeader>
          </Card>
        </div>
      )}

      {/* Matches Grid Ottimizzata per FullHD */}
      <div className="flex-1 overflow-hidden px-8 py-6">
        {selectedEventDay?.matches && selectedEventDay.matches.length > 0 ? (
          <div className="h-full grid grid-cols-4 gap-6 overflow-y-auto">
            {selectedEventDay.matches.map((match) => (
              <MatchCard key={match.id} match={match} />
            ))}
          </div>
        ) : selectedEventDay ? (
          <div className="h-full flex items-center justify-center">
            <div className="text-3xl text-gray-400">Nessun incontro programmato</div>
          </div>
        ) : (
          <div className="h-full flex items-center justify-center">
            <div className="text-3xl text-gray-400">Nessuna giornata di eventi disponibile</div>
          </div>
        )}
      </div>
    </div>
  )
}

function MatchCard({ match }: { match: Match }) {
  return (
    <Card className="bg-gray-900 border-gray-700 hover:border-gray-500 transition-colors h-fit">
      <CardHeader className="pb-3">
        <div className="flex justify-between items-start">
          <CardTitle className="text-xl text-white font-bold">{match.name}</CardTitle>
          <Badge variant="secondary" className="bg-blue-600 text-white text-sm px-3 py-1">
            {match.numeroRound} Round
          </Badge>
        </div>
        <div className="text-sm text-gray-400 mt-1">{match.tipoGara}</div>
        {match.nomeCampionato && (
          <div className="text-xs text-gray-500 mt-1">{match.nomeCampionato}</div>
        )}
      </CardHeader>
      
      <CardContent className="space-y-3">
        {/* Red Corner */}
        <div className="bg-red-900/20 border border-red-700 rounded-lg p-3">
          <div className="flex items-center justify-between mb-2">
            <div className="text-red-400 font-bold text-base">Red Corner</div>
            <div className="text-sm text-gray-400">
              {match.vittorieRedCorner}W-{match.sconfitteRedCorner}L-{match.pareggiRedCorner}D
            </div>
          </div>
          <div className="text-white text-xl font-bold">{match.nomeRedCorner}</div>
          {match.ringnameRedCorner && (
            <div className="text-red-300 text-sm mt-1">"{match.ringnameRedCorner}"</div>
          )}
          <div className="grid grid-cols-2 gap-2 mt-2 text-sm text-gray-300">
            <div className="bg-gray-800 rounded p-2">
              <div className="text-xs text-gray-400">Città</div>
              <div className="font-semibold">{match.cittaRedCorner}</div>
            </div>
            <div className="bg-gray-800 rounded p-2">
              <div className="text-xs text-gray-400">Nazionalità</div>
              <div className="font-semibold">{match.nazionalitaRedCorner}</div>
            </div>
            <div className="bg-gray-800 rounded p-2">
              <div className="text-xs text-gray-400">Età</div>
              <div className="font-semibold">{match.etàRedCorner}</div>
            </div>
            <div className="bg-gray-800 rounded p-2">
              <div className="text-xs text-gray-400">Peso</div>
              <div className="font-semibold">{match.pesoRedCorner}</div>
            </div>
            <div className="bg-gray-800 rounded p-2">
              <div className="text-xs text-gray-400">Altezza</div>
              <div className="font-semibold">{match.altezzaRedCorner}</div>
            </div>
            {match.guardiaRedCorner && (
              <div className="bg-gray-800 rounded p-2">
                <div className="text-xs text-gray-400">Guardia</div>
                <div className="font-semibold">{match.guardiaRedCorner}</div>
              </div>
            )}
          </div>
          {match.koRedCorner > 0 && (
            <div className="mt-2">
              <Badge variant="destructive" className="text-sm px-2 py-1">
                {match.koRedCorner} KO
              </Badge>
            </div>
          )}
        </div>

        {/* VS */}
        <div className="text-center">
          <div className="text-xl font-bold text-yellow-400">VS</div>
        </div>

        {/* Blue Corner */}
        <div className="bg-blue-900/20 border border-blue-700 rounded-lg p-3">
          <div className="flex items-center justify-between mb-2">
            <div className="text-blue-400 font-bold text-base">Blue Corner</div>
            <div className="text-sm text-gray-400">
              {match.vittorieBlueCorner}W-{match.sconfitteBlueCorner}L-{match.pareggiBlueCorner}D
            </div>
          </div>
          <div className="text-white text-xl font-bold">{match.nomeBlueCorner}</div>
          {match.ringnameBlueCorner && (
            <div className="text-blue-300 text-sm mt-1">"{match.ringnameBlueCorner}"</div>
          )}
          <div className="grid grid-cols-2 gap-2 mt-2 text-sm text-gray-300">
            <div className="bg-gray-800 rounded p-2">
              <div className="text-xs text-gray-400">Città</div>
              <div className="font-semibold">{match.cittaBlueCorner}</div>
            </div>
            <div className="bg-gray-800 rounded p-2">
              <div className="text-xs text-gray-400">Nazionalità</div>
              <div className="font-semibold">{match.nazionalitaBlueCorner}</div>
            </div>
            <div className="bg-gray-800 rounded p-2">
              <div className="text-xs text-gray-400">Età</div>
              <div className="font-semibold">{match.etàBlueCorner}</div>
            </div>
            <div className="bg-gray-800 rounded p-2">
              <div className="text-xs text-gray-400">Peso</div>
              <div className="font-semibold">{match.pesoBlueCorner}</div>
            </div>
            <div className="bg-gray-800 rounded p-2">
              <div className="text-xs text-gray-400">Altezza</div>
              <div className="font-semibold">{match.altezzaBlueCorner}</div>
            </div>
            {match.guardiaBlueCorner && (
              <div className="bg-gray-800 rounded p-2">
                <div className="text-xs text-gray-400">Guardia</div>
                <div className="font-semibold">{match.guardiaBlueCorner}</div>
              </div>
            )}
          </div>
          {match.koBlueCorner > 0 && (
            <div className="mt-2">
              <Badge variant="destructive" className="text-sm px-2 py-1">
                {match.koBlueCorner} KO
              </Badge>
            </div>
          )}
        </div>

        {/* Match Details */}
        <div className="bg-gray-800 rounded-lg p-3">
          <div className="text-sm text-gray-300">
            <div className="flex justify-between items-center">
              <span>Durata Round:</span>
              <span className="text-white font-semibold">{match.durataRound}</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}