// app/api/casparcg/update/route.ts
import { NextResponse } from "next/server"
import { getCurrentUser } from "@/lib/auth-server"
import { updateTemplate } from "@/lib/casparcg/commands"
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
        if (!data.playRunId || !data.templateData) {
            return NextResponse.json({ error: "Dati mancanti" }, { status: 400 })
        }

        // Recupera il playrun
        const playRun = await db.playRun.findUnique({
            where: { id: data.playRunId },
        })

        if (!playRun) {
            return NextResponse.json({ error: "PlayRun non trovato" }, { status: 404 })
        }

        // Aggiorna il template su CasparCG
        const result = await updateTemplate(
            playRun.channel,
            playRun.layer,
            data.templateData
        )

        if (!result.success) {
            return NextResponse.json({ error: result.message }, { status: 500 })
        }

        // Aggiorna i dati del playrun
        await db.playRun.update({
            where: { id: playRun.id },
            data: {
                data: data.templateData
            }
        })

        return NextResponse.json({
            success: true,
            message: "Template aggiornato con successo"
        })
    } catch (error) {
        console.error("Errore durante l'aggiornamento del template:", error)
        return NextResponse.json(
            { success: false, error: "Errore durante l'aggiornamento del template" },
            { status: 500 }
        )
    }
}