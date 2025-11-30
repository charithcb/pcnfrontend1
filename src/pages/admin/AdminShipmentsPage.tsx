import { Table, Badge } from "flowbite-react";

export default function AdminShipmentsPage() {
    return (
        <div>
            <h1 className="text-xl font-semibold mb-4">Shipment Tracking</h1>

            <Table hoverable>
                <Table.Head>
                    <Table.HeadCell>Tracking ID</Table.HeadCell>
                    <Table.HeadCell>Order ID</Table.HeadCell>
                    <Table.HeadCell>Status</Table.HeadCell>
                    <Table.HeadCell>Updated</Table.HeadCell>
                </Table.Head>

                <Table.Body>
                    <Table.Row>
                        <Table.Cell>TRK-123</Table.Cell>
                        <Table.Cell>ORD-5001</Table.Cell>
                        <Table.Cell>
                            <Badge color="purple">On Freight</Badge>
                        </Table.Cell>
                        <Table.Cell>2025-02-11</Table.Cell>
                    </Table.Row>
                </Table.Body>
            </Table>
        </div>
    );
}
