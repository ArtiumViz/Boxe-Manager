// app/api/templates/[id]/route.ts
import { NextResponse } from "next/server"
import { getCurrentUser } from "@/lib/auth-server"
import { db } from "@/lib/db"

export async function GET(request: Request, { params }: { params: { id: string } }) {
    try {
        const template = await db.graphicTemplate.findUnique({
            where: { id: params.id },
        })

        if (!template) {
            return NextResponse.json({ error: "Template not found" }, { status: 404 })
        }

        return NextResponse.json(template)
    } catch (error) {
        console.error(`Failed to fetch template with ID ${params.id}:`, error)
        return NextResponse.json({ error: "Failed to fetch template" }, { status: 500 })
    }
}

export async function PUT(request: Request, { params }: { params: { id: string } }) {
    try {
        // Verifica l'autenticazione
        const currentUser = await getCurrentUser()
        if (!currentUser || !currentUser.isAdmin) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
        }

        const data = await request.json()

        // Validazione dei dati
        if (!data.name || !data.templatePath || !data.definition) {
            return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
        }

        // Aggiorna il template
        const template = await db.graphicTemplate.update({
            where: { id: params.id },
            data: {
                name: data.name,
                description: data.description || "",
                templatePath: data.templatePath,
                definition: data.definition,
                category: data.category || "general",
            },
        })

        return NextResponse.json(template)
    } catch (error) {
        console.error(`Failed to update template with ID ${params.id}:`, error)
        return NextResponse.json({ error: "Failed to update template" }, { status: 500 })
    }
}

export async function DELETE(request: Request, { params }: { params: { id: string } }) {
    try {
        // Verifica l'autenticazione
        const currentUser = await getCurrentUser()
        if (!currentUser || !currentUser.isAdmin) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
        }

        // Elimina il template
        await db.graphicTemplate.delete({
            where: { id: params.id },
        })

        return NextResponse.json({ success: true })
    } catch (error) {
        console.error(`Failed to delete template with ID ${params.id}:`, error)
        return NextResponse.json({ error: "Failed to delete template" }, { status: 500 })
    }
}