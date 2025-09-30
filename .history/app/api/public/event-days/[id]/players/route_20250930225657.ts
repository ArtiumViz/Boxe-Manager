import { NextResponse } from "next/server"
import { db } from "@/lib/db"
import { generateOneLineRecord } from "@/lib/record-utils"

export async function GET(request: Request, { params }: { params: { id: string } }) {
  try {
    // First try to find by ID
    let eventDay = await db.eventDay.findUnique({
      where: { id: params.id },
      include: {
        matches: {
          select: {
            nomeRedCorner: true,
            nomeBlueCorner: true,
            vittorieRedCorner: true,
            sconfitteRedCorner: true,
            pareggiRedCorner: true,
            koRedCorner: true,
            vittorieBlueCorner: true,
            sconfitteBlueCorner: true,
            pareggiBlueCorner: true,
            koBlueCorner: true,
          },
        },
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
            matches: {
              select: {
                nomeRedCorner: true,
                nomeBlueCorner: true,
                vittorieRedCorner: true,
                sconfitteRedCorner: true,
                pareggiRedCorner: true,
                koRedCorner: true,
                vittorieBlueCorner: true,
                sconfitteBlueCorner: true,
                pareggiBlueCorner: true,
                koBlueCorner: true,
              },
            },
          },
        })
      }
    }

    if (!eventDay) {
      return NextResponse.json({ error: "Event day not found" }, { status: 404 })
    }

    // Extract all players with their records
    const playerMap = new Map<string, { wins: number; losses: number; draws: number; ko: number }>()

    eventDay.matches.forEach((match) => {
      // Red Corner
      if (match.nomeRedCorner) {
        const existing = playerMap.get(match.nomeRedCorner) || { wins: 0, losses: 0, draws: 0, ko: 0 }
        playerMap.set(match.nomeRedCorner, {
          wins: existing.wins + (match.vittorieRedCorner || 0),
          losses: existing.losses + (match.sconfitteRedCorner || 0),
          draws: existing.draws + (match.pareggiRedCorner || 0),
          ko: existing.ko + (match.koRedCorner || 0),
        })
      }

      // Blue Corner
      if (match.nomeBlueCorner) {
        const existing = playerMap.get(match.nomeBlueCorner) || { wins: 0, losses: 0, draws: 0, ko: 0 }
        playerMap.set(match.nomeBlueCorner, {
          wins: existing.wins + (match.vittorieBlueCorner || 0),
          losses: existing.losses + (match.sconfitteBlueCorner || 0),
          draws: existing.draws + (match.pareggiBlueCorner || 0),
          ko: existing.ko + (match.koBlueCorner || 0),
        })
      }
    })

    // Format the players as requested
    const players = Array.from(playerMap.entries()).map(([name, record]) => ({
      id: name,
      title: name,
      oneLineRecord: generateOneLineRecord(record.wins, record.losses, record.draws, record.ko),
    }))

    // Sort players alphabetically
    players.sort((a, b) => a.title.localeCompare(b.title))

    return NextResponse.json(players, {
      headers: {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*",
      },
    })
  } catch (error) {
    console.error("Failed to fetch players:", error)
    return NextResponse.json({ error: "Failed to fetch players" }, { status: 500 })
  }
}

