"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
import type { Match, Country, EventDay } from "@/lib/types"
import { Button } from "@/components/ui/button"
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { Loader2 } from "lucide-react"
import { toast } from "sonner"
import Image from "next/image"
import { format } from "date-fns"
import { it } from "date-fns/locale"

interface MatchFormProps {
    match?: Match
    eventDayId?: string
    eventDays: EventDay[]
}

const formSchema = z.object({
    eventDayId: z.string().min(1, "La giornata è obbligatoria"),
    name: z.string().min(1, "Il nome dell'incontro è obbligatorio"),
    tipoGara: z.string().min(1, "Il tipo di incontro è obbligatorio"),
    nomeCampionato: z.string().optional(),
    numeroRound: z.coerce.number().min(1, "Il numero di round deve essere almeno 1"),
    durataRound: z.string().min(1, "La durata del round è obbligatoria"),
    // Red Corner (ex Pugile 1)
    nomeRedCorner: z.string().min(1, "Il nome del Red Corner è obbligatorio"),
    ringnameRedCorner: z.string().optional(),
    vittorieRedCorner: z.coerce.number().min(0, "Il numero di vittorie non può essere negativo"),
    sconfitteRedCorner: z.coerce.number().min(0, "Il numero di sconfitte non può essere negativo"),
    pareggiRedCorner: z.coerce.number().min(0, "Il numero di pareggi non può essere negativo"),
    koRedCorner: z.coerce.number().min(0, "Il numero di KO non può essere negativo"),
    cittaRedCorner: z.string().min(1, "La città del Red Corner è obbligatoria"),
    nazionalitaRedCorner: z.string().min(1, "La nazionalità del Red Corner è obbligatoria"),
    etàRedCorner: z.string().min(1, "L'età del Red Corner è obbligatoria"),
    pesoRedCorner: z.string().min(1, "Il peso del Red Corner è obbligatorio"),
    altezzaRedCorner: z.string().min(1, "L'altezza del Red Corner è obbligatoria"),
    guardiaRedCorner: z.string().optional(),
    fotoRedCorner: z.string().optional(),
    // Blue Corner (ex Pugile 2)
    nomeBlueCorner: z.string().min(1, "Il nome del Blue Corner è obbligatorio"),
    ringnameBlueCorner: z.string().optional(),
    vittorieBlueCorner: z.coerce.number().min(0, "Il numero di vittorie non può essere negativo"),
    sconfitteBlueCorner: z.coerce.number().min(0, "Il numero di sconfitte non può essere negativo"),
    pareggiBlueCorner: z.coerce.number().min(0, "Il numero di pareggi non può essere negativo"),
    koBlueCorner: z.coerce.number().min(0, "Il numero di KO non può essere negativo"),
    cittaBlueCorner: z.string().min(1, "La città del Blue Corner è obbligatoria"),
    nazionalitaBlueCorner: z.string().min(1, "La nazionalità del Blue Corner è obbligatoria"),
    etàBlueCorner: z.string().min(1, "L'età del Blue Corner è obbligatoria"),
    pesoBlueCorner: z.string().min(1, "Il peso del Blue Corner è obbligatorio"),
    altezzaBlueCorner: z.string().min(1, "L'altezza del Blue Corner è obbligatoria"),
    guardiaBlueCorner: z.string().optional(),
    fotoBlueCorner: z.string().optional(),
})

