"use client";

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MoreHorizontal, Play, Settings, Edit, Trash } from "lucide-react";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { formatDistanceToNow } from "date-fns";
import { it } from "date-fns/locale";
import Link from "next/link";

// Definisci l'interfaccia Template basata su LoopicTemplate
interface Template {
    id: string;
    name: string;
    description?: string;
    templatePath: string;
    createdAt: Date;
    updatedAt: Date;
}

interface TemplateCardProps {
    template: Template;
}

export default function TemplateCard({ template }: TemplateCardProps) {
    const router = useRouter();
    const [isDeleting, setIsDeleting] = useState(false);

    const handleDelete = async () => {
        if (confirm(`Sei sicuro di voler eliminare il template "${template.name}"?`)) {
            setIsDeleting(true);
            try {
                const response = await fetch(`/api/templates/${template.id}`, {
                    method: "DELETE",
                });

                if (response.ok) {
                    router.refresh();
                } else {
                    alert("Errore durante l'eliminazione del template");
                }
            } catch (error) {
                console.error("Errore durante l'eliminazione:", error);
                alert("Si è verificato un errore");
            } finally {
                setIsDeleting(false);
            }
        }
    };

    return (
        <Card className="flex flex-col h-full">
            <CardHeader>
                <div className="flex justify-between items-start">
                    <div>
                        <CardTitle className="text-xl">{template.name}</CardTitle>
                        <CardDescription>
                            Aggiornato {formatDistanceToNow(new Date(template.updatedAt), { locale: it, addSuffix: true })}
                        </CardDescription>
                    </div>
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon">
                                <MoreHorizontal className="h-5 w-5" />
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                            <DropdownMenuLabel>Azioni</DropdownMenuLabel>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem asChild>
                                <Link href={`/graphics/${template.id}/play`} className="flex items-center">
                                    <Play className="w-4 h-4 mr-2" />
                                    Avvia
                                </Link>
                            </DropdownMenuItem>
                            <DropdownMenuItem asChild>
                                <Link href={`/graphics/${template.id}/edit`} className="flex items-center">
                                    <Edit className="w-4 h-4 mr-2" />
                                    Modifica
                                </Link>
                            </DropdownMenuItem>
                            <DropdownMenuItem asChild>
                                <Link href={`/graphics/${template.id}/settings`} className="flex items-center">
                                    <Settings className="w-4 h-4 mr-2" />
                                    Impostazioni
                                </Link>
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem onClick={handleDelete} disabled={isDeleting} className="text-destructive">
                                <Trash className="w-4 h-4 mr-2" />
                                {isDeleting ? "Eliminazione..." : "Elimina"}
                            </DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>
            </CardHeader>
            <CardContent className="flex-grow">
                <p className="text-sm text-muted-foreground">
                    {template.description || "Nessuna descrizione disponibile"}
                </p>
            </CardContent>
            <CardFooter className="flex justify-between">
                <Button variant="outline" size="sm" asChild>
                    <Link href={`/graphics/${template.id}/edit`}>Modifica</Link>
                </Button>
                <Button size="sm" asChild>
                    <Link href={`/graphics/${template.id}/play`}>Avvia</Link>
                </Button>
            </CardFooter>
        </Card>
    );
}