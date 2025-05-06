// app/api/templates/route.ts
import { NextResponse } from "next/server"
import { getCurrentUser } from "@/lib/auth-server"
import { db } from "@/lib/db"

export async function GET(request: Request) {
    try {
        const templates = await db.graphicTemplate.findMany({
            orderBy: {
                createdAt: "desc",
            },
        })

        return NextResponse.json(templates)
    } catch (error) {
        console.error("Failed to fetch templates:", error)
        return NextResponse.json({ error: "Failed to fetch templates" }, { status: 500 })
    }
}

export async function POST(request: Request) {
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

        // Crea il template
        const template = await db.graphicTemplate.create({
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
        console.error("Failed to create template:", error)
        return NextResponse.json({ error: "Failed to create template" }, { status: 500 })
    }
}