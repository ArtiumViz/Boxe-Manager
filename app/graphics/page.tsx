// app/graphics/page.tsx
import Link from "next/link"
import { getTemplates } from "@/lib/loopic/template"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowRight, PlusCircle } from "lucide-react"
import { LiveStatus } from "@/components/graphics/live-status"

export default async function GraphicsPage() {
    const templates = await getTemplates()

    return (
        <main className="container py-10">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h1 className="text-3xl font-bold mb-2">Grafiche</h1>
                    <p className="text-muted-foreground">Gestisci e manda in onda le grafiche per gli incontri di boxe</p>
                </div>
                <Button asChild>
                    <Link href="/graphics/templates/new">
                        <PlusCircle className="mr-2 h-4 w-4" />
                        Crea Nuovo Template
                    </Link>
                </Button>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
                <div className="md:col-span-2">
                    <div className="grid gap-6 md:grid-cols-2">
                        {templates.length === 0 ? (
                            <div className="md:col-span-2 text-center p-12 border rounded-lg">
                                <h3 className="text-lg font-medium mb-2">Nessun template trovato</h3>
                                <p className="text-muted-foreground mb-4">Crea un nuovo template grafico per iniziare</p>
                                <Button asChild>
                                    <Link href="/graphics/templates/new">
                                        <PlusCircle className="mr-2 h-4 w-4" />
                                        Crea Template
                                    </Link>
                                </Button>
                            </div>
                        ) : (
                            templates.map((template) => (
                                <Card key={template.id}>
                                    <CardHeader>
                                        <CardTitle>{template.name}</CardTitle>
                                        <CardDescription>{template.description || "Nessuna descrizione"}</CardDescription>
                                    </CardHeader>
                                    <CardContent>
                                        <p className="text-sm text-muted-foreground">
                                            Percorso: <code className="bg-muted p-1 rounded">{template.templatePath}</code>
                                        </p>
                                        <p className="text-sm text-muted-foreground mt-2">
                                            Categoria: <span className="bg-primary/10 px-2 py-0.5 rounded-full text-xs">{template.category}</span>
                                        </p>
                                    </CardContent>
                                    <CardFooter className="flex justify-between">
                                        <Button variant="outline" asChild>
                                            <Link href={`/graphics/templates/${template.id}`}>
                                                Modifica
                                            </Link>
                                        </Button>
                                        <Button asChild>
                                            <Link href={`/graphics/playout/${template.id}`}>
                                                Vai al Playout <ArrowRight className="ml-2 h-4 w-4" />
                                            </Link>
                                        </Button>
                                    </CardFooter>
                                </Card>
                            ))
                        )}
                    </div>
                </div>
                <div>
                    <LiveStatus />