import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowRight } from "lucide-react"

export function Hero() {
    return (
        <section className="relative flex flex-col items-center justify-center space-y-10 py-24 text-center md:py-32 lg:py-40 overflow-hidden">
            <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/10 via-background to-background opacity-40" />

            <Badge variant="secondary" className="px-4 py-2 text-sm font-medium glass">
                Nexora IT Systems 2.0 is here
            </Badge>

            <div className="space-y-4 max-w-4xl mx-auto px-4">
                <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
                    Enterprise IT. <br className="hidden sm:inline" />
                    <span className="text-primary/80">Reinvented.</span>
                </h1>
                <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl leading-relaxed">
                    Premium managed IT services, advanced cybersecurity, and cloud architecture for the modern enterprise. Experience the future of infrastructure.
                </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 w-full justify-center px-4">
                <Button size="lg" className="h-12 px-8 text-base">
                    Get Started
                </Button>
                <Button variant="outline" size="lg" className="h-12 px-8 text-base group" asChild>
                    <Link href="#solutions">
                        View Solutions
                        <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                </Button>
            </div>
        </section>
    )
}
