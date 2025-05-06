// app/api/casparcg/play/route.ts
import { NextResponse } from "next/server"
import { getCurrentUser } from "@/lib/auth-server"
import { playTemplate } from "@/lib/casparcg/commands"
import { db } from "@/lib/db"

export async function POST(request: Request) {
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
        if (!data.templateId || !data.templateData) {
            return NextResponse.json({ error: "Dati mancanti" }, { status: 400 })
        }

        // Recupera template
        const template = await db.graphicTemplate.findUnique({
            where: { id: data.templateId },
        })

        if (!template) {
            return NextResponse.json({ error: "Template non trovato" }, { status: 404 })
        }

        // Avvia il template su CasparCG
        const result = await playTemplate(
            template.templatePath,
            data.channel || 1,
            data.layer || 10,
            data.templateData
        )

        if (!result.success) {
            return NextResponse.json({ error: result.message }, { status: 500 })
        }

        // Registra il playrun
        const playRun = await db.playRun.create({
            data: {
                templateId: template.id,
                data: data.templateData,
                userId: currentUser.id,
                channel: data.channel || 1,
                layer: data.layer || 10,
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