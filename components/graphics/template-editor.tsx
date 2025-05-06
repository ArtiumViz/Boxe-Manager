// components/graphics/template-editor.tsx
"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent } from "@/components/ui/card"
import { toast } from "sonner"
import { Loader2 } from "lucide-react"

interface TemplateEditorProps {
    templateId?: string
    defaultValues?: any
    onSave?: (data: any) => void
}

export function TemplateEditor({ templateId, defaultValues, onSave }: TemplateEditorProps) {
    const [isLoading, setIsLoading] = useState(false)
    const [template, setTemplate] = useState<any>({
        name: "",
        description: "",
        templatePath: "",
        definition: {},
        category: "general",
        ...defaultValues
    })

    useEffect(() => {
        if (templateId) {
            fetchTemplate(templateId)
        }
    }, [templateId])

    const fetchTemplate = async (id: string) => {
        try {
            setIsLoading(true)
            const response = await fetch(`/api/templates/${id}`)

            if (!response.ok) {
                throw new Error("Failed to fetch template")
            }

            const data = await response.json()
            setTemplate(data)
        } catch (error) {
            console.error("Error fetching template:", error)
            toast.error("Failed to load template")
        } finally {
            setIsLoading(false)
        }
    }

    const handleInputChange = (field: string, value: any) => {
        setTemplate(prev => ({ ...prev, [field]: value }))
    }

    const handleDefinitionChange = (value: string) => {
        try {
            const parsedJson = JSON.parse(value)
            setTemplate(prev => ({ ...prev, definition: parsedJson }))
        } catch (error) {
            // Non aggiornare se il JSON non è valido
            console.error("Invalid JSON:", error)
        }
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setIsLoading(true)

        try {
            const url = templateId
                ? `/api/templates/${templateId}`
                : "/api/templates"

            const method = templateId ? "PUT" : "POST"

            const response = await fetch(url, {
                method,
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(template),
            })

            if (!response.ok) {
                throw new Error(`Failed to ${templateId ? "update" : "create"} template`)
            }

            const savedTemplate = await response.json()

            toast.success(`Template ${templateId ? "updated" : "created"} successfully`)

            if (onSave) {
                onSave(savedTemplate)
            }
        } catch (error) {
            console.error("Error saving template:", error)
            toast.error(`Failed to ${templateId ? "update" : "create"} template`)
        } finally {
            setIsLoading(false)
        }
    }

    if (isLoading && templateId) {
        return (
            <div className="flex justify-center items-center h-64">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
        )
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <div className="space-y-4">
                        <div className="space-y-2">
                            <label htmlFor="name" className="text-sm font-medium">Nome Template</label>
                            <Input
                                id="name"
                                value={template.name}
                                onChange={(e) => handleInputChange("name", e.target.value)}
                                placeholder="Nome del template"
                                required
                            />
                        </div>

                        <div className="space-y-2">
                            <label htmlFor="description" className="text-sm font-medium">Descrizione</label>
                            <Textarea
                                id="description"
                                value={template.description}
                                onChange={(e) => handleInputChange("description", e.target.value)}
                                placeholder="Descrizione del template"
                            />
                        </div>

                        <div className="space-y-2">
                            <label htmlFor="templatePath" className="text-sm font-medium">Percorso Template CasparCG</label>
                            <Input
                                id="templatePath"
                                value={template.templatePath}
                                onChange={(e) => handleInputChange("templatePath", e.target.value)}
                                placeholder="es. templates/boxe/scorecard"
                                required
                            />
                        </div>

                        <div className="space-y-2">
                            <label htmlFor="category" className="text-sm font-medium">Categoria</label>
                            <Input
                                id="category"
                                value={template.category}
                                onChange={(e) => handleInputChange("category", e.target.value)}
                                placeholder="es. scorecard, corner, timer"
                            />
                        </div>
                    </div>
                </div>

                <div>
                    <div className="space-y-2">
                        <label htmlFor="definition" className="text-sm font-medium">Definizione Template (JSON)</label>
                        <Textarea
                            id="definition"
                            value={
                                typeof template.definition === 'object'
                                    ? JSON.stringify(template.definition, null, 2)
                                    : template.definition
                            }
                            onChange={(e) => handleDefinitionChange(e.target.value)}
                            placeholder='{"name": "Template", "fields": [], "layers": []}'
                            className="font-mono h-96"
                            required
                        />
                    </div>
                </div>
            </div>

            <div className="flex justify-end">
                <Button type="submit" disabled={isLoading}>
                    {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    {templateId ? "Aggiorna Template" : "Crea Template"}
                </Button>
            </div>
        </form>
    )
}