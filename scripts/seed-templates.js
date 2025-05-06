// scripts/seed-templates.js
const { PrismaClient } = require('@prisma/client');
const { CORNER_TEMPLATE, COUNTDOWN_TEMPLATE, SCORECARD_TEMPLATE, RING_INTRO_TEMPLATE } = require('../lib/loopic/definitions');

const prisma = new PrismaClient();

async function main() {
    console.log('Seeding template data...');

    // Crea i template predefiniti
    const templates = [
        {
            name: 'Corner Graphics',
            description: 'Template per le grafiche degli angoli dei pugili (blu/rosso)',
            templatePath: 'boxe/corner',
            definition: CORNER_TEMPLATE,
            category: 'corner'
        },
        {
            name: 'Round Countdown',
            description: 'Countdown e timer per i round',
            templatePath: 'boxe/countdown',
            definition: COUNTDOWN_TEMPLATE,
            category: 'timing'
        },
        {
            name: 'Scorecard',
            description: 'Scheda punteggio per i pugili',
            templatePath: 'boxe/scorecard',
            definition: SCORECARD_TEMPLATE,
            category: 'scores'
        },
        {
            name: 'Ring Intro',
            description: 'Introduzione dei pugili prima del match',
            templatePath: 'boxe/intro',
            definition: RING_INTRO_TEMPLATE,
            category: 'intro'
        }
    ];

    // Inserisci i template nel database
    for (const template of templates) {
        const existingTemplate = await prisma.graphicTemplate.findFirst({
            where: {
                name: template.name
            }
        });

        if (existingTemplate) {
            console.log(`Template "${template.name}" already exists, updating...`);
            await prisma.graphicTemplate.update({
                where: { id: existingTemplate.id },
                data: template
            });
        } else {
            console.log(`Creating template "${template.name}"...`);
            await prisma.graphicTemplate.create({
                data: template
            });
        }
    }

    console.log('Seeding completed successfully!');
}

main()
    .catch((e) => {
        console.error('Error during seeding:', e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });