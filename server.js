// Server.js - Versione robusta con gestione errori avanzata
const { createServer } = require('http');
const { parse } = require('url');
const next = require('next');
const WebSocket = require('ws');

const dev = process.env.NODE_ENV !== 'production';
const app = next({ dev });
const handle = app.getRequestHandler();

const PORT = process.env.PORT || 3000;

// Conserviamo un riferimento al server WebSocket
let wss = null;

// Funzione per inviare messaggi a tutti i client connessi
function broadcastToClients(data) {
    if (!wss) {
        console.error('Server WebSocket non inizializzato');
        return;
    }

    wss.clients.forEach((client) => {
        if (client.readyState === WebSocket.OPEN) {
            try {
                client.send(JSON.stringify(data));
            } catch (error) {
                console.error('Errore nell\'invio del messaggio al client:', error);
            }
        }
    });
}

// Rendi disponibile la funzione broadcastToClients a livello globale
global.broadcastToClients = broadcastToClients;

// Gestore per le eccezioni non catturate - Non termina il processo
process.on('uncaughtException', (error) => {
    console.error('Uncaught Exception:', error);
    // Non terminiamo il processo, ma registriamo l'errore
});

app.prepare().then(() => {
    const server = createServer((req, res) => {
        try {
            const parsedUrl = parse(req.url, true);
            handle(req, res, parsedUrl);
        } catch (error) {
            console.error('Errore nella gestione della richiesta HTTP:', error);
            res.statusCode = 500;
            res.end('Internal Server Error');
        }
    });

    // Gestisci gli errori del server HTTP
    server.on('error', (error) => {
        console.error('Errore del server HTTP:', error);
    });

    // Inizializza il server WebSocket con gestione errori avanzata
    wss = new WebSocket.Server({
        server,
        // Configurazione avanzata per prevenire errori e chiusure anomale
        perMessageDeflate: false, // Disabilitiamo la compressione che può causare problemi
        maxPayload: 1024 * 1024, // Aumentiamo la dimensione massima dei messaggi
        handleProtocols: (protocols, request) => {
            // Accettiamo qualsiasi protocollo
            return protocols.length > 0 ? protocols[0] : '';
        },
        verifyClient: (info, callback) => {
            // Validazione semplice del client
            try {
                // Puoi aggiungere logica di validazione qui
                callback(true);
            } catch (error) {
                console.error('Errore nella verifica del client WebSocket:', error);
                callback(false, 500, 'Errore interno del server');
            }
        }
    });

    // Gestisci errori a livello di server WebSocket
    wss.on('error', (error) => {
        console.error('Errore del server WebSocket:', error);
    });

    // Log per apertura e chiusura delle connessioni
    wss.on('listening', () => {
        console.log('Server WebSocket in ascolto');
    });

    wss.on('headers', (headers, request) => {
        // Log per debug delle intestazioni WebSocket
        if (dev) {
            console.log('Intestazioni WebSocket:', headers);
        }
    });

    wss.on('connection', (ws, req) => {
        const ip = req.socket.remoteAddress;
        console.log(`Client connesso al WebSocket da ${ip}`);

        // Aggiungi flag per heartbeat
        ws.isAlive = true;

        // Gestione del ping-pong per mantenere attiva la connessione
        ws.on('pong', () => {
            ws.isAlive = true;
        });

        // Aggiungi handler per errori a livello di connessione
        ws.on('error', (error) => {
            console.error(`Errore di connessione WebSocket (${ip}):`, error);
            // Non chiudiamo forzatamente la connessione, lasciamo che la gestione errori standard se ne occupi
        });

        ws.on('message', (message) => {
            try {
                // Proteggiamo l'elaborazione del messaggio con try-catch
                let data;
                try {
                    // Converte il messaggio da buffer/arraybuffer/string a oggetto JSON
                    const messageStr = message.toString();
                    data = JSON.parse(messageStr);
                } catch (parseError) {
                    console.error('Errore nel parsing del messaggio JSON:', parseError);
                    console.error('Messaggio ricevuto:', message.toString().substring(0, 100) + '...');
                    // Inviamo un messaggio di errore al client
                    try {
                        ws.send(JSON.stringify({
                            type: 'error',
                            message: 'Formato messaggio non valido'
                        }));
                    } catch (sendError) {
                        console.error('Impossibile inviare messaggio di errore al client:', sendError);
                    }
                    return; // Usciamo dalla funzione message handler
                }

                console.log('Ricevuto:', data);

                // Validazione del messaggio
                if (!data || typeof data !== 'object') {
                    throw new Error('Formato messaggio non valido');
                }

                // Broadcast a tutti i client con protezione degli errori
                try {
                    broadcastToClients(data);
                } catch (broadcastError) {
                    console.error('Errore nel broadcast del messaggio:', broadcastError);
                }
            } catch (error) {
                console.error('Errore generale nell\'elaborazione del messaggio:', error);
            }
        });

        ws.on('close', (code, reason) => {
            let reasonStr = '';
            if (reason) {
                try {
                    // Convertiamo reason in una stringa leggibile, gestendo buffer o array binari
                    if (reason instanceof Buffer) {
                        reasonStr = reason.toString('utf8');
                    } else if (typeof reason === 'string') {
                        reasonStr = reason;
                    } else {
                        reasonStr = JSON.stringify(reason);
                    }
                } catch (error) {
                    reasonStr = 'Motivo non decodificabile';
                    console.error('Errore nella decodifica del motivo di chiusura:', error);
                }
            }

            console.log(`Client disconnesso - Codice: ${code || 'Sconosciuto'}, Motivo: ${reasonStr || 'Nessun motivo fornito'}`);

            // Pulizia risorse associate al client
            ws.isAlive = false;
        });

        // Invia un messaggio di benvenuto con un try-catch
        try {
            ws.send(JSON.stringify({
                type: 'connected',
                message: 'Connessione WebSocket stabilita'
            }));
        } catch (error) {
            console.error('Errore nell\'invio del messaggio di benvenuto:', error);
        }
    });

    // Funzione di heartbeat per evitare connessioni zombie
    const interval = setInterval(() => {
        wss.clients.forEach((ws) => {
            if (ws.isAlive === false) {
                console.log('Terminazione connessione inattiva');
                return ws.terminate();
            }

            // Impostiamo isAlive a false e aspettiamo un pong
            ws.isAlive = false;
            try {
                ws.ping();
            } catch (error) {
                console.error('Errore durante il ping:', error);
                ws.terminate();
            }
        });
    }, 30000); // Ogni 30 secondi

    // Pulizia dell'intervallo alla chiusura del server
    wss.on('close', () => {
        clearInterval(interval);
    });

    // Inizializza il server HTTP
    server.listen(PORT, (err) => {
        if (err) {
            console.error('Errore nell\'avvio del server:', err);
            return;
        }
        console.log(`> Server pronto su http://localhost:${PORT}`);
        console.log('> Server WebSocket attivo');
    });

    // Gestione corretta della terminazione del server
    ['SIGINT', 'SIGTERM'].forEach(signal => {
        process.on(signal, () => {
            console.log(`Ricevuto segnale ${signal}, chiusura del server...`);

            // Chiudi tutte le connessioni WebSocket
            if (wss) {
                wss.clients.forEach(client => {
                    try {
                        client.terminate();
                    } catch (error) {
                        console.error('Errore nella chiusura della connessione WebSocket:', error);
                    }
                });

                wss.close(() => {
                    console.log('Server WebSocket chiuso.');
                });
            }

            // Chiudi il server HTTP
            server.close(() => {
                console.log('Server HTTP chiuso.');
                process.exit(0);
            });

            // Timeout per forzare la chiusura se qualcosa va storto
            setTimeout(() => {
                console.error('Forzatura chiusura dopo timeout.');
                process.exit(1);
            }, 5000);
        });
    });
});

// Esporta la funzione di broadcast per altri moduli
module.exports = {
    broadcastToClients
};