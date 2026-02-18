import { Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const plans = [
    {
        name: "Starter",
        price: "$299",
        description: "Essential IT management for small businesses.",
        features: [
            "Basic Neural-Monitoring",
            "5/7 IT Support",
            "Cloud Backup (1TB)",
            "Standard Security Suite",
        ],
        highlight: false,
    },
    {
        name: "Growth",
        price: "$599",
        description: "Advanced solutions for growing enterprises.",
        features: [
            "Real-time Threat Detection",
            "24/7 Priority Support",
            "Unlimited Cloud Storage",
            "Advanced AI Automation",
            "Dedicated Account Manager",
        ],
        highlight: true,
    },
    {
        name: "Enterprise",
        price: "Custom",
        description: "Full-scale infrastructure management.",
        features: [
            "Global Network Architecture",
            "Custom Security Protocols",
            "On-site Support Teams",
            "Server Farm Management",
            "Compliance Auditing",
        ],
        highlight: false,
    },
]

export function PricingCards() {
    return (
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {plans.map((plan) => (
                <Card
                    key={plan.name}
                    className={`flex flex-col ${plan.highlight ? 'border-primary shadow-lg scale-105' : ''} glass`}
                >
                    <CardHeader>
                        <div className="flex justify-between items-center mb-2">
                            <CardTitle className="text-xl">{plan.name}</CardTitle>
                            {plan.highlight && <Badge>Most Popular</Badge>}
                        </div>
                        <div className="flex items-baseline gap-1">
                            <span className="text-4xl font-bold">{plan.price}</span>
                            {plan.price !== "Custom" && <span className="text-muted-foreground">/month</span>}
                        </div>
                        <CardDescription>{plan.description}</CardDescription>
                    </CardHeader>
                    <CardContent className="flex-1">
                        <ul className="space-y-3 text-sm">
                            {plan.features.map((feature) => (
                                <li key={feature} className="flex items-center gap-2">
                                    <Check className="h-4 w-4 text-primary" />
                                    <span className="text-muted-foreground">{feature}</span>
                                </li>
                            ))}
                        </ul>
                    </CardContent>
                    <CardFooter>
                        <Button className="w-full" variant={plan.highlight ? "default" : "outline"}>
                            {plan.price === "Custom" ? "Contact Sales" : "Get Started"}
                        </Button>
                    </CardFooter>
                </Card>
            ))}
        </div>
    )
}
