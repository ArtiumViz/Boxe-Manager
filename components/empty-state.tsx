import Link from "next/link";
import { Button } from "@/components/ui/button";

interface EmptyStateProps {
    title: string;
    description: string;
    actionText: string;
    actionLink: string;
    icon?: React.ReactNode;
}

export function EmptyState({
                               title,
                               description,
                               actionText,
                               actionLink,
                               icon,
                           }: EmptyStateProps) {
    return (
        <div className="flex flex-col items-center justify-center text-center p-8 border rounded-lg">
            {icon && <div className="mb-4 text-muted-foreground">{icon}</div>}
            <h2 className="text-xl font-semibold mb-2">{title}</h2>
            <p className="text-muted-foreground mb-6 max-w-md">{description}</p>
            <Button asChild>
                <Link href={actionLink}>{actionText}</Link>
            </Button>
        </div>
    );
}