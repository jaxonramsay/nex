import { Hero } from "@/components/hero";
import { Services } from "@/components/services";
import { DashboardPreview } from "@/components/dashboard-preview";
import { Testimonials } from "@/components/testimonials";

export default function Home() {
    return (
        <div className="flex flex-col min-h-screen">
            <Hero />
            <Services />
            <DashboardPreview />
            <Testimonials />
        </div>
    );
}
