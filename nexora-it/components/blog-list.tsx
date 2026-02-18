import Link from "next/link"
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

const posts = [
    {
        title: "The Future of Enterprise Cybersecurity",
        excerpt: "AI-driven threat detection is changing the landscape of data protection. Learn how to stay ahead.",
        date: "February 15, 2026",
        slug: "future-of-cybersecurity",
    },
    {
        title: "Optimizing Cloud Infrastructure for Speed",
        excerpt: "Reduce latency and improve user experience with these proven cloud architecture strategies.",
        date: "February 10, 2026",
        slug: "optimizing-cloud-infrastructure",
    },
    {
        title: "Why Managed IT Support Matters",
        excerpt: "Downtime costs money. Discover how proactive monitoring can save your business thousands.",
        date: "February 5, 2026",
        slug: "managed-it-support-matters",
    },
]

export function BlogList() {
    return (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
                <Card key={post.slug} glass className="flex flex-col h-full hover:bg-muted/50 transition-colors">
                    <CardHeader>
                        <div className="text-sm text-muted-foreground mb-2">{post.date}</div>
                        <CardTitle className="leading-normal">{post.title}</CardTitle>
                    </CardHeader>
                    <CardContent className="flex-1">
                        <p className="text-muted-foreground">{post.excerpt}</p>
                    </CardContent>
                    <CardFooter>
                        <Button variant="ghost" className="p-0 h-auto font-semibold" asChild>
                            <Link href="#">Read More &rarr;</Link>
                        </Button>
                    </CardFooter>
                </Card>
            ))}
        </div>
    )
}
