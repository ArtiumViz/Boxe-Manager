// lib/websocket-server.ts
import { Server as HttpServer } from 'http'
import { Server as WebSocketServer } from 'ws'
import { parse } from 'url'

let wss: WebSocketServer | null = null

export function initWebSocketServer(server: HttpServer) {
    if (wss) return wss

    wss = new WebSocketServer({ noServer: true })

    server.on('upgrade', (request, socket, head) => {
        const { pathname } = parse(request.url || '', true)

        if (pathname === '/ws') {
            wss?.handleUpgrade(request, socket, head, (ws) => {
                wss?.emit('connection', ws, request)
            })
        }
    })

    wss.on('connection', (ws) => {
        console.log('Client connected to WebSocket')

        ws.on('message', (message) => {
            try {
                const data = JSON.parse(message.toString())
                console.log('Received message:', data)

                // Broadcast to all clients
                wss?.clients.forEach((client) => {
                    if (client.readyState === ws.OPEN) {
                        client.send(JSON.stringify(data))
                    }
                })
            } catch (error) {
                console.error('Error processing WebSocket message:', error)
            }
        })

        ws.on('close', () => {
            console.log('Client disconnected')
        })
    })

    console.log('WebSocket server initialized')
    return wss
}

export function broadcastToClients(data: any) {
    if (!wss) {
        console.error('WebSocket server not initialized')
        return
    }

    wss.clients.forEach((client) => {
        if (client.readyState === client.OPEN) {
            client.send(JSON.stringify(data))
        }
    })
}