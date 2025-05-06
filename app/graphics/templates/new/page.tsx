// app/graphics/templates/new/page.tsx
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"
import { TemplateEditor } from "@/components/graphics/template-editor"
import { CORNER_TEMPLATE } from "@/lib/loopic/definitions"

export default function NewTemplatePage() {
    return (
        <main className="container py-10">
            <div className="flex flex-col gap-8">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <Button variant="ghost" size="sm" asChild>
                            <Link href="/graphics">
                                <ArrowLeft className="h-4 w-4" />
                                <span className="ml-2">Torna alle Grafiche</span>
                            </Link>
                        </Button>
                    </div>
                </div>

                <div>
                    <h1 className="text-3xl font-bold tracking-tight mb-2">Crea Nuovo Template</h1>
                    <p className="text-muted-foreground mb-6">Crea un nuovo template per le grafiche di boxe</p>
                </div>

                <TemplateEditor defaultValues={{ definition: CORNER_TEMPLATE }} />
            </div>
        </main>
    )
}