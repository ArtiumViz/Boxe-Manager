import { NextResponse } from "next/server"
import { headers } from "next/headers"
import { db } from "@/lib/db"
import { generateOneLineRecord } from "@/lib/record-utils"

export async function GET(request: Request) {
  try {
    // Ottieni tutti gli eventi del giorno corrente
    const today = new Date()
    today.setHours(0, 0, 0, 0)

    const eventDays = await db.eventDay.findMany({
      where: {
        date: {
          gte: today,
        },
      },
      include: {
        matches: true,
      },
      orderBy: {
        date: "asc",
      },
    })

    if (!eventDays || eventDays.length === 0) {
      return NextResponse.json({ error: "No events found" }, { status: 404 })
    }

    // Ottieni il base URL per i percorsi delle immagini
    const headersList = headers()
    const host = headersList.get("host") || ""
    const protocol = process.env.NODE_ENV === "production" ? "https" : "http"
    const baseUrl = `${protocol}://${host}`

    // Crea un oggetto con i match come chiavi
    const matchesData: Record<string, any> = {}

    eventDays.forEach((eventDay) => {
      eventDay.matches.forEach((match) => {
        matchesData[match.name] = {
          // Dati base del match
          id: match.id,
          name: match.name,
          tipoGara: match.tipoGara,
          nomeCampionato: match.nomeCampionato,
          numeroRound: match.numeroRound,
          durataRound: match.durataRound,
          time: match.time,
          category: match.category,
          event: {
            date: eventDay.date,
            location: eventDay.location,
            broadcaster: eventDay.broadcaster,
          },
          // Dati Red Corner (formato originale per compatibilità)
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
          fotoRedCorner: match.fotoRedCorner,
          // Dati Blue Corner (formato originale per compatibilità)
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
          fotoBlueCorner: match.fotoBlueCorner,
        }
      })
    })

    // Restituisci i dati nel formato JSON per test
    return NextResponse.json({
      message: "Test data structure for Singular.live data stream",
      data: matchesData,
      sampleMatch: Object.keys(matchesData).length > 0 ? matchesData[Object.keys(matchesData)[0]] : null
    }, {
      headers: {
        "Cache-Control": "s-maxage=10, stale-while-revalidate=59",
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Methods": "GET, OPTIONS",
      },
    })
  } catch (error) {
    console.error("Error in test endpoint:", error)
    return NextResponse.json(
      {
        error: "Internal server error",
        details: error instanceof Error ? error.message : "Unknown error"
      },
      {
        status: 500,
        headers: {
          "Access-Control-Allow-Origin": "*",
          "Access-Control-Allow-Methods": "GET, OPTIONS",
        },
      },
    )
  }
}

// Handle OPTIONS requests for CORS
export async function OPTIONS() {
  return new NextResponse(null, {
    headers: {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type, Authorization",
    },
  })
}
