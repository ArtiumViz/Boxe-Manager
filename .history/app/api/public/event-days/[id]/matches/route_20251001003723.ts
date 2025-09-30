import { NextResponse } from "next/server"
import { db } from "@/lib/db"
import { headers } from "next/headers"
import { generateOneLineRecord } from "@/lib/record-utils"

// Helper function per gestire i placeholder
const getPlaceholderValue = (value: string | number | null | undefined): string => {
    if (value === null || value === undefined || value === "") {
        return "-"
    }
    return String(value)
}

export async function GET(request: Request, { params }: { params: { id: string } }) {
  try {
    // Get query parameters
    const { searchParams } = new URL(request.url)
    const format = searchParams.get("format")
    // First try to find by ID
    let eventDay = await db.eventDay.findUnique({
      where: { id: params.id },
      include: {
        matches: true,
      },
    })

    // If not found by ID, try to find by slug (broadcaster-date)
    if (!eventDay) {
      const [broadcaster, dateStr] = params.id.split("-")
      if (broadcaster && dateStr) {
        const date = new Date(dateStr)
        eventDay = await db.eventDay.findFirst({
          where: {
            AND: [
              { broadcaster: broadcaster.toUpperCase() },
              {
                date: {
                  gte: date,
                  lt: new Date(new Date(date).setDate(date.getDate() + 1)),
                },
              },
            ],
          },
          include: {
            matches: true,
          },
        })
      }
    }

    if (!eventDay) {
      return NextResponse.json({ error: "Event day not found" }, { status: 404 })
    }

    // Get base URL from request headers
    const headersList = headers()
    const host = headersList.get("host") || ""
    const protocol = process.env.NODE_ENV === "production" ? "https" : "http"
    const baseUrl = `${protocol}://${host}`

    // Format matches for response
    const matchesObject = eventDay.matches.reduce(
        (acc, match) => {
          acc[match.name] = {
            // Campi aggiuntivi richiesti
            id: match.id,
            name: match.name,
            time: match.time,
            category: match.category,
            event: {
              date: eventDay.date,
              location: eventDay.location,
              broadcaster: eventDay.broadcaster,
            },
            // Timestamp per forzare refresh
            _timestamp: new Date().toISOString(),
            // Struttura identica a format=singular
            tipoGara: match.tipoGara,
            nomeCampionato: match.nomeCampionato,
            numeroRound: match.numeroRound,
            durataRound: match.durataRound,
            // Red Corner
            nomeRedCorner: match.nomeRedCorner,
            ringnameRedCorner: match.ringnameRedCorner,
            recordRedCorner: match.recordRedCorner,
            oneLineRecordRedCorner: generateOneLineRecord(
              match.vittorieRedCorner,
              match.sconfitteRedCorner,
              match.pareggiRedCorner,
              match.koRedCorner
            ),
            vittorieRedCorner: match.vittorieRedCorner,
            sconfitteRedCorner: match.sconfitteRedCorner,
            pareggiRedCorner: match.pareggiRedCorner,
            koRedCorner: match.koRedCorner,
            cittaRedCorner: match.cittaRedCorner,
            nazionalitaRedCorner: match.nazionalitaRedCorner,
            svgRedCorner: match.svgRedCorner,
            etàRedCorner: match.etàRedCorner,
            pesoRedCorner: match.pesoRedCorner,
            altezzaRedCorner: match.altezzaRedCorner,
            guardiaRedCorner: match.guardiaRedCorner,
            fotoRedCorner: match.fotoRedCorner ? `${baseUrl}/api/public/images/${match.name}/RedCorner` : "",
            // Blue Corner
            nomeBlueCorner: match.nomeBlueCorner,
            ringnameBlueCorner: match.ringnameBlueCorner,
            recordBlueCorner: match.recordBlueCorner,
            oneLineRecordBlueCorner: generateOneLineRecord(
              match.vittorieBlueCorner,
              match.sconfitteBlueCorner,
              match.pareggiBlueCorner,
              match.koBlueCorner
            ),
            vittorieBlueCorner: match.vittorieBlueCorner,
            sconfitteBlueCorner: match.sconfitteBlueCorner,
            pareggiBlueCorner: match.pareggiBlueCorner,
            koBlueCorner: match.koBlueCorner,
            cittaBlueCorner: match.cittaBlueCorner,
            nazionalitaBlueCorner: match.nazionalitaBlueCorner,
            svgBlueCorner: match.svgBlueCorner,
            etàBlueCorner: match.etàBlueCorner,
            pesoBlueCorner: match.pesoBlueCorner,
            altezzaBlueCorner: match.altezzaBlueCorner,
            guardiaBlueCorner: match.guardiaBlueCorner,
            fotoBlueCorner: match.fotoBlueCorner ? `${baseUrl}/api/public/images/${match.name}/BlueCorner` : "",
          }
          return acc
        },
        {} as Record<string, any>,
    )

    // Return regular JSON
    return NextResponse.json(matchesObject, {
      headers: {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*",
      },
    })
  } catch (error) {
    console.error("Failed to fetch matches:", error)
    return NextResponse.json({ error: "Failed to fetch matches" }, { status: 500 })
  }
}

