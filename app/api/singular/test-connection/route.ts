import { NextResponse } from "next/server"
import { singularService } from "@/lib/singular-service"

export async function POST(request: Request) {
    try {
        // Get private token from the request
        const body = await request.json()
        const { privateToken } = body

        if (!privateToken) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Token privato mancante",
                },
                { status: 400 }
            )
        }

        // Test the connection to Singular.Live
        const result = await singularService.testConnection(privateToken)

        // Return the result
        return NextResponse.json(result, {
            status: result.success ? 200 : 400
        })
    } catch (error) {
        console.error("Error testing connection to Singular.Live:", error)
        return NextResponse.json(
            {
                success: false,
                message: error instanceof Error ? error.message : "Errore sconosciuto",
            },
            { status: 500 }
        )
    }
}