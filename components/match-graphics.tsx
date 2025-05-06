// components/match-graphics.tsx
"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Play, Square, RefreshCw, Loader2 } from "lucide-react"
import { toast } from "sonner"

interface MatchGraphicsProps {
    matchId: string
    matchName: string
}

export function MatchGraphics({ matchId, matchName }: MatchGraphicsProps) {
    const [isLoading, setIsLoading] = useState(true)
    const [templates, setTemplates] = useState<any[]>([])
    const [selectedTemplate, setSelectedTemplate] = useState("")
    const [channel, setChannel] = useState(1)
    const [layer, setLayer] = useState(10)
    const [additionalData, setAdditionalData] = useState({})
    const [playRunId, setPlayRunId] = useState<string | null>(null)
    const [isPlaying, setIsPlaying] = useState(false)

    useEffect(() => {
        async function fetchTemplates() {
            try {
                const response = await fetch("/api/templates")
                if (!response.ok) {
                    throw new Error("Failed to fetch templates")
                }

                const data = await response.json()
                setTemplates(data)
            } catch (error) {
                console.error("Error fetching templates:", error)
                toast.error("Impossibile caricare i template")
            } finally {
                setIsLoading(false)
            }
        }

        fetchTemplates()
    }, [])

    const handlePlay = async () => {
        if (!selectedTemplate) {
            toast.error("Seleziona un template")
            return
        }

        setIsLoading(true)

        try {
            const response = await fetch(`/api/matches/${matchId}/graphics`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    templateId: selectedTemplate,
                    channel,
                    layer,
                    additionalData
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

    if (isLoading && templates.length === 0) {
        return (
            <div className="flex justify-center items-center h-64">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
        )
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle>Grafiche per {matchName}</CardTitle>
            </CardHeader>
            <CardContent>
                <Tabs defaultValue="controls">
                    <TabsList className="mb-4">
                        <TabsTrigger value="controls">Controlli</TabsTrigger>
                        <TabsTrigger value="settings">Impostazioni</TabsTrigger>
                    </TabsList>

                    <TabsContent value="controls">
                        <div className="space-y-4">
                            <div className="space-y-2">
                                <label htmlFor="template" className="text-sm font-medium">
                                    Template Grafico
                                </label>
                                <Select
                                    value={selectedTemplate}
                                    onValueChange={setSelectedTemplate}
                                    disabled={isPlaying}
                                >
                                    <SelectTrigger id="template">
                                        <SelectValue placeholder="Seleziona un template" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {templates.map((template) => (
                                            <SelectItem key={template.id} value={template.id}>
                                                {template.name}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>

                            <div className="pt-4 space-y-2">
                                <label className="text-sm font-medium">Dati Aggiuntivi (JSON)</label>
                                <textarea
                                    className="w-full h-32 p-2 border rounded-md font-mono text-sm"
                                    placeholder="{}"
                                    value={JSON.stringify(additionalData, null, 2)}
                                    onChange={(e) => {
                                        try {
                                            const parsed = JSON.parse(e.target.value)
                                            setAdditionalData(parsed)
                                        } catch (error) {
                                            // Ignora gli errori di parsing durante la digitazione
                                        }
                                    }}
                                    disabled={isPlaying}
                                />
                            </div>

                            <div className="flex justify-end gap-2 mt-6">
                                {isPlaying ? (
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
                                ) : (
                                    <Button
                                        onClick={handlePlay}
                                        disabled={isLoading || !selectedTemplate}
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
                                        disabled={isPlaying}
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
                                        disabled={isPlaying}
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