// lib/loopic/template.ts
import { db } from '@/lib/db';

export interface LoopicTemplate {
    id: string;
    name: string;
    description?: string;
    templatePath: string;
    definition: any;
    createdAt: Date;
    updatedAt: Date;
}

export async function getTemplates(): Promise<LoopicTemplate[]> {
    try {
        const templates = await db.graphicTemplate.findMany({
            orderBy: {
                createdAt: 'desc',
            },
        });
        return templates;
    } catch (error) {
        console.error('Failed to fetch templates:', error);
        return [];
    }
}

export async function getTemplate(id: string): Promise<LoopicTemplate | null> {
    try {
        const template = await db.graphicTemplate.findUnique({
            where: { id },
        });
        return template;
    } catch (error) {
        console.error(`Failed to fetch template with ID ${id}:`, error);
        return null;
    }
}

export async function createTemplate(data: Omit<LoopicTemplate, 'id' | 'createdAt' | 'updatedAt'>): Promise<LoopicTemplate | null> {
    try {
        const template = await db.graphicTemplate.create({
            data,
        });
        return template;
    } catch (error) {
        console.error('Failed to create template:', error);
        return null;
    }
}

export async function updateTemplate(id: string, data: Partial<LoopicTemplate>): Promise<LoopicTemplate | null> {
    try {
        const template = await db.graphicTemplate.update({
            where: { id },
            data,
        });
        return template;
    } catch (error) {
        console.error(`Failed to update template with ID ${id}:`, error);
        return null;
    }
}

export async function deleteTemplate(id: string): Promise<boolean> {
    try {
        await db.graphicTemplate.delete({
            where: { id },
        });
        return true;
    } catch (error) {
        console.error(`Failed to delete template with ID ${id}:`, error);
        return false;
    }
}