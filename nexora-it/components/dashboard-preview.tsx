import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export function DashboardPreview() {
    return (
        <section className="container py-24 sm:py-32 bg-secondary/20">
            <div className="flex flex-col gap-4 text-center mb-12">
                <h2 className="text-3xl font-bold tracking-tighter md:text-4xl">
                    Real-time System Insights
                </h2>
                <p className="text-muted-foreground">
                    Monitor your infrastructure with our advanced dashboard.
                </p>
            </div>

            <div className="mx-auto max-w-5xl">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">System Uptime</CardTitle>
                            <Badge variant="outline" className="text-green-500 border-green-500/20 bg-green-500/10">Healthy</Badge>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">99.98%</div>
                            <p className="text-xs text-muted-foreground">
                                +0.1% from last month
                            </p>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Active Threats</CardTitle>
                            <Badge variant="outline">0 Detected</Badge>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">0</div>
                            <p className="text-xs text-muted-foreground">
                                Last scan: 2 mins ago
                            </p>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Network Load</CardTitle>
                            <Badge variant="outline">Normal</Badge>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">45.2%</div>
                            <div className="h-2 w-full bg-secondary mt-2 rounded-full overflow-hidden">
                                <div className="h-full bg-primary w-[45%]" />
                            </div>
                        </CardContent>
                    </Card>
                </div>

                <Card className="glass overflow-hidden">
                    <CardHeader>
                        <CardTitle>Server Performance</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {[
                                { name: "US-East-1", load: 65 },
                                { name: "EU-West-1", load: 42 },
                                { name: "AP-Southeast-1", load: 28 },
                            ].map((server) => (
                                <div key={server.name} className="space-y-1">
                                    <div className="flex justify-between text-sm">
                                        <span>{server.name}</span>
                                        <span className="text-muted-foreground">{server.load}%</span>
                                    </div>
                                    <div className="h-2 w-full bg-secondary rounded-full overflow-hidden">
                                        <div className="h-full bg-primary" style={{ width: `${server.load}%` }} />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </div>
        </section>
    )
}
