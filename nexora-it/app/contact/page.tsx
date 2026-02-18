import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";

export const metadata: Metadata = {
    title: "Contact Us | Nexora IT Systems",
    description: "Get in touch with our team for custom IT solutions and support.",
};

export default function ContactPage() {
    return (
        <div className="container py-24 sm:py-32">
            <div className="flex flex-col items-center justify-center gap-4 text-center mb-12">
                <h1 className="text-4xl font-bold tracking-tight">Contact Us</h1>
                <p className="text-lg text-muted-foreground max-w-[700px]">
                    Have a question or need a custom solution? We're here to help.
                </p>
            </div>
            <ContactForm />
        </div>
    );
}
