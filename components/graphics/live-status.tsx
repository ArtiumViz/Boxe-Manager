// components/graphics/live-status.tsx
"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

interface LiveStatusProps {
    serverUrl?: string
}

export function LiveStatus({ serverUrl = 'ws://localhost:3000/ws' }: LiveStatusProps) {
    const [status, setStatus] = useState<'disconnected' | 'connected'>('disconnected')
    const [activeTemplates, setActiveTemplates] = useState<Record<string, any>>({})
    const [socket, setSocket] = useState<WebSocket | null>(null)

    useEffect(() => {
        const ws = new WebSocket(serverUrl)

        ws.onopen = () => {
            console.log('Connected to WebSocket server')
            setStatus('connected')
        }

        ws.onclose = () => {
            console.log('Disconnected from WebSocket server')
            setStatus('disconnected')

            // Try to reconnect after 5 seconds
            setTimeout(() => {
                const newWs = new WebSocket(serverUrl)
                setSocket(newWs)
            }, 5000)
        }

        ws.onerror = (error) => {
            console.error('WebSocket error:', error)
            setStatus('disconnected')
        }

        ws.onmessage = (event) => {
            try {
                const data = JSON.parse(event.data)
                console.log('Received WebSocket message:', data)

                if (data.type === 'template_played') {
                    const key = `${data.channel}-${data.layer}`
                    setActiveTemplates(prev => ({
                        ...prev,
                        [key]: {
                            templatePath: data.templatePath,
                            data: data.data,
                            timestamp: new Date().toISOString()
                        }
                    }))
                } else if (data.type === 'template_updated') {
                    const key = `${data.channel}-${data.layer}`
                    setActiveTemplates(prev => {
                        if (!prev[key]) return prev
                        return {
                            ...prev,
                            [key]: {
                                ...prev[key],
                                data: data.data,
                                timestamp: new Date().toISOString()
                            }
                        }
                    })
                } else if (data.type === 'template_stopped') {
                    const key = `${data.channel}-${data.layer}`
                    setActiveTemplates(prev => {
                        const newState = { ...prev }
                        delete newState[key]
                        return newState
                    })
                }
            } catch (error) {
                console.error('Error processing WebSocket message:', error)
            }
        }

        setSocket(ws)

        return () => {
            ws.close()
        }
    }, [serverUrl])

    return (
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center justify-between">
                    Stato On-Air
                    <Badge variant={status === 'connected' ? 'default' : 'destructive'}>
                        {status === 'connected' ? 'Connesso' : 'Disconnesso'}
                    </Badge>
                </CardTitle>
            </CardHeader>
            <CardContent>
                {Object.keys(activeTemplates).length === 0 ? (
                    <p className="text-muted-foreground text-sm">Nessun template attivo</p>
                ) : (
                    <div className="space-y-4">
                        {Object.entries(activeTemplates).map(([key, template]) => {
                            const [channel, layer] = key.split('-')
                            return (
                                <div key={key} className="border rounded-md p-3">
                                    <div className="flex justify-between items-center mb-2">
                                        <div>
                                            <Badge variant="outline" className="mr-2">
                                                CH {channel}
                                            </Badge>
                                            <Badge variant="outline">
                                                Layer {layer}
                                            </Badge>
                                        </div>
                                        <Badge>On-Air</Badge>
                                    </div>
                                    <p className="text-sm font-medium">{template.templatePath}</p>
                                    <p className="text-xs text-muted-foreground mt-1">
                                        Ultimo aggiornamento: {new Date(template.timestamp).toLocaleTimeString()}
                                    </p>
                                </div>
                            )
                        })}
                    </div>
                )}
            </CardContent>
        </Card>
    )
}