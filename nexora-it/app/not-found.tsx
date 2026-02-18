import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function NotFound() {
    return (
        <div className="flex h-[calc(100vh-4rem)] flex-col items-center justify-center space-y-4 text-center">
            <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">404</h1>
            <h2 className="text-xl font-semibold tracking-tight">Page not found</h2>
            <p className="max-w-[500px] text-muted-foreground">
                The page you are looking for does not exist. It might have been moved or deleted.
            </p>
            <Button asChild>
                <Link href="/">Return Home</Link>
            </Button>
        </div>
    )
}