export function MatchForm({ match, eventDayId, eventDays = [] }: MatchFormProps) {
    const router = useRouter()
    const [isLoading, setIsLoading] = useState(false)
    const [countries, setCountries] = useState<Country[]>([])
    const [uploadingRedCorner, setUploadingRedCorner] = useState(false)
    const [uploadingBlueCorner, setUploadingBlueCorner] = useState(false)
    const [previewRedCorner, setPreviewRedCorner] = useState<string | null>(match?.fotoRedCorner || null)
    const [previewBlueCorner, setPreviewBlueCorner] = useState<string | null>(match?.fotoBlueCorner || null)

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: match
            ? {
                eventDayId: match.eventDayId,
                name: match.name,
                tipoGara: match.tipoGara,
                nomeCampionato: match.nomeCampionato,
                numeroRound: match.numeroRound,
                durataRound: match.durataRound,
                // Red Corner
                nomeRedCorner: match.nomeRedCorner,
                ringnameRedCorner: match.ringnameRedCorner || "",
                vittorieRedCorner: match.vittorieRedCorner,
                sconfitteRedCorner: match.sconfitteRedCorner,
                pareggiRedCorner: match.pareggiRedCorner,
                koRedCorner: match.koRedCorner,
                cittaRedCorner: match.cittaRedCorner,
                nazionalitaRedCorner: match.nazionalitaRedCorner,
                etàRedCorner: match.etàRedCorner,
                pesoRedCorner: match.pesoRedCorner,
                altezzaRedCorner: match.altezzaRedCorner,
                guardiaRedCorner: match.guardiaRedCorner || "",
                fotoRedCorner: match.fotoRedCorner || "",
                // Blue Corner
                nomeBlueCorner: match.nomeBlueCorner,
                ringnameBlueCorner: match.ringnameBlueCorner || "",
                vittorieBlueCorner: match.vittorieBlueCorner,
                sconfitteBlueCorner: match.sconfitteBlueCorner,
                pareggiBlueCorner: match.pareggiBlueCorner,
                koBlueCorner: match.koBlueCorner,
                cittaBlueCorner: match.cittaBlueCorner,
                nazionalitaBlueCorner: match.nazionalitaBlueCorner,
                etàBlueCorner: match.etàBlueCorner,
                pesoBlueCorner: match.pesoBlueCorner,
                altezzaBlueCorner: match.altezzaBlueCorner,
                guardiaBlueCorner: match.guardiaBlueCorner || "",
                fotoBlueCorner: match.fotoBlueCorner || "",
            }
            : {
                eventDayId: eventDayId || "",
                name: "",
                tipoGara: "",
                nomeCampionato: "",
                numeroRound: 0,
                durataRound: "",
                // Red Corner
                nomeRedCorner: "",
                ringnameRedCorner: "",
                vittorieRedCorner: 0,
                sconfitteRedCorner: 0,
                pareggiRedCorner: 0,
                koRedCorner: 0,
                cittaRedCorner: "",
                nazionalitaRedCorner: "",
                etàRedCorner: "",
                pesoRedCorner: "",
                altezzaRedCorner: "",
                guardiaRedCorner: "",
                fotoRedCorner: "",
                // Blue Corner
                nomeBlueCorner: "",
                ringnameBlueCorner: "",
                vittorieBlueCorner: 0,
                sconfitteBlueCorner: 0,
                pareggiBlueCorner: 0,
                koBlueCorner: 0,
                cittaBlueCorner: "",
                nazionalitaBlueCorner: "",
                etàBlueCorner: "",
                pesoBlueCorner: "",
                altezzaBlueCorner: "",
                guardiaBlueCorner: "",
                fotoBlueCorner: "",
            },
    })

    // Load countries
    useEffect(() => {
        async function fetchCountries() {
            try {
                const response = await fetch("/api/countries")
                if (response.ok) {
                    const data = await response.json()
                    setCountries(data)
                }
            } catch (error) {
                console.error("Error fetching countries:", error)
            }
        }

        fetchCountries()
    }, [])

    // Update flag URLs when countries change
    useEffect(() => {
        const watchNazionalitaRedCorner = form.watch("nazionalitaRedCorner")
        const watchNazionalitaBlueCorner = form.watch("nazionalitaBlueCorner")

        if (watchNazionalitaRedCorner && countries.length > 0) {
            const country = countries.find((c) => c.name === watchNazionalitaRedCorner)
            if (country) {
                form.setValue("svgRedCorner", country.flag)
            }
        }

        if (watchNazionalitaBlueCorner && countries.length > 0) {
            const country = countries.find((c) => c.name === watchNazionalitaBlueCorner)
            if (country) {
                form.setValue("svgBlueCorner", country.flag)
            }
        }
    }, [countries, form])

    async function onSubmit(values: z.infer<typeof formSchema>) {
        setIsLoading(true)

        try {
            // Format the record strings
            const formattedValues = {
                ...values,
                recordRedCorner: `${values.vittorieRedCorner}W-${values.sconfitteRedCorner}L-${values.pareggiRedCorner}D`,
                recordBlueCorner: `${values.vittorieBlueCorner}W-${values.sconfitteBlueCorner}L-${values.pareggiBlueCorner}D`,
            }

            const endpoint = match ? `/api/matches/${match.id}` : "/api/matches"
            const method = match ? "PUT" : "POST"

            const response = await fetch(endpoint, {
                method,
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(formattedValues),
            })

            if (!response.ok) {
                throw new Error("Impossibile salvare l'incontro")
            }

            toast.success(match ? "Incontro aggiornato con successo" : "Incontro creato con successo")
            router.push(`/event-days/${values.eventDayId}`)
            router.refresh()
        } catch (error) {
            console.error("Errore durante il salvataggio dell'incontro:", error)
            toast.error("Impossibile salvare l'incontro")
        } finally {
            setIsLoading(false)
        }
    }

    const handleCancel = () => {
        // Se stiamo modificando un match esistente, torna alla giornata
        if (match?.eventDayId) {
            router.push(`/event-days/${match.eventDayId}`)
        }
        // Se stiamo creando un nuovo match e abbiamo un eventDayId valido, torna alla giornata
        else if (eventDayId && eventDays.some(ed => ed.id === eventDayId)) {
            router.push(`/event-days/${eventDayId}`)
        }
        // Altrimenti torna alla homepage
        else {
            router.push("/")
        }
    }

    const handleFileUpload = async (file: File, corner: "RedCorner" | "BlueCorner") => {
        if (!file) return

        if (corner === "RedCorner") {
            setUploadingRedCorner(true)
        } else {
            setUploadingBlueCorner(true)
        }

        try {
            const formData = new FormData()
            formData.append("file", file)
            formData.append("player", corner)

            // Get the match name for the file path
            const matchName = form.getValues("name")
            if (matchName) {
                formData.append("matchName", matchName)
            } else {
                toast.error("Inserisci prima il nome dell'incontro")
                return
            }

            const response = await fetch("/api/upload", {
                method: "POST",
                body: formData,
            })

            if (!response.ok) {
                throw new Error("Impossibile caricare l'immagine")
            }

            const data = await response.json()

            if (corner === "RedCorner") {
                form.setValue("fotoRedCorner", data.url)
                setPreviewRedCorner(data.url)
            } else {
                form.setValue("fotoBlueCorner", data.url)
                setPreviewBlueCorner(data.url)
            }

            toast.success("Immagine caricata con successo")
        } catch (error) {
            console.error("Errore durante il caricamento dell'immagine:", error)
            toast.error("Impossibile caricare l'immagine")
        } finally {
            if (corner === "RedCorner") {
                setUploadingRedCorner(false)
            } else {
                setUploadingBlueCorner(false)
            }
        }
    }

    return (
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                <FormField
                    control={form.control}
                    name="eventDayId"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Giornata</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Seleziona giornata" />
                                    </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                    {Array.isArray(eventDays) &&
                                        eventDays.map((eventDay) => (
                                            <SelectItem key={eventDay.id} value={eventDay.id}>
                                                {format(new Date(eventDay.date), "EEEE d MMMM yyyy", { locale: it })} - {eventDay.location}
                                            </SelectItem>
                                        ))}
                                </SelectContent>
                            </Select>
                            <FormDescription>La giornata in cui si svolgerà l'incontro</FormDescription>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                <div className="grid gap-6 md:grid-cols-2">
                    <FormField
                        control={form.control}
                        name="name"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Nome Incontro</FormLabel>
                                <FormControl>
                                    <Input placeholder="es. Gara1" {...field} />
                                </FormControl>
                                <FormDescription>L'identificatore univoco per questo incontro</FormDescription>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="tipoGara"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Tipo Incontro</FormLabel>
                                <FormControl>
                                    <Input placeholder="es. Peso Medio Massimi 6x3" {...field} />
                                </FormControl>
                                <FormDescription>Il tipo e il formato dell'incontro</FormDescription>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="nomeCampionato"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Nome Campionato (Opzionale)</FormLabel>
                                <FormControl>
                                    <Input placeholder="es. Campionato Nazionale" {...field} />
                                </FormControl>
                                <FormDescription>Il nome del campionato se applicabile</FormDescription>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                </div>

                <div className="grid gap-6 md:grid-cols-2">
                    <FormField
                        control={form.control}
                        name="numeroRound"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Numero di Round</FormLabel>
                                <FormControl>
                                    <Input type="number" min="1" placeholder="es. 6" {...field} />
                                </FormControl>
                                <FormDescription>Il numero di round previsti per l'incontro</FormDescription>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="durataRound"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Durata Round</FormLabel>
                                <FormControl>
                                    <Input placeholder="es. 3 minuti" {...field} />
                                </FormControl>
                                <FormDescription>La durata di ogni round</FormDescription>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                </div>

                <div className="space-y-6">
                    <h3 className="text-lg font-medium text-red-600">Red Corner</h3>
                    <div className="grid gap-6 md:grid-cols-2">
                        <FormField
                            control={form.control}
                            name="nomeRedCorner"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Nome</FormLabel>
                                    <FormControl>
                                        <Input placeholder="Nome Red Corner" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="ringnameRedCorner"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Ring Name (Opzionale)</FormLabel>
                                    <FormControl>
                                        <Input placeholder="Ring name Red Corner" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <div className="grid grid-cols-4 gap-4">
                            <FormField
                                control={form.control}
                                name="vittorieRedCorner"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Vittorie</FormLabel>
                                        <FormControl>
                                            <Input type="number" min="0" placeholder="0" {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="sconfitteRedCorner"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Sconfitte</FormLabel>
                                        <FormControl>
                                            <Input type="number" min="0" placeholder="0" {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="pareggiRedCorner"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Pareggi</FormLabel>
                                        <FormControl>
                                            <Input type="number" min="0" placeholder="0" {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="koRedCorner"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>KO</FormLabel>
                                        <FormControl>
                                            <Input type="number" min="0" placeholder="0" {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                        </div>
                        <FormField
                            control={form.control}
                            name="cittaRedCorner"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Città</FormLabel>
                                    <FormControl>
                                        <Input placeholder="Città Red Corner" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="nazionalitaRedCorner"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Nazionalità</FormLabel>
                                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                                        <FormControl>
                                            <SelectTrigger>
                                                <SelectValue placeholder="Seleziona nazionalità" />
                                            </SelectTrigger>
                                        </FormControl>
                                        <SelectContent>
                                            {countries.map((country) => (
                                                <SelectItem key={country.code} value={country.name}>
                                                    {country.name}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="etàRedCorner"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Età</FormLabel>
                                    <FormControl>
                                        <Input placeholder="Età Red Corner" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="pesoRedCorner"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Peso</FormLabel>
                                    <FormControl>
                                        <Input placeholder="Peso Red Corner" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="altezzaRedCorner"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Altezza</FormLabel>
                                    <FormControl>
                                        <Input placeholder="Altezza Red Corner" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="guardiaRedCorner"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Posizione di Guardia (Opzionale)</FormLabel>
                                    <FormControl>
                                        <Input placeholder="es. Orthodox, Southpaw" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="fotoRedCorner"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Foto</FormLabel>
                                    <div className="space-y-4">
                                        {previewRedCorner && (
                                            <div className="relative h-40 w-40 overflow-hidden rounded-md border">
                                                <Image
                                                    src={previewRedCorner || "/placeholder.svg"}
                                                    alt="Foto Red Corner"
                                                    fill
                                                    className="object-cover"
                                                />
                                            </div>
                                        )}
                                        <div className="flex items-center gap-4">
                                            <FormControl>
                                                <Input type="hidden" {...field} />
                                            </FormControl>
                                            <div className="flex items-center gap-2">
                                                <Input
                                                    type="file"
                                                    accept="image/*"
                                                    disabled={uploadingRedCorner}
                                                    onChange={(e) => {
                                                        if (e.target.files && e.target.files[0]) {
                                                            handleFileUpload(e.target.files[0], "RedCorner")
                                                        }
                                                    }}
                                                    className="max-w-xs"
                                                />
                                                {uploadingRedCorner && <Loader2 className="h-4 w-4 animate-spin" />}
                                            </div>
                                        </div>
                                    </div>
                                    <FormDescription>Carica una foto del Red Corner (opzionale)</FormDescription>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                    </div>
                </div>

                <div className="space-y-6">
                    <h3 className="text-lg font-medium text-blue-600">Blue Corner</h3>
                    <div className="grid gap-6 md:grid-cols-2">
                        <FormField
                            control={form.control}
                            name="nomeBlueCorner"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Nome</FormLabel>
                                    <FormControl>
                                        <Input placeholder="Nome Blue Corner" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="ringnameBlueCorner"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Ring Name (Opzionale)</FormLabel>
                                    <FormControl>
                                        <Input placeholder="Ring name Blue Corner" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <div className="grid grid-cols-4 gap-4">
                            <FormField
                                control={form.control}
                                name="vittorieBlueCorner"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Vittorie</FormLabel>
                                        <FormControl>
                                            <Input type="number" min="0" placeholder="0" {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="sconfitteBlueCorner"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Sconfitte</FormLabel>
                                        <FormControl>
                                            <Input type="number" min="0" placeholder="0" {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="pareggiBlueCorner"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Pareggi</FormLabel>
                                        <FormControl>
                                            <Input type="number" min="0" placeholder="0" {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="koBlueCorner"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>KO</FormLabel>
                                        <FormControl>
                                            <Input type="number" min="0" placeholder="0" {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                        </div>
                        <FormField
                            control={form.control}
                            name="cittaBlueCorner"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Città</FormLabel>
                                    <FormControl>
                                        <Input placeholder="Città Blue Corner" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="nazionalitaBlueCorner"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Nazionalità</FormLabel>
                                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                                        <FormControl>
                                            <SelectTrigger>
                                                <SelectValue placeholder="Seleziona nazionalità" />
                                            </SelectTrigger>
                                        </FormControl>
                                        <SelectContent>
                                            {countries.map((country) => (
                                                <SelectItem key={country.code} value={country.name}>
                                                    {country.name}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="etàBlueCorner"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Età</FormLabel>
                                    <FormControl>
                                        <Input placeholder="Età Blue Corner" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="pesoBlueCorner"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Peso</FormLabel>
                                    <FormControl>
                                        <Input placeholder="Peso Blue Corner" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="altezzaBlueCorner"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Altezza</FormLabel>
                                    <FormControl>
                                        <Input placeholder="Altezza Blue Corner" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="guardiaBlueCorner"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Posizione di Guardia (Opzionale)</FormLabel>
                                    <FormControl>
                                        <Input placeholder="es. Orthodox, Southpaw" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="fotoBlueCorner"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Foto</FormLabel>
                                    <div className="space-y-4">
                                        {previewBlueCorner && (
                                            <div className="relative h-40 w-40 overflow-hidden rounded-md border">
                                                <Image
                                                    src={previewBlueCorner || "/placeholder.svg"}
                                                    alt="Foto Blue Corner"
                                                    fill
                                                    className="object-cover"
                                                />
                                            </div>
                                        )}
                                        <div className="flex items-center gap-4">
                                            <FormControl>
                                                <Input type="hidden" {...field} />
                                            </FormControl>
                                            <div className="flex items-center gap-2">
                                                <Input
                                                    type="file"
                                                    accept="image/*"
                                                    disabled={uploadingBlueCorner}
                                                    onChange={(e) => {
                                                        if (e.target.files && e.target.files[0]) {
                                                            handleFileUpload(e.target.files[0], "BlueCorner")
                                                        }
                                                    }}
                                                    className="max-w-xs"
                                                />
                                                {uploadingBlueCorner && <Loader2 className="h-4 w-4 animate-spin" />}
                                            </div>
                                        </div>
                                    </div>
                                    <FormDescription>Carica una foto del Blue Corner (opzionale)</FormDescription>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                    </div>
                </div>

                <div className="flex justify-end gap-4">
                    <Button
                        type="button"
                        variant="outline"
                        onClick={handleCancel}
                        disabled={isLoading}
                    >
                        Annulla
                    </Button>
                    <Button type="submit" disabled={isLoading}>
                        {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                        {match ? "Aggiorna Incontro" : "Crea Incontro"}
                    </Button>
                </div>
            </form>
        </Form>
    )
}
