// app/api/websocket/route.ts
import { NextRequest } from 'next/server';
import { Server as WebSocketServer } from 'ws';

// Salviamo il server WebSocket in una variabile globale per mantenerlo tra le richieste
let wss: WebSocketServer | null = null;

// Gestiamo la richiesta WebSocket
export async function GET(request: NextRequest) {
    const { socket, response } = Reflect.get(request, 'socket') || {};
    if (!socket) {
        return new Response('WebSocket non supportato', { status: 400 });
    }

    // Inizializziamo il server WebSocket se non esiste già
    if (!wss) {
        wss = new WebSocketServer({ noServer: true });

        wss.on('connection', (ws) => {
            console.log('Client connesso al WebSocket');

            ws.on('message', (message) => {
                try {
                    const data = JSON.parse(message.toString());
                    console.log('Messaggio ricevuto:', data);

                    // Broadcast a tutti i client
                    broadcastToClients(data);
                } catch (error) {
                    console.error('Errore nell\'elaborazione del messaggio:', error);
                }
            });

            ws.on('close', () => {
                console.log('Client disconnesso');
            });

            // Invia un messaggio di benvenuto
            ws.send(JSON.stringify({
                type: 'connected',
                message: 'Connessione WebSocket stabilita'
            }));
        });
    }

    // Gestiamo l'upgrade della connessione HTTP a WebSocket
    const upgrade = request.headers.get('upgrade');
    if (upgrade?.toLowerCase() !== 'websocket') {
        return new Response('Richiesto un upgrade a WebSocket', { status: 426 });
    }

    // Emitter per gestire il passaggio da HTTP a WebSocket
    const responseHeaders = new Headers();
    responseHeaders.set('Upgrade', 'websocket');
    responseHeaders.set('Connection', 'Upgrade');

    const key = request.headers.get('sec-websocket-key');
    const acceptKey = generateAcceptValue(key || '');
    responseHeaders.set('Sec-WebSocket-Accept', acceptKey);

    const res = new Response(null, {
        status: 101,
        headers: responseHeaders
    });

    // Completiamo l'upgrade e gestiamo la connessione WebSocket
    const { readable, writable } = new TransformStream();
    socket.handleUpgrade(request, socket, Buffer.alloc(0), (ws) => {
        wss?.emit('connection', ws, request);
    });

    return res;
}

// Funzione per generare la chiave di accettazione WebSocket
function generateAcceptValue(secWebSocketKey: string) {
    const crypto = require('crypto');
    const GUID = '258EAFA5-E914-47DA-95CA-C5AB0DC85B11';
    const hash = crypto.createHash('sha1')
        .update(secWebSocketKey + GUID)
        .digest('base64');
    return hash;
}

// Funzione per inviare messaggi a tutti i client connessi
export function broadcastToClients(data: any) {
    if (!wss) {
        console.error('Server WebSocket non inizializzato');
        return;
    }

    wss.clients.forEach((client) => {
        if (client.readyState === client.OPEN) {
            client.send(JSON.stringify(data));
        }
    });
}

// Configurazione per disabilitare il parser del corpo della richiesta
export const config = {
    api: {
        bodyParser: false,
    },
};