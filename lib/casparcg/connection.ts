
import { CasparCG } from 'casparcg-connection';

let casparConnection: CasparCG | null = null;

export function initCasparCGConnection() {
    if (casparConnection) return casparConnection;

    try {
        casparConnection = new CasparCG({
            host: process.env.CASPARCG_HOST || 'localhost',
            port: Number(process.env.CASPARCG_PORT) || 5250,
            autoConnect: true,
        });

        console.log('CasparCG connection initialized');
        return casparConnection;
    } catch (error) {
        console.error('Failed to initialize CasparCG connection:', error);
        throw error;
    }
}

export function getCasparCGConnection() {
    if (!casparConnection) {
        return initCasparCGConnection();
    }
    return casparConnection;
}