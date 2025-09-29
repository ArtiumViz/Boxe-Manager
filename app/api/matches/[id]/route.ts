import { NextResponse } from "next/server"
import { db } from "@/lib/db"
import { getCurrentUser } from "@/lib/auth-server"

export async function GET(request: Request, { params }: { params: { id: string } }) {
  try {
    const match = await db.match.findUnique({
      where: { id: params.id },
      include: {
        eventDay: true,
      },
    })

    if (!match) {
      return NextResponse.json({ error: "Match not found" }, { status: 404 })
    }

    return NextResponse.json(match)
  } catch (error) {
    console.error(`Failed to fetch match with ID ${params.id}:`, error)
    return NextResponse.json({ error: "Failed to fetch match" }, { status: 500 })
  }
}

export async function PUT(request: Request, { params }: { params: { id: string } }) {
  try {
    // Check authentication
    const currentUser = await getCurrentUser()
    if (!currentUser) {
      return NextResponse.json({ error: "Non autorizzato" }, { status: 401 })
    }

    const data = await request.json()

    // Verify the event day exists if it's being updated
    if (data.eventDayId) {
      const eventDay = await db.eventDay.findUnique({
        where: { id: data.eventDayId },
      })

      if (!eventDay) {
        return NextResponse.json({ error: "Giornata non trovata" }, { status: 404 })
      }
    }

    const match = await db.match.update({
      where: { id: params.id },
      data: {
        eventDayId: data.eventDayId,
        name: data.name,
        tipoGara: data.tipoGara,
        nomeCampionato: data.nomeCampionato || "",
        numeroRound: data.numeroRound || 0,
        durataRound: data.durataRound || "",
        // Red Corner
        nomeRedCorner: data.nomeRedCorner,
        ringnameRedCorner: data.ringnameRedCorner || "",
        recordRedCorner: data.recordRedCorner,
        vittorieRedCorner: data.vittorieRedCorner || 0,
        sconfitteRedCorner: data.sconfitteRedCorner || 0,
        pareggiRedCorner: data.pareggiRedCorner || 0,
        koRedCorner: data.koRedCorner || 0,
        cittaRedCorner: data.cittaRedCorner,
        nazionalitaRedCorner: data.nazionalitaRedCorner,
        svgRedCorner: data.svgRedCorner || `https://flagcdn.com/w40/${data.nazionalitaRedCorner.substring(0, 2).toLowerCase()}.png`,
        etàRedCorner: data.etàRedCorner,
        pesoRedCorner: data.pesoRedCorner,
        altezzaRedCorner: data.altezzaRedCorner,
        guardiaRedCorner: data.guardiaRedCorner || "",
        fotoRedCorner: data.fotoRedCorner || "",
        // Blue Corner
        nomeBlueCorner: data.nomeBlueCorner,
        ringnameBlueCorner: data.ringnameBlueCorner || "",
        recordBlueCorner: data.recordBlueCorner,
        vittorieBlueCorner: data.vittorieBlueCorner || 0,
        sconfitteBlueCorner: data.sconfitteBlueCorner || 0,
        pareggiBlueCorner: data.pareggiBlueCorner || 0,
        koBlueCorner: data.koBlueCorner || 0,
        cittaBlueCorner: data.cittaBlueCorner,
        nazionalitaBlueCorner: data.nazionalitaBlueCorner,
        svgBlueCorner: data.svgBlueCorner || `https://flagcdn.com/w40/${data.nazionalitaBlueCorner.substring(0, 2).toLowerCase()}.png`,
        etàBlueCorner: data.etàBlueCorner,
        pesoBlueCorner: data.pesoBlueCorner,
        altezzaBlueCorner: data.altezzaBlueCorner,
        guardiaBlueCorner: data.guardiaBlueCorner || "",
        fotoBlueCorner: data.fotoBlueCorner || "",
      },
      include: {
        eventDay: true,
      },
    })

    return NextResponse.json(match)
  } catch (error) {
    console.error(`Failed to update match with ID ${params.id}:`, error)
    return NextResponse.json({ error: "Failed to update match" }, { status: 500 })
  }
}

export async function DELETE(request: Request, { params }: { params: { id: string } }) {
  try {
    // Check authentication
    const currentUser = await getCurrentUser()
    if (!currentUser) {
      return NextResponse.json({ error: "Non autorizzato" }, { status: 401 })
    }

    await db.match.delete({
      where: { id: params.id },
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error(`Failed to delete match with ID ${params.id}:`, error)
    return NextResponse.json({ error: "Failed to delete match" }, { status: 500 })
  }
}

