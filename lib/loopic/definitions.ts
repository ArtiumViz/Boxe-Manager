// lib/loopic/definitions.ts
export const CORNER_TEMPLATE = {
    name: "Corner Graphics",
    fields: [
        {
            id: "boxerName",
            label: "Nome Pugile",
            type: "text",
            default: "Nome Pugile"
        },
        {
            id: "record",
            label: "Record",
            type: "text",
            default: "0W-0L-0D"
        },
        {
            id: "cornerColor",
            label: "Colore Angolo",
            type: "select",
            options: ["blue", "red"],
            default: "blue"
        },
        {
            id: "boxerImage",
            label: "Immagine Pugile",
            type: "image",
            default: ""
        }
    ],
    layers: [
        {
            id: "background",
            type: "rectangle",
            properties: {
                x: 0,
                y: 0,
                width: "100%",
                height: "100%",
                fill: "{{cornerColor}}"
            }
        },
        {
            id: "nameText",
            type: "text",
            properties: {
                x: 20,
                y: 20,
                text: "{{boxerName}}",
                fontSize: 36,
                fill: "white"
            }
        },
        {
            id: "recordText",
            type: "text",
            properties: {
                x: 20,
                y: 70,
                text: "{{record}}",
                fontSize: 24,
                fill: "white"
            }
        },
        {
            id: "boxerImageContainer",
            type: "image",
            properties: {
                x: 350,
                y: 10,
                width: 120,
                height: 120,
                source: "{{boxerImage}}"
            }
        }
    ]
};

export const COUNTDOWN_TEMPLATE = {
    name: "Round Countdown",
    fields: [
        {
            id: "roundNumber",
            label: "Numero Round",
            type: "number",
            default: 1
        },
        {
            id: "totalRounds",
            label: "Totale Round",
            type: "number",
            default: 12
        },
        {
            id: "timeRemaining",
            label: "Tempo Rimanente",
            type: "text",
            default: "3:00"
        }
    ],
    layers: [
        {
            id: "background",
            type: "rectangle",
            properties: {
                x: 0,
                y: 0,
                width: "100%",
                height: "100%",
                fill: "rgba(0,0,0,0.8)"
            }
        },
        {
            id: "roundText",
            type: "text",
            properties: {
                x: "50%",
                y: 50,
                text: "Round {{roundNumber}}/{{totalRounds}}",
                fontSize: 42,
                fill: "white",
                align: "center"
            }
        },
        {
            id: "timerText",
            type: "text",
            properties: {
                x: "50%",
                y: 120,
                text: "{{timeRemaining}}",
                fontSize: 64,
                fill: "white",
                align: "center"
            }
        }
    ]
};

export const SCORECARD_TEMPLATE = {
    name: "Scorecard",
    fields: [
        {
            id: "boxer1Name",
            label: "Nome Pugile 1",
            type: "text",
            default: "Pugile 1"
        },
        {
            id: "boxer2Name",
            label: "Nome Pugile 2",
            type: "text",
            default: "Pugile 2"
        },
        {
            id: "boxer1Score",
            label: "Punteggio Pugile 1",
            type: "number",
            default: 0
        },
        {
            id: "boxer2Score",
            label: "Punteggio Pugile 2",
            type: "number",
            default: 0
        }
    ],
    layers: [
        {
            id: "background",
            type: "rectangle",
            properties: {
                x: 0,
                y: 0,
                width: "100%",
                height: "100%",
                fill: "rgba(0,0,0,0.8)"
            }
        },
        {
            id: "boxer1NameText",
            type: "text",
            properties: {
                x: 50,
                y: 40,
                text: "{{boxer1Name}}",
                fontSize: 32,
                fill: "white"
            }
        },
        {
            id: "boxer2NameText",
            type: "text",
            properties: {
                x: 50,
                y: 100,
                text: "{{boxer2Name}}",
                fontSize: 32,
                fill: "white"
            }
        },
        {
            id: "boxer1ScoreText",
            type: "text",
            properties: {
                x: 350,
                y: 40,
                text: "{{boxer1Score}}",
                fontSize: 32,
                fill: "white",
                align: "right"
            }
        },
        {
            id: "boxer2ScoreText",
            type: "text",
            properties: {
                x: 350,
                y: 100,
                text: "{{boxer2Score}}",
                fontSize: 32,
                fill: "white",
                align: "right"
            }
        }
    ]
};

