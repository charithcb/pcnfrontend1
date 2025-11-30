import { Table, Badge } from "flowbite-react";

export default function AdminOrdersPage() {
    return (
        <div className="space-y-4">
            <h1 className="text-xl font-semibold">Orders</h1>

            <Table hoverable>
                <Table.Head>
                    <Table.HeadCell>Order ID</Table.HeadCell>
                    <Table.HeadCell>Customer</Table.HeadCell>
                    <Table.HeadCell>Vehicle</Table.HeadCell>
                    <Table.HeadCell>Status</Table.HeadCell>
                </Table.Head>

                <Table.Body>
                    <Table.Row>
                        <Table.Cell>12345</Table.Cell>
                        <Table.Cell>John Doe</Table.Cell>
                        <Table.Cell>Toyota Axio</Table.Cell>
                        <Table.Cell>
                            <Badge color="warning">Pending</Badge>
                        </Table.Cell>
                    </Table.Row>
                </Table.Body>
            </Table>
        </div>
    );
}
