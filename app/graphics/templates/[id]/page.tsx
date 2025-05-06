// app/graphics/templates/[id]/page.tsx
import { getTemplate } from "@/lib/loopic/template"
import { notFound } from "next/navigation"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"
import { TemplateEditor } from "@/components/graphics/template-editor"

interface EditTemplatePageProps {
    params: {
        id: string
    }
}

export default async function EditTemplatePage({ params }: EditTemplatePageProps) {
    const template = await getTemplate(params.id)

    if (!template) {
        notFound()
    }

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
                    <h1 className="text-3xl font-bold tracking-tight mb-2">Modifica Template</h1>
                    <p className="text-muted-foreground mb-6">Modifica il template {template.name}</p>
                </div>

                <TemplateEditor templateId={params.id} defaultValues={template} />
            </div>
        </main>
    )
}