export const RING_INTRO_TEMPLATE = {
    name: "Ring Intro",
    fields: [
        {
            id: "matchName",
            label: "Nome del Match",
            type: "text",
            default: "Titolo Mondiale"
        },
        {
            id: "boxer1",
            label: "Pugile 1",
            type: "object",
            properties: {
                name: { type: "text", default: "Nome Pugile 1" },
                record: { type: "text", default: "30W-0L-0D" },
                country: { type: "text", default: "Italia" },
                image: { type: "image", default: "" }
            }
        },
        {
            id: "boxer2",
            label: "Pugile 2",
            type: "object",
            properties: {
                name: { type: "text", default: "Nome Pugile 2" },
                record: { type: "text", default: "25W-2L-1D" },
                country: { type: "text", default: "USA" },
                image: { type: "image", default: "" }
            }
        }
    ],
    layers: [
        {
            id: "background",
            type: "rectangle",
            properties: {
                x: 0,
                y: 0,
                width: "100%",
                height: "100%",
                fill: "linear-gradient(to bottom, #000000, #222222)"
            }
        },
        {
            id: "matchNameText",
            type: "text",
            properties: {
                x: "50%",
                y: 50,
                text: "{{matchName}}",
                fontSize: 36,
                fill: "white",
                align: "center"
            }
        },
        {
            id: "vsText",
            type: "text",
            properties: {
                x: "50%",
                y: "50%",
                text: "VS",
                fontSize: 48,
                fill: "gold",
                align: "center"
            }
        },
        {
            id: "boxer1Container",
            type: "group",
            properties: {
                x: 100,
                y: 150
            },
            children: [
                {
                    id: "boxer1NameText",
                    type: "text",
                    properties: {
                        x: 0,
                        y: 0,
                        text: "{{boxer1.name}}",
                        fontSize: 32,
                        fill: "white"
                    }
                },
                {
                    id: "boxer1RecordText",
                    type: "text",
                    properties: {
                        x: 0,
                        y: 50,
                        text: "{{boxer1.record}}",
                        fontSize: 24,
                        fill: "white"
                    }
                },
                {
                    id: "boxer1CountryText",
                    type: "text",
                    properties: {
                        x: 0,
                        y: 90,
                        text: "{{boxer1.country}}",
                        fontSize: 20,
                        fill: "white"
                    }
                }
            ]
        },
        {
            id: "boxer2Container",
            type: "group",
            properties: {
                x: 600,
                y: 150
            },
            children: [
                {
                    id: "boxer2NameText",
                    type: "text",
                    properties: {
                        x: 0,
                        y: 0,
                        text: "{{boxer2.name}}",
                        fontSize: 32,
                        fill: "white",
                        align: "right"
                    }
                },
                {
                    id: "boxer2RecordText",
                    type: "text",
                    properties: {
                        x: 0,
                        y: 50,
                        text: "{{boxer2.record}}",
                        fontSize: 24,
                        fill: "white",
                        align: "right"
                    }
                },
                {
                    id: "boxer2CountryText",
                    type: "text",
                    properties: {
                        x: 0,
                        y: 90,
                        text: "{{boxer2.country}}",
                        fontSize: 20,
                        fill: "white",
                        align: "right"
                    }
                }
            ]
        }
    ]
};

export const DEFAULT_TEMPLATES = [
    CORNER_TEMPLATE,
    COUNTDOWN_TEMPLATE,
    SCORECARD_TEMPLATE,
    RING_INTRO_TEMPLATE
];