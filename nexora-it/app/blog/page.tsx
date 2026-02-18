import type { Metadata } from "next";
import { BlogList } from "@/components/blog-list";

export const metadata: Metadata = {
    title: "Blog | Nexora IT Systems",
    description: "Latest insights, news, and trends in enterprise cybersecurity and IT.",
};

export default function BlogPage() {
    return (
        <div className="container py-24 sm:py-32">
            <div className="flex flex-col items-start gap-4 mb-12">
                <h1 className="text-4xl font-bold tracking-tight">Latest Insights</h1>
                <p className="text-lg text-muted-foreground">
                    News, trends, and expert advice from the Nexora team.
                </p>
            </div>
            <BlogList />
        </div>
    );
}
