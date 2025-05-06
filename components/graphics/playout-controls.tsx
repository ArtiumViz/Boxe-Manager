// components/graphics/playout-controls.tsx
"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Play, Square, RefreshCw, Loader2 } from "lucide-react"
import { toast } from "sonner"

interface FieldProps {
    id: string
    label: string
    type: string
    default?: any
    options?: string[]
}

interface PlayoutControlsProps {
    templateId: string
    templateName: string
    templateDefinition: any
}

export function PlayoutControls({ templateId, templateName, templateDefinition }: PlayoutControlsProps) {
    const [isLoading, setIsLoading] = useState(false)
    const [playRunId, setPlayRunId] = useState<string | null>(null)
    const [isPlaying, setIsPlaying] = useState(false)
    const [formData, setFormData] = useState<Record<string, any>>({})
    const [channel, setChannel] = useState(1)
    const [layer, setLayer] = useState(10)

    useEffect(() => {
        // Inizializzazione dei campi con i valori predefiniti
        if (templateDefinition && templateDefinition.fields) {
            const initialData: Record<string, any> = {}

            templateDefinition.fields.forEach((field: FieldProps) => {
                initialData[field.id] = field.default
            })

            setFormData(initialData)
        }
    }, [templateDefinition])

    const handleFieldChange = (fieldId: string, value: any) => {
        setFormData(prev => ({ ...prev, [fieldId]: value }))
    }

    const handlePlay = async () => {
        setIsLoading(true)

        try {
            const response = await fetch("/api/casparcg/play", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    templateId,
                    templateData: formData,
                    channel,
                    layer
                }),
            })

            if (!response.ok) {
                throw new Error("Failed to play template")
            }

            const data = await response.json()

            if (data.success) {
                setPlayRunId(data.playRunId)
                setIsPlaying(true)
                toast.success("Template avviato con successo")
            } else {
                throw new Error(data.message || "Failed to play template")
            }
        } catch (error) {
            console.error("Error playing template:", error)
            toast.error("Errore durante l'avvio del template")
        } finally {
            setIsLoading(false)
        }
    }

    const handleStop = async () => {
        if (!playRunId) return

        setIsLoading(true)

        try {
            const response = await fetch("/api/casparcg/stop", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    playRunId
                }),
            })

            if (!response.ok) {
                throw new Error("Failed to stop template")
            }

            const data = await response.json()

            if (data.success) {
                setIsPlaying(false)
                toast.success("Template fermato con successo")
            } else {
                throw new Error(data.message || "Failed to stop template")
            }
        } catch (error) {
            console.error("Error stopping template:", error)
            toast.error("Errore durante l'arresto del template")
        } finally {
            setIsLoading(false)
        }
    }

    const handleUpdate = async () => {
        if (!playRunId) return

        setIsLoading(true)

        try {
            const response = await fetch("/api/casparcg/update", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    playRunId,
                    templateData: formData
                }),
            })

            if (!response.ok) {
                throw new Error("Failed to update template")
            }

            const data = await response.json()

            if (data.success) {
                toast.success("Template aggiornato con successo")
            } else {
                throw new Error(data.message || "Failed to update template")
            }
        } catch (error) {
            console.error("Error updating template:", error)
            toast.error("Errore durante l'aggiornamento del template")
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle>Controlli Playout - {templateName}</CardTitle>
            </CardHeader>
            <CardContent>
                <Tabs defaultValue="controls">
                    <TabsList className="mb-4">
                        <TabsTrigger value="controls">Controlli</TabsTrigger>
                        <TabsTrigger value="settings">Impostazioni</TabsTrigger>
                    </TabsList>

                    <TabsContent value="controls">
                        <div className="grid gap-4">
                            {templateDefinition.fields?.map((field: FieldProps) => (
                                <div key={field.id} className="space-y-2">
                                    <label htmlFor={field.id} className="text-sm font-medium">
                                        {field.label}
                                    </label>

                                    {field.type === "text" && (
                                        <Input
                                            id={field.id}
                                            value={formData[field.id] || ""}
                                            onChange={(e) => handleFieldChange(field.id, e.target.value)}
                                        />
                                    )}

                                    {field.type === "number" && (
                                        <Input
                                            id={field.id}
                                            type="number"
                                            value={formData[field.id] || 0}
                                            onChange={(e) => handleFieldChange(field.id, parseFloat(e.target.value))}
                                        />
                                    )}

                                    {field.type === "select" && (
                                        <Select
                                            value={formData[field.id] || field.default}
                                            onValueChange={(value) => handleFieldChange(field.id, value)}
                                        >
                                            <SelectTrigger id={field.id}>
                                                <SelectValue placeholder="Seleziona un'opzione" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                {field.options?.map((option) => (
                                                    <SelectItem key={option} value={option}>
                                                        {option}
                                                    </SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                    )}
                                </div>
                            ))}
                        </div>

                        <div className="flex justify-end gap-2 mt-6">
                            {isPlaying ? (
                                <>
                                    <Button
                                        variant="outline"
                                        onClick={handleUpdate}
                                        disabled={isLoading}
                                    >
                                        {isLoading ? (
                                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                        ) : (
                                            <RefreshCw className="mr-2 h-4 w-4" />
                                        )}
                                        Aggiorna
                                    </Button>

                                    <Button
                                        variant="destructive"
                                        onClick={handleStop}
                                        disabled={isLoading}
                                    >
                                        {isLoading ? (
                                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                        ) : (
                                            <Square className="mr-2 h-4 w-4" />
                                        )}
                                        Stop
                                    </Button>
                                </>
                            ) : (
                                <Button
                                    onClick={handlePlay}
                                    disabled={isLoading}
                                >
                                    {isLoading ? (
                                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                    ) : (
                                        <Play className="mr-2 h-4 w-4" />
                                    )}
                                    Play
                                </Button>
                            )}
                        </div>
                    </TabsContent>

                    <TabsContent value="settings">
                        <div className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label htmlFor="channel" className="text-sm font-medium">
                                        Canale CasparCG
                                    </label>
                                    <Select
                                        value={channel.toString()}
                                        onValueChange={(value) => setChannel(parseInt(value))}
                                    >
                                        <SelectTrigger id="channel">
                                            <SelectValue placeholder="Seleziona canale" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {[1, 2, 3, 4, 5].map((num) => (
                                                <SelectItem key={num} value={num.toString()}>
                                                    {num}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>

                                <div className="space-y-2">
                                    <label htmlFor="layer" className="text-sm font-medium">
                                        Layer CasparCG
                                    </label>
                                    <Select
                                        value={layer.toString()}
                                        onValueChange={(value) => setLayer(parseInt(value))}
                                    >
                                        <SelectTrigger id="layer">
                                            <SelectValue placeholder="Seleziona layer" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {[10, 20, 30, 40, 50].map((num) => (
                                                <SelectItem key={num} value={num.toString()}>
                                                    {num}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>
                        </div>
                    </TabsContent>
                </Tabs>
            </CardContent>
        </Card>
    )
}

// Componente Input mancante
function Input({ className, ...props }: React.InputHTMLAttributes<HTMLInputElement>) {
    return (
        <input
            className={`flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
            {...props}
        />
    )
}