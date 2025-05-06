// app/graphics/playout/[id]/page.tsx
import { getTemplate } from "@/lib/loopic/template"
import { notFound } from "next/navigation"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"
import { PlayoutControls } from "@/components/graphics/playout-controls"

interface PlayoutPageProps {
    params: {
        id: string
    }
}

export default async function PlayoutPage({ params }: PlayoutPageProps) {
    const template = await getTemplate(params.id)

    if (!template) {
        notFound()
    }

    return (
        <main className="container py-10">
            <div className="mb-6">
                <Button variant="outline" size="sm" asChild>
                    <Link href="/graphics">
                        <ArrowLeft className="mr-2 h-4 w-4" />
                        Torna alle Grafiche
                    </Link>
                </Button>
            </div>

            <div className="grid gap-6">
                <PlayoutControls
                    templateId={template.id}
                    templateName={template.name}
                    templateDefinition={template.definition}
                />
            </div>
        </main>
    )
}