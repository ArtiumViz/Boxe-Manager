"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { RefreshCw } from "lucide-react"
import { toast } from "sonner"

interface SingularPushButtonProps {
    onSuccess?: () => void
}

export function SingularPushButton({ onSuccess }: SingularPushButtonProps) {
    const [isPushing, setIsPushing] = useState(false)

    const pushDataToSingular = async () => {
        setIsPushing(true)

        try {
            const response = await fetch("/api/singular/push", {
                method: "POST",
            })

            const data = await response.json()

            if (response.ok && data.success) {
                toast.success("Dati inviati con successo a Singular.Live")
                if (onSuccess) onSuccess()
            } else {
                toast.error(data.message || "Errore durante l'invio dei dati")
            }
        } catch (error) {
            console.error("Error pushing data to Singular.Live:", error)
            toast.error(error instanceof Error ? error.message : "Errore sconosciuto durante l'invio dei dati")
        } finally {
            setIsPushing(false)
        }
    }

    return (
        <Button
            onClick={pushDataToSingular}
            disabled={isPushing}
            className="w-full"
        >
            {isPushing ? (
                <>
                    <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
                    Invio in corso...
                </>
            ) : (
                <>
                    <RefreshCw className="mr-2 h-4 w-4" />
                    Invia Dati a Singular.Live
                </>
            )}
        </Button>
    )
}