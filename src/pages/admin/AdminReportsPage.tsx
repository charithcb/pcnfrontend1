import { Card } from "flowbite-react";

export default function AdminReportsPage() {
    return (
        <div className="space-y-6">
            <h1 className="text-xl font-semibold">Reports & Analytics</h1>

            <Card>
                <h2 className="text-lg font-semibold">Sales Performance</h2>
                <p className="text-gray-600">
                    Charts and graphs will appear here…
                </p>
            </Card>

            <Card>
                <h2 className="text-lg font-semibold">Customer Insights</h2>
                <p className="text-gray-600">Insights data here…</p>
            </Card>
        </div>
    );
}
