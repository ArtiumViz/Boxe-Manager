import { NextResponse } from "next/server"
import { db } from "@/lib/db"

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
          player1: {
            name: match.nomePL1 || "",
            record: match.recordPL1 || "",
            city: match.cittaPL1 || "",
            nationality: match.nazionalitaPL1 || "",
            age: match.etàPL1 || "",
            weight: match.pesoPL1 || "",
            height: match.altezzaPL1 || "",
            photo: getFullUrl(match.fotoPL1),
          },
          player2: {
            name: match.nomePL2 || "",
            record: match.recordPL2 || "",
            city: match.cittaPL2 || "",
            nationality: match.nazionalitaPL2 || "",
            age: match.etàPL2 || "",
            weight: match.pesoPL2 || "",
            height: match.altezzaPL2 || "",
            photo: getFullUrl(match.fotoPL2),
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