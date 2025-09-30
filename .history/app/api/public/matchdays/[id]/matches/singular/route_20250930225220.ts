import { NextResponse } from "next/server"
import { db } from "@/lib/db"
import { generateOneLineRecord } from "@/lib/record-utils"

export async function GET(request: Request, { params }: { params: { id: string } }) {
  try {
    const matchDay = await db.matchDay.findUnique({
      where: { id: params.id },
      include: {
        matches: true,
      },
    })

    if (!matchDay) {
      return NextResponse.json({ error: "Match day not found" }, { status: 404 })
    }

    // Format matches for Singular.Live
    const matchesObject: Record<string, any> = {}

    matchDay.matches.forEach((match) => {
      matchesObject[match.name] = {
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
      }
    })

    // Return the formatted data with event details
    const response = `const CompetitionsLookupTable = ${JSON.stringify(
      {
        eventDetails: {
          date: matchDay.date,
          location: matchDay.location,
          broadcaster: matchDay.broadcaster,
        },
        matches: matchesObject,
      },
      null,
      2,
    )}`

    return new NextResponse(response, {
      headers: {
        "Content-Type": "application/javascript",
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Methods": "GET, OPTIONS",
        "Access-Control-Allow-Headers": "Content-Type",
      },
    })
  } catch (error) {
    console.error("Failed to fetch matches:", error)
    return NextResponse.json({ error: "Failed to fetch matches" }, { status: 500 })
  }
}

