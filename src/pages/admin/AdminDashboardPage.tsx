import { Card, Badge } from "flowbite-react";

export default function AdminDashboardPage() {
    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-semibold tracking-tight">Overview</h1>

            {/* Cards */}
            <div className="grid gap-6 md:grid-cols-3">

                <Card>
                    <h3 className="text-gray-500 text-sm">Total Vehicles</h3>
                    <p className="mt-2 text-3xl font-semibold">124</p>
                    <Badge color="info" className="mt-3 w-fit">View Vehicles</Badge>
                </Card>

                <Card>
                    <h3 className="text-gray-500 text-sm">Pending Orders</h3>
                    <p className="mt-2 text-3xl font-semibold">32</p>
                    <Badge color="warning" className="mt-3 w-fit">Manage Orders</Badge>
                </Card>

                <Card>
                    <h3 className="text-gray-500 text-sm">Active Shipments</h3>
                    <p className="mt-2 text-3xl font-semibold">18</p>
                    <Badge color="purple" className="mt-3 w-fit">Track Shipments</Badge>
                </Card>
            </div>

            {/* Upcoming section */}
            <div className="grid gap-6 md:grid-cols-2">
                <Card>
                    <h3 className="font-medium">Upcoming Appointments</h3>
                    <p className="text-sm text-gray-500 mt-2">No upcoming appointments.</p>
                </Card>

                <Card>
                    <h3 className="font-medium">Latest Inquiries</h3>
                    <p className="text-sm text-gray-500 mt-2">No new inquiries.</p>
                </Card>
            </div>
        </div>
    );
}
