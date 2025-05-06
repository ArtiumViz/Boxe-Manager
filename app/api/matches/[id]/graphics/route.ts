// app/api/matches/[id]/graphics/route.ts
import { NextResponse } from "next/server"
import { getCurrentUser } from "@/lib/auth-server"
import { db } from "@/lib/db"
import { playTemplate } from "@/lib/casparcg/commands"

export async function POST(request: Request, { params }: { params: { id: string } }) {
    try {
        // Verifica l'autenticazione
        const currentUser = await getCurrentUser()
        if (!currentUser) {
            return NextResponse.json({ error: "Non autorizzato" }, { status: 401 })
        }

        // Verifica i permessi
        if (!currentUser.isAdmin) {
            return NextResponse.json({ error: "Permessi insufficienti" }, { status: 403 })
        }

        const data = await request.json()

        // Validazione dei dati
        if (!data.templateId || !data.channel || !data.layer) {
            return NextResponse.json({ error: "Dati mancanti" }, { status: 400 })
        }

        // Recupera match
        const match = await db.match.findUnique({
            where: { id: params.id },
            include: {
                eventDay: true,
            },
        })

        if (!match) {
            return NextResponse.json({ error: "Match non trovato" }, { status: 404 })
        }

        // Recupera template
        const template = await db.graphicTemplate.findUnique({
            where: { id: data.templateId },
        })

        if (!template) {
            return NextResponse.json({ error: "Template non trovato" }, { status: 404 })
        }

        // Prepara i dati del template per il match
        const templateData = {
            matchName: match.name,
            tipoGara: match.tipoGara,
            nomeCampionato: match.nomeCampionato,

            // Boxer 1
            boxer1: {
                name: match.nomePL1,
                record: match.recordPL1,
                city: match.cittaPL1,
                country: match.nazionalitaPL1,
                age: match.etàPL1,
                weight: match.pesoPL1,
                height: match.altezzaPL1,
                image: match.fotoPL1 || ""
            },

            // Boxer 2
            boxer2: {
                name: match.nomePL2,
                record: match.recordPL2,
                city: match.cittaPL2,
                country: match.nazionalitaPL2,
                age: match.etàPL2,
                weight: match.pesoPL2,
                height: match.altezzaPL2,
                image: match.fotoPL2 || ""
            },

            event: {
                date: match.eventDay.date,
                location: match.eventDay.location,
                broadcaster: match.eventDay.broadcaster
            },

            // Dati aggiuntivi forniti nella richiesta
            ...data.additionalData
        }

        // Avvia il template su CasparCG
        const result = await playTemplate(
            template.templatePath,
            data.channel,
            data.layer,
            templateData
        )

        if (!result.success) {
            return NextResponse.json({ error: result.message }, { status: 500 })
        }

        // Registra il playrun
        const playRun = await db.playRun.create({
            data: {
                templateId: template.id,
                data: templateData,
                userId: currentUser.id,
                channel: data.channel,
                layer: data.layer,
                status: 'playing'
            }
        })

        return NextResponse.json({
            success: true,
            message: "Template avviato con successo",
            playRunId: playRun.id
        })
    } catch (error) {
        console.error("Errore durante l'avvio del template:", error)
        return NextResponse.json(
            { success: false, error: "Errore durante l'avvio del template" },
            { status: 500 }
        )
    }
}