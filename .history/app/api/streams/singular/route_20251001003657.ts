import { NextResponse } from "next/server"
import { headers } from "next/headers"
import { db } from "@/lib/db"
import { configService } from "@/lib/config-service"
import { generateOneLineRecord } from "@/lib/record-utils"

// Helper function per gestire i placeholder
const getPlaceholderValue = (value: string | number | null | undefined): string => {
    if (value === null || value === undefined || value === "") {
        return "-"
    }
    return String(value)
}

export async function GET(request: Request) {
    try {
        // Ottieni il token dalla query string
        const { searchParams } = new URL(request.url)
        const token = searchParams.get("token")

        // Recupera la configurazione
        const config = await configService.getSingularConfig()

        // Verifica il token
        if (!token || token !== config.publicToken) {
            return NextResponse.json(
                { error: "Unauthorized" },
                {
                    status: 401,
                    headers: {
                        "Access-Control-Allow-Origin": "*",
                        "Access-Control-Allow-Methods": "GET, OPTIONS",
                    },
                },
            )
        }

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
            return NextResponse.json(
                { error: "No events found" },
                {
                    status: 404,
                    headers: {
                        "Access-Control-Allow-Origin": "*",
                        "Access-Control-Allow-Methods": "GET, OPTIONS",
                    },
                },
            )
        }

        // Ottieni il base URL per i percorsi delle immagini
        const headersList = headers()
        const host = headersList.get("host") || ""
        const protocol = process.env.NODE_ENV === "production" ? "https" : "http"
        const baseUrl = `${protocol}://${host}`

        // Crea un oggetto con i match come chiavi
        // Questo è il formato preferito da Singular.Live per le lookup table
        const matchesData: Record<string, any> = {}

        eventDays.forEach((eventDay) => {
            eventDay.matches.forEach((match) => {
                matchesData[match.name] = {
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
                    fotoRedCorner: getPlaceholderValue(match.fotoRedCorner),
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
                    fotoBlueCorner: getPlaceholderValue(match.fotoBlueCorner),
                }
            })
        })

        // Formato JavaScript per Singular.Live
        const format = searchParams.get("format")
        if (format === "js") {
            return new NextResponse(`const MatchesLookupTable = ${JSON.stringify(matchesData, null, 2)};`, {
                headers: {
                    "Content-Type": "application/javascript",
                    "Access-Control-Allow-Origin": "*",
                    "Access-Control-Allow-Methods": "GET, OPTIONS",
                    "Cache-Control": "s-maxage=10, stale-while-revalidate=59",
                },
            })
        }

        // Restituisci i dati nel formato JSON standard
        return NextResponse.json(matchesData, {
            headers: {
                "Cache-Control": "no-cache, no-store, must-revalidate",
                "Pragma": "no-cache",
                "Expires": "0",
                "Access-Control-Allow-Origin": "*",
                "Access-Control-Allow-Methods": "GET, OPTIONS",
            },
        })
    } catch (error) {
        console.error("Error in Singular.Live stream:", error)
        return NextResponse.json(
            {
                error: "Internal server error",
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

