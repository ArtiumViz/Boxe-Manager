import Link from "next/link";
import { getTemplates } from "@/lib/loopic/template";
import { Button } from "@/components/ui/button";
import TemplateCard from "@/components/template-card";

// Definisci la funzione del componente correttamente
export default async function GraphicsPage() {
    const templates = await getTemplates();

    return (
        <main className="container py-10">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h1 className="text-3xl font-bold mb-2">Grafiche</h1>
                    <p className="text-muted-foreground">
                        Gestisci i tuoi template grafici per CasparCG o Singular.Live
                    </p>
                </div>
                <Button asChild>
                    <Link href="/graphics/new">Crea Nuovo Template</Link>
                </Button>
            </div>

            {templates.length === 0 ? (
                <div className="border rounded-lg p-8 text-center">
                    <h2 className="text-xl font-semibold mb-2">Nessun template trovato</h2>
                    <p className="text-muted-foreground mb-4">
                        Inizia creando il tuo primo template grafico.
                    </p>
                    <Button asChild>
                        <Link href="/graphics/new">Crea Template</Link>
                    </Button>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {templates.map((template) => (
                        <TemplateCard key={template.id} template={template} />
                    ))}
                </div>
            )}
        </main>
    );
}