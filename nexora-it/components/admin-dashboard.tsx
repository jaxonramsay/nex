import {
    Table,
    TableBody,
    TableCaption,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { LayoutDashboard, Users, ShieldAlert, Settings, LogOut } from "lucide-react"

const users = [
    {
        name: "Alice Johnson",
        email: "alice@nexora.com",
        role: "Admin",
        status: "Active",
    },
    {
        name: "Bob Smith",
        email: "bob@nexora.com",
        role: "User",
        status: "Active",
    },
    {
        name: "Charlie Brown",
        email: "charlie@client.com",
        role: "User",
        status: "Inactive",
    },
    {
        name: "Diana Prince",
        email: "diana@client.com",
        role: "User",
        status: "Active",
    },
    {
        name: "Ethan Hunt",
        email: "ethan@mission.com",
        role: "Admin",
        status: "Active",
    },
]

export function AdminDashboard() {
    return (
        <div className="flex min-h-[600px] w-full border rounded-xl overflow-hidden glass">
            {/* Sidebar */}
            <div className="w-64 border-r bg-muted/20 hidden md:block">
                <div className="flex h-14 items-center border-b px-6 font-semibold">
                    Admin Portal
                </div>
                <div className="p-4 space-y-2">
                    <Button variant="secondary" className="w-full justify-start gap-2">
                        <LayoutDashboard className="h-4 w-4" />
                        Overview
                    </Button>
                    <Button variant="ghost" className="w-full justify-start gap-2">
                        <Users className="h-4 w-4" />
                        Users
                    </Button>
                    <Button variant="ghost" className="w-full justify-start gap-2">
                        <ShieldAlert className="h-4 w-4" />
                        Security
                    </Button>
                    <Button variant="ghost" className="w-full justify-start gap-2">
                        <Settings className="h-4 w-4" />
                        Settings
                    </Button>
                </div>
                <div className="absolute bottom-4 left-4 right-4">
                    <Button variant="outline" className="w-full justify-start gap-2 text-destructive hover:bg-destructive/10">
                        <LogOut className="h-4 w-4" />
                        Logout
                    </Button>
                </div>
            </div>

            {/* Main Content */}
            <div className="flex-1 flex flex-col">
                <div className="h-14 border-b flex items-center px-6 justify-between bg-card/50">
                    <h2 className="font-semibold">User Management</h2>
                    <div className="flex items-center gap-2">
                        <span className="text-sm text-muted-foreground">Admin View</span>
                        <Badge>Read Only Demo</Badge>
                    </div>
                </div>
                <div className="p-6 space-y-6 overflow-auto">
                    <div className="grid gap-4 md:grid-cols-3">
                        <Card>
                            <CardHeader className="pb-2">
                                <CardTitle className="text-sm font-medium">Total Users</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold">1,234</div>
                            </CardContent>
                        </Card>
                        <Card>
                            <CardHeader className="pb-2">
                                <CardTitle className="text-sm font-medium">Active Now</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold">873</div>
                            </CardContent>
                        </Card>
                        <Card>
                            <CardHeader className="pb-2">
                                <CardTitle className="text-sm font-medium">New Signups</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold text-green-500">+12%</div>
                            </CardContent>
                        </Card>
                    </div>

                    <Card>
                        <CardHeader>
                            <CardTitle>Recent Users</CardTitle>
                            <CardDescription>
                                Manage user access and roles.
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Name</TableHead>
                                        <TableHead>Email</TableHead>
                                        <TableHead>Role</TableHead>
                                        <TableHead>Status</TableHead>
                                        <TableHead className="text-right">Actions</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {users.map((user) => (
                                        <TableRow key={user.email}>
                                            <TableCell className="font-medium">{user.name}</TableCell>
                                            <TableCell>{user.email}</TableCell>
                                            <TableCell>{user.role}</TableCell>
                                            <TableCell>
                                                <Badge variant={user.status === "Active" ? "default" : "secondary"}>
                                                    {user.status}
                                                </Badge>
                                            </TableCell>
                                            <TableCell className="text-right">
                                                <Button variant="ghost" size="sm">Edit</Button>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    )
}
