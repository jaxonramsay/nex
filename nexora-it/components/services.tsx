import { ShieldCheck, Cloud, Server, Cpu, Database, Network } from "lucide-react"
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"

const services = [
    {
        title: "Cybersecurity",
        description: "Advanced threat detection and prevention systems for enterprise-grade security.",
        icon: ShieldCheck,
    },
    {
        title: "Cloud Architecture",
        description: "Scalable cloud solutions designed for high availability and performance.",
        icon: Cloud,
    },
    {
        title: "Managed Support",
        description: "24/7 dedicated IT support to ensure your business never stops.",
        icon: Server,
    },
    {
        title: "AI Automation",
        description: "Leverage artificial intelligence to streamline operations and reduce costs.",
        icon: Cpu,
    },
    {
        title: "Data Management",
        description: "Secure and efficient data storage solutions for your critical information.",
        icon: Database,
    },
    {
        title: "Network Solutions",
        description: "High-speed, reliable networking infrastructure for global connectivity.",
        icon: Network,
    },
]

export function Services() {
    return (
        <section id="services" className="container py-24 sm:py-32">
            <div className="flex flex-col items-center justify-center gap-4 text-center">
                <h2 className="text-3xl font-bold leading-tight tracking-tighter md:text-4xl lg:text-5xl">
                    Comprehensive IT Solutions
                </h2>
                <p className="max-w-[700px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                    We provide end-to-end services to modernize your infrastructure and secure your digital assets.
                </p>
            </div>
            <div className="mx-auto grid max-w-5xl grid-cols-1 gap-6 py-12 md:grid-cols-2 lg:grid-cols-3">
                {services.map((service, index) => (
                    <Card key={index} glass className="transition-all hover:bg-muted/50">
                        <CardHeader>
                            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                                <service.icon className="h-6 w-6 text-primary" />
                            </div>
                            <CardTitle>{service.title}</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <CardDescription className="text-base">{service.description}</CardDescription>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </section>
    )
}
