import { db } from "@/lib/db"
import { configService } from "@/lib/config-service"
import { generateOneLineRecord } from "@/lib/record-utils"

export type SingularData = Record<string, any>

// Helper function per gestire i placeholder
const getPlaceholderValue = (value: string | number | null | undefined): string => {
    if (value === null || value === undefined || value === "") {
        return "-"
    }
    return String(value)
}

export const singularService = {
    /**
     * Tests the connection to Singular.Live with the provided token
     */
    async testConnection(privateToken: string): Promise<{ success: boolean; message: string }> {
        try {
            if (!privateToken) {
                return {
                    success: false,
                    message: "Token privato non fornito",
                }
            }

            // Endpoint API di Singular.Live
            const endpoint = `https://datastream.singular.live/datastreams/${privateToken}`

            // Try a simple GET request to validate the token
            const response = await fetch(endpoint, {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                },
            })

            if (!response.ok) {
                const errorText = await response.text()
                throw new Error(`Errore di connessione: ${response.status} ${errorText}`)
            }

            return {
                success: true,
                message: "Connessione a Singular.Live riuscita",
            }
        } catch (error) {
            console.error("Error testing connection to Singular.Live:", error)
            return {
                success: false,
                message: error instanceof Error ? error.message : "Errore sconosciuto",
            }
        }
    },

    /**
     * Invia dati a Singular.Live utilizzando il loro endpoint API
     */
    async pushDataToSingular(data?: SingularData): Promise<{ success: boolean; message: string }> {
        try {
            // Ottieni la configurazione di Singular.Live
            const config = await configService.getSingularConfig()

            if (!config.privateToken) {
                return {
                    success: false,
                    message: "Token privato di Singular.Live non configurato",
                }
            }

            // If no data is provided, prepare it
            const dataToSend = data || await this.prepareMatchesData()

            if ('error' in dataToSend) {
                return {
                    success: false,
                    message: dataToSend.error as string,
                }
            }

            // Endpoint API di Singular.Live
            const endpoint = `https://datastream.singular.live/datastreams/${config.privateToken}`

            console.log(`Sending data to Singular.Live (endpoint: ${endpoint})`)

            // Invia i dati a Singular.Live
            const response = await fetch(endpoint, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(dataToSend),
            })

            const responseText = await response.text()
            console.log("Response status:", response.status)
            console.log("Response text:", responseText || "Empty response")

            if (!response.ok) {
                throw new Error(`Errore nell'invio dei dati a Singular.Live: ${response.status} ${responseText}`)
            }

            return {
                success: true,
                message: "Dati inviati con successo a Singular.Live",
            }
        } catch (error) {
            console.error("Errore nell'invio dei dati a Singular.Live:", error)
            return {
                success: false,
                message: error instanceof Error ? error.message : "Errore sconosciuto",
            }
        }
    },

    /**
     * Prepara i dati degli incontri per Singular.Live (formato standard)
     */
    async prepareMatchesData(): Promise<SingularData> {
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
                return { error: "Nessun evento trovato per oggi o date future" }
            }

            // Determina il base URL
            let baseUrl = ""
            if (typeof process.env.VERCEL_URL !== "undefined") {
                // Vercel deployment
                baseUrl = `https://${process.env.VERCEL_URL}`
            } else if (typeof process.env.NEXT_PUBLIC_APP_URL !== "undefined") {
                // Custom environment variable
                baseUrl = process.env.NEXT_PUBLIC_APP_URL
            } else {
                // Fallback to localhost in development
                baseUrl =
                    process.env.NODE_ENV === "production"
                        ? "" // This should be replaced with your production URL if known
                        : "http://localhost:3000"
            }

            // Formato lookup table (spesso usato da Singular.Live)
            const matchesData: Record<string, any> = {}

            // Aggiungi informazioni sugli eventi
            eventDays.forEach((eventDay) => {
                // Aggiungi i match per questo evento
                eventDay.matches.forEach((match) => {
                    // Helper function to ensure complete URLs
                    const getFullUrl = (url: string | null | undefined) => {
                        if (!url) return ""
                        if (url.startsWith("http://") || url.startsWith("https://")) return url
                        return `${baseUrl}${url.startsWith('/') ? '' : '/'}${url}`
                    }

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
                        // Struttura identica a format=singular
                        tipoGara: getPlaceholderValue(match.tipoGara),
                        nomeCampionato: getPlaceholderValue(match.nomeCampionato),
                        numeroRound: match.numeroRound || 0,
                        durataRound: getPlaceholderValue(match.durataRound),
                        // Red Corner (formato originale per compatibilità)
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
                        // Blue Corner (formato originale per compatibilità)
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

            return matchesData
        } catch (error) {
            console.error("Errore nella preparazione dei dati:", error)
            return { error: error instanceof Error ? error.message : "Errore sconosciuto" }
        }
    },
}