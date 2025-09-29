"use client"

import { useState, useEffect } from "react"
import { format } from "date-fns"
import { it } from "date-fns/locale"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { BroadcasterLogo } from "@/components/broadcaster-logo"
import { EventDay, Match } from "@/lib/types"
import { Clock, MapPin, Calendar, Users } from "lucide-react"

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
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-white text-2xl">Caricamento...</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-black text-white p-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex justify-between items-center mb-4">
          <div className="flex items-center space-x-6">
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
              Fuso orario: {Intl.DateTimeFormat().resolvedOptions().timeZone}
            </div>
          </div>
        </div>

        {/* Event Day Selector */}
        {eventDays.length > 0 && (
          <div className="flex space-x-4 mb-6">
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
                <div className="text-lg font-semibold">
                  {format(new Date(eventDay.date), "d MMM", { locale: it })}
                </div>
                <div className="text-sm">{eventDay.location}</div>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Selected Event Day Details */}
      {selectedEventDay && (
        <div className="mb-8">
          <Card className="bg-gray-900 border-gray-700">
            <CardHeader className="pb-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-6">
                  <BroadcasterLogo 
                    broadcasterName={selectedEventDay.broadcaster} 
                    size="lg" 
                  />
                  <div>
                    <CardTitle className="text-3xl text-white">
                      {format(new Date(selectedEventDay.date), "EEEE d MMMM yyyy", { locale: it })}
                    </CardTitle>
                    <div className="flex items-center space-x-4 mt-2 text-lg text-gray-300">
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
                  <Badge variant="outline" className="text-lg px-4 py-2 border-white text-white">
                    {selectedEventDay.broadcaster}
                  </Badge>
                </div>
              </div>
            </CardHeader>
          </Card>
        </div>
      )}

      {/* Matches Grid */}
      {selectedEventDay?.matches && selectedEventDay.matches.length > 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {selectedEventDay.matches.map((match) => (
            <MatchCard key={match.id} match={match} />
          ))}
        </div>
      )}

      {/* No matches message */}
      {selectedEventDay && (!selectedEventDay.matches || selectedEventDay.matches.length === 0) && (
        <div className="text-center py-16">
          <div className="text-2xl text-gray-400">Nessun incontro programmato</div>
        </div>
      )}

      {/* No event days message */}
      {eventDays.length === 0 && (
        <div className="text-center py-16">
          <div className="text-2xl text-gray-400">Nessuna giornata di eventi disponibile</div>
        </div>
      )}
    </div>
  )
}

function MatchCard({ match }: { match: Match }) {
  return (
    <Card className="bg-gray-900 border-gray-700 hover:border-gray-500 transition-colors">
      <CardHeader className="pb-3">
        <div className="flex justify-between items-start">
          <CardTitle className="text-xl text-white">{match.name}</CardTitle>
          <Badge variant="secondary" className="bg-blue-600 text-white">
            {match.numeroRound} Round
          </Badge>
        </div>
        <div className="text-sm text-gray-400">{match.tipoGara}</div>
        {match.nomeCampionato && (
          <div className="text-sm text-gray-500">{match.nomeCampionato}</div>
        )}
      </CardHeader>
      
      <CardContent className="space-y-4">
        {/* Red Corner */}
        <div className="bg-red-900/20 border border-red-700 rounded-lg p-4">
          <div className="flex items-center justify-between mb-2">
            <div className="text-red-400 font-semibold text-lg">Red Corner</div>
            <div className="text-sm text-gray-400">
              {match.vittorieRedCorner}W-{match.sconfitteRedCorner}L-{match.pareggiRedCorner}D
            </div>
          </div>
          <div className="text-white text-xl font-bold">{match.nomeRedCorner}</div>
          {match.ringnameRedCorner && (
            <div className="text-red-300 text-sm">"{match.ringnameRedCorner}"</div>
          )}
          <div className="grid grid-cols-2 gap-2 mt-2 text-sm text-gray-300">
            <div>{match.cittaRedCorner}</div>
            <div>{match.nazionalitaRedCorner}</div>
            <div>Età: {match.etàRedCorner}</div>
            <div>Peso: {match.pesoRedCorner}</div>
            <div>Altezza: {match.altezzaRedCorner}</div>
            {match.guardiaRedCorner && <div>Guardia: {match.guardiaRedCorner}</div>}
          </div>
          {match.koRedCorner > 0 && (
            <div className="mt-2">
              <Badge variant="destructive" className="text-xs">
                {match.koRedCorner} KO
              </Badge>
            </div>
          )}
        </div>

        {/* VS */}
        <div className="text-center">
          <div className="text-2xl font-bold text-yellow-400">VS</div>
        </div>

        {/* Blue Corner */}
        <div className="bg-blue-900/20 border border-blue-700 rounded-lg p-4">
          <div className="flex items-center justify-between mb-2">
            <div className="text-blue-400 font-semibold text-lg">Blue Corner</div>
            <div className="text-sm text-gray-400">
              {match.vittorieBlueCorner}W-{match.sconfitteBlueCorner}L-{match.pareggiBlueCorner}D
            </div>
          </div>
          <div className="text-white text-xl font-bold">{match.nomeBlueCorner}</div>
          {match.ringnameBlueCorner && (
            <div className="text-blue-300 text-sm">"{match.ringnameBlueCorner}"</div>
          )}
          <div className="grid grid-cols-2 gap-2 mt-2 text-sm text-gray-300">
            <div>{match.cittaBlueCorner}</div>
            <div>{match.nazionalitaBlueCorner}</div>
            <div>Età: {match.etàBlueCorner}</div>
            <div>Peso: {match.pesoBlueCorner}</div>
            <div>Altezza: {match.altezzaBlueCorner}</div>
            {match.guardiaBlueCorner && <div>Guardia: {match.guardiaBlueCorner}</div>}
          </div>
          {match.koBlueCorner > 0 && (
            <div className="mt-2">
              <Badge variant="destructive" className="text-xs">
                {match.koBlueCorner} KO
              </Badge>
            </div>
          )}
        </div>

        {/* Match Details */}
        <div className="bg-gray-800 rounded-lg p-3 mt-4">
          <div className="text-sm text-gray-300">
            <div className="flex justify-between">
              <span>Durata Round:</span>
              <span className="text-white">{match.durataRound}</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
