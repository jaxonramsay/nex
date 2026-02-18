import type { Metadata } from "next";
import { PricingCards } from "@/components/pricing-cards";

export const metadata: Metadata = {
    title: "Pricing | Nexora IT Systems",
    description: "Transparent pricing for enterprise IT management and support.",
};

export default function PricingPage() {
    return (
        <div className="container py-24 sm:py-32">
            <div className="flex flex-col items-center justify-center gap-4 text-center mb-12">
                <h1 className="text-4xl font-bold tracking-tight">Simple, Transparent Pricing</h1>
                <p className="text-lg text-muted-foreground max-w-[700px]">
                    Choose the plan that fits your business needs. No hidden fees.
                </p>
            </div>
            <PricingCards />
        </div>
    );
}
