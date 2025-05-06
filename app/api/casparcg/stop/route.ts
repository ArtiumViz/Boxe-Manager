// app/api/casparcg/stop/route.ts
import { NextResponse } from "next/server"
import { getCurrentUser } from "@/lib/auth-server"
import { stopTemplate } from "@/lib/casparcg/commands"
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
        if (!data.playRunId) {
            return NextResponse.json({ error: "ID PlayRun mancante" }, { status: 400 })
        }

        // Recupera il playrun
        const playRun = await db.playRun.findUnique({
            where: { id: data.playRunId },
        })

        if (!playRun) {
            return NextResponse.json({ error: "PlayRun non trovato" }, { status: 404 })
        }

        // Ferma il template su CasparCG
        const result = await stopTemplate(
            playRun.channel,
            playRun.layer
        )

        if (!result.success) {
            return NextResponse.json({ error: result.message }, { status: 500 })
        }

        // Aggiorna il playrun
        await db.playRun.update({
            where: { id: playRun.id },
            data: {
                endedAt: new Date(),
                status: 'stopped'
            }
        })

        return NextResponse.json({
            success: true,
            message: "Template fermato con successo"
        })
    } catch (error) {
        console.error("Errore durante l'arresto del template:", error)
        return NextResponse.json(
            { success: false, error: "Errore durante l'arresto del template" },
            { status: 500 }
        )
    }
}