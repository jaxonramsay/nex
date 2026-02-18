import { AdminDashboard } from "@/components/admin-dashboard";

export default function AdminPage() {
    return (
        <div className="container py-12">
            <div className="flex flex-col items-start gap-4 mb-8">
                <h1 className="text-3xl font-bold tracking-tight">Admin Portal</h1>
                <p className="text-muted-foreground">
                    This is a static mockup of the admin interface. No authentication required.
                </p>
            </div>
            <AdminDashboard />
        </div>
    );
}
