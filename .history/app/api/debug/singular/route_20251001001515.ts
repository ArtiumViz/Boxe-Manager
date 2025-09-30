import { NextResponse } from "next/server"
import { headers } from "next/headers"
import { db } from "@/lib/db"
import { configService } from "@/lib/config-service"
import { generateOneLineRecord } from "@/lib/record-utils"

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
        const matchesData: Record<string, any> = {}

        eventDays.forEach((eventDay) => {
            eventDay.matches.forEach((match) => {
                matchesData[match.name] = {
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
                    _debug: "DEBUG ENDPOINT - STRUTTURA COMPLETA",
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
                    fotoRedCorner: match.fotoRedCorner,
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
                    fotoBlueCorner: match.fotoBlueCorner,
                }
            })
        })

        // Restituisci i dati con informazioni di debug
        return NextResponse.json({
            debug: {
                endpoint: "/api/debug/singular",
                timestamp: new Date().toISOString(),
                message: "Questo endpoint restituisce la struttura completa",
                expectedFields: [
                    "id", "name", "time", "category", "event", "_timestamp", "_debug",
                    "tipoGara", "nomeCampionato", "numeroRound", "durataRound",
                    "nomeRedCorner", "etàRedCorner", "pesoRedCorner", "altezzaRedCorner", 
                    "nazionalitaRedCorner", "oneLineRecordRedCorner", "guardiaRedCorner",
                    "nomeBlueCorner", "etàBlueCorner", "pesoBlueCorner", "altezzaBlueCorner",
                    "nazionalitaBlueCorner", "oneLineRecordBlueCorner", "guardiaBlueCorner"
                ]
            },
            data: matchesData
        }, {
            headers: {
                "Cache-Control": "no-cache, no-store, must-revalidate",
                "Pragma": "no-cache",
                "Expires": "0",
                "Access-Control-Allow-Origin": "*",
                "Access-Control-Allow-Methods": "GET, OPTIONS",
            },
        })
    } catch (error) {
        console.error("Error in debug endpoint:", error)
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
