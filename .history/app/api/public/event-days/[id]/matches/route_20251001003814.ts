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
            time: getPlaceholderValue(match.time),
            category: getPlaceholderValue(match.category),
            event: {
              date: eventDay.date,
              location: getPlaceholderValue(eventDay.location),
              broadcaster: getPlaceholderValue(eventDay.broadcaster),
            },
            // Timestamp per forzare refresh
            _timestamp: new Date().toISOString(),
            // Struttura identica a format=singular
            tipoGara: getPlaceholderValue(match.tipoGara),
            nomeCampionato: getPlaceholderValue(match.nomeCampionato),
            numeroRound: match.numeroRound || 0,
            durataRound: getPlaceholderValue(match.durataRound),
            // Red Corner
            nomeRedCorner: getPlaceholderValue(match.nomeRedCorner),
            ringnameRedCorner: getPlaceholderValue(match.ringnameRedCorner),
            recordRedCorner: getPlaceholderValue(match.recordRedCorner),
            oneLineRecordRedCorner: getPlaceholderValue(generateOneLineRecord(
              match.vittorieRedCorner,
              match.sconfitteRedCorner,
              match.pareggiRedCorner,
              match.koRedCorner
            )),
            vittorieRedCorner: match.vittorieRedCorner || 0,
            sconfitteRedCorner: match.sconfitteRedCorner || 0,
            pareggiRedCorner: match.pareggiRedCorner || 0,
            koRedCorner: match.koRedCorner || 0,
            cittaRedCorner: getPlaceholderValue(match.cittaRedCorner),
            nazionalitaRedCorner: getPlaceholderValue(match.nazionalitaRedCorner),
            svgRedCorner: getPlaceholderValue(match.svgRedCorner),
            etàRedCorner: getPlaceholderValue(match.etàRedCorner),
            pesoRedCorner: getPlaceholderValue(match.pesoRedCorner),
            altezzaRedCorner: getPlaceholderValue(match.altezzaRedCorner),
            guardiaRedCorner: getPlaceholderValue(match.guardiaRedCorner),
            fotoRedCorner: match.fotoRedCorner ? `${baseUrl}/api/public/images/${match.name}/RedCorner` : "-",
            // Blue Corner
            nomeBlueCorner: getPlaceholderValue(match.nomeBlueCorner),
            ringnameBlueCorner: getPlaceholderValue(match.ringnameBlueCorner),
            recordBlueCorner: getPlaceholderValue(match.recordBlueCorner),
            oneLineRecordBlueCorner: getPlaceholderValue(generateOneLineRecord(
              match.vittorieBlueCorner,
              match.sconfitteBlueCorner,
              match.pareggiBlueCorner,
              match.koBlueCorner
            )),
            vittorieBlueCorner: match.vittorieBlueCorner || 0,
            sconfitteBlueCorner: match.sconfitteBlueCorner || 0,
            pareggiBlueCorner: match.pareggiBlueCorner || 0,
            koBlueCorner: match.koBlueCorner || 0,
            cittaBlueCorner: getPlaceholderValue(match.cittaBlueCorner),
            nazionalitaBlueCorner: getPlaceholderValue(match.nazionalitaBlueCorner),
            svgBlueCorner: getPlaceholderValue(match.svgBlueCorner),
            etàBlueCorner: getPlaceholderValue(match.etàBlueCorner),
            pesoBlueCorner: getPlaceholderValue(match.pesoBlueCorner),
            altezzaBlueCorner: getPlaceholderValue(match.altezzaBlueCorner),
            guardiaBlueCorner: getPlaceholderValue(match.guardiaBlueCorner),
            fotoBlueCorner: match.fotoBlueCorner ? `${baseUrl}/api/public/images/${match.name}/BlueCorner` : "-",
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

