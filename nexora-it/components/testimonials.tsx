import { Card, CardHeader, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

const testimonials = [
    {
        quote:
            "Nexora has completely transformed our IT infrastructure. The level of security and performance we now have is unparalleled.",
        author: "Sarah Chen",
        role: "CTO, TechFlow Inc.",
        initials: "SC",
    },
    {
        quote:
            "The migration to their cloud architecture was seamless. Their team is knowledgeable, responsive, and truly professional.",
        author: "Michael Rodriguez",
        role: "Director of Operations, OmniGlobal",
        initials: "MR",
    },
    {
        quote:
            "We've seen a 99.99% uptime since switching to Nexora. It's the most reliable service we've ever used.",
        author: "Emily Watson",
        role: "VP of Engineering, DataStream",
        initials: "EW",
    },
]

export function Testimonials() {
    return (
        <section className="container py-24 sm:py-32">
            <div className="flex flex-col items-center justify-center gap-4 text-center mb-12">
                <h2 className="text-3xl font-bold tracking-tighter md:text-4xl">
                    Trusted by Industry Leaders
                </h2>
                <p className="text-muted-foreground">
                    See what our partners have to say about working with us.
                </p>
            </div>
            <div className="mx-auto grid max-w-5xl grid-cols-1 gap-6 md:grid-cols-3">
                {testimonials.map((testimonial, index) => (
                    <Card key={index} glass className="h-full">
                        <CardHeader>
                            <div className="flex items-center gap-4">
                                <Avatar>
                                    <AvatarImage src={`/avatars/${index + 1}.png`} alt={testimonial.author} />
                                    <AvatarFallback>{testimonial.initials}</AvatarFallback>
                                </Avatar>
                                <div>
                                    <p className="text-sm font-medium leading-none">{testimonial.author}</p>
                                    <p className="text-xs text-muted-foreground">{testimonial.role}</p>
                                </div>
                            </div>
                        </CardHeader>
                        <CardContent>
                            <p className="text-muted-foreground">
                                "{testimonial.quote}"
                            </p>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </section>
    )
}
