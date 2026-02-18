import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card"

export function ContactForm() {
    return (
        <Card className="w-full max-w-md mx-auto glass">
            <CardHeader>
                <CardTitle>Get in Touch</CardTitle>
                <CardDescription>
                    Fill out the form below and our team will get back to you shortly.
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="space-y-2">
                    <Label htmlFor="name">Name</Label>
                    <Input id="name" placeholder="John Doe" />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" placeholder="john@example.com" />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="message">Message</Label>
                    <Textarea id="message" placeholder="How can we help you?" />
                </div>
            </CardContent>
            <CardFooter>
                <Button className="w-full">Send Message</Button>
            </CardFooter>
        </Card>
    )
}
