import { NextResponse } from "next/server"
import { db } from "@/lib/db"
import { generateOneLineRecord } from "@/lib/record-utils"

export const dynamic = 'force-dynamic';

export async function GET(request: Request) {
  try {
    // Get today's date at midnight
    const today = new Date()
    today.setHours(0, 0, 0, 0)

    // Find all event days with matches
    const eventDays = await db.eventDay.findMany({
      where: {
        date: {
          gte: today,
        },
      },
      include: {
        matches: {
          orderBy: {
            time: "asc",
          },
        },
      },
      orderBy: {
        date: "asc",
      },
    })

    if (!eventDays || eventDays.length === 0) {
      return NextResponse.json({})
    }

    // Determine the base URL for image URLs
    let baseUrl = ""
    if (typeof process.env.VERCEL_URL !== "undefined") {
      // Vercel deployment
      baseUrl = `https://${process.env.VERCEL_URL}`
    } else if (typeof process.env.NEXT_PUBLIC_APP_URL !== "undefined") {
      // Custom environment variable
      baseUrl = process.env.NEXT_PUBLIC_APP_URL
    } else {
      // Fallback to localhost in development
      baseUrl = process.env.NODE_ENV === "production" ? "" : "http://localhost:3000"
    }

    // Format data for Singular.Live (lookup table format)
    const matchesData: Record<string, any> = {}

    // Loop through event days and matches
    eventDays.forEach((eventDay) => {
      // Add matches for this event
      eventDay.matches.forEach((match) => {
        // Skip matches with no name
        if (!match.name) return

        // Helper function to ensure complete URLs
        const getFullUrl = (url: string | null | undefined) => {
          if (!url) return ""
          if (url.startsWith("http://") || url.startsWith("https://")) return url
          return `${baseUrl}${url.startsWith("/") ? "" : "/"}${url}`
        }

        matchesData[match.name] = {
          id: match.id,
          time: match.time ?? "",
          category: match.category ?? "",
          event: {
            date: eventDay.date,
            location: eventDay.location || "",
            broadcaster: eventDay.broadcaster || "",
          },
          redCorner: {
            name: match.nomeRedCorner || "",
            ringname: match.ringnameRedCorner || "",
            record: match.recordRedCorner || "",
            oneLineRecord: generateOneLineRecord(
              match.vittorieRedCorner,
              match.sconfitteRedCorner,
              match.pareggiRedCorner,
              match.koRedCorner
            ),
            wins: match.vittorieRedCorner || 0,
            losses: match.sconfitteRedCorner || 0,
            draws: match.pareggiRedCorner || 0,
            ko: match.koRedCorner || 0,
            city: match.cittaRedCorner || "",
            nationality: match.nazionalitaRedCorner || "",
            age: match.etàRedCorner || "",
            weight: match.pesoRedCorner || "",
            height: match.altezzaRedCorner || "",
            guard: match.guardiaRedCorner || "",
            photo: getFullUrl(match.fotoRedCorner),
          },
          blueCorner: {
            name: match.nomeBlueCorner || "",
            ringname: match.ringnameBlueCorner || "",
            record: match.recordBlueCorner || "",
            oneLineRecord: generateOneLineRecord(
              match.vittorieBlueCorner,
              match.sconfitteBlueCorner,
              match.pareggiBlueCorner,
              match.koBlueCorner
            ),
            wins: match.vittorieBlueCorner || 0,
            losses: match.sconfitteBlueCorner || 0,
            draws: match.pareggiBlueCorner || 0,
            ko: match.koBlueCorner || 0,
            city: match.cittaBlueCorner || "",
            nationality: match.nazionalitaBlueCorner || "",
            age: match.etàBlueCorner || "",
            weight: match.pesoBlueCorner || "",
            height: match.altezzaBlueCorner || "",
            guard: match.guardiaBlueCorner || "",
            photo: getFullUrl(match.fotoBlueCorner),
          },
        }
      })
    })

    return NextResponse.json(matchesData)
  } catch (error) {
    console.error("Failed to fetch matches:", error)
    return NextResponse.json({ error: "Failed to fetch matches" }, { status: 500 })
  }
}