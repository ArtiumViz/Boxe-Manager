// lib/casparcg/commands.ts
import { getCasparCGConnection } from './connection';
// Aggiunta a lib/casparcg/commands.ts
import { broadcastToClients } from '../websocket-server';

export async function playTemplate(templatePath: string, channel = 1, layer = 10, data: any = {}) {
    const caspar = getCasparCGConnection();
    try {
        await caspar.cgAdd(channel, layer, templatePath, 1, data);
        await caspar.cgPlay(channel, layer, 1);

        // Broadcast to WebSocket clients
        broadcastToClients({
            type: 'template_played',
            templatePath,
            channel,
            layer,
            data
        });

        return { success: true, message: 'Template started playing' };
    } catch (error) {
        console.error('Error playing template:', error);
        return { success: false, message: 'Failed to play template' };
    }
}

export async function updateTemplate(channel = 1, layer = 10, data: any = {}) {
    const caspar = getCasparCGConnection();
    try {
        await caspar.cgUpdate(channel, layer, 1, data);

        // Broadcast to WebSocket clients
        broadcastToClients({
            type: 'template_updated',
            channel,
            layer,
            data
        });

        return { success: true, message: 'Template updated' };
    } catch (error) {
        console.error('Error updating template:', error);
        return { success: false, message: 'Failed to update template' };
    }
}

export async function stopTemplate(channel = 1, layer = 10) {
    const caspar = getCasparCGConnection();
    try {
        await caspar.cgStop(channel, layer, 1);

        // Broadcast to WebSocket clients
        broadcastToClients({
            type: 'template_stopped',
            channel,
            layer
        });

        return { success: true, message: 'Template stopped' };
    } catch (error) {
        console.error('Error stopping template:', error);
        return { success: false, message: 'Failed to stop template' };
    }
}

export async function playTemplate(templatePath: string, channel = 1, layer = 10, data: any = {}) {
    const caspar = getCasparCGConnection();
    try {
        await caspar.cgAdd(channel, layer, templatePath, 1, data);
        await caspar.cgPlay(channel, layer, 1);
        return { success: true, message: 'Template started playing' };
    } catch (error) {
        console.error('Error playing template:', error);
        return { success: false, message: 'Failed to play template' };
    }
}

export async function updateTemplate(channel = 1, layer = 10, data: any = {}) {
    const caspar = getCasparCGConnection();
    try {
        await caspar.cgUpdate(channel, layer, 1, data);
        return { success: true, message: 'Template updated' };
    } catch (error) {
        console.error('Error updating template:', error);
        return { success: false, message: 'Failed to update template' };
    }
}

export async function stopTemplate(channel = 1, layer = 10) {
    const caspar = getCasparCGConnection();
    try {
        await caspar.cgStop(channel, layer, 1);
        return { success: true, message: 'Template stopped' };
    } catch (error) {
        console.error('Error stopping template:', error);
        return { success: false, message: 'Failed to stop template' };
    }
}