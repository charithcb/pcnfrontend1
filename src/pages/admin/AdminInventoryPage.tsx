import { Table, Badge } from "flowbite-react";

export default function AdminInventoryPage() {
    return (
        <div>
            <h1 className="text-xl font-semibold mb-4">Inventory Stock</h1>

            <Table hoverable>
                <Table.Head>
                    <Table.HeadCell>Vehicle</Table.HeadCell>
                    <Table.HeadCell>Remaining</Table.HeadCell>
                    <Table.HeadCell>Status</Table.HeadCell>
                </Table.Head>

                <Table.Body>
                    <Table.Row>
                        <Table.Cell>Toyota Aqua</Table.Cell>
                        <Table.Cell>4</Table.Cell>
                        <Table.Cell>
                            <Badge color="success">In Stock</Badge>
                        </Table.Cell>
                    </Table.Row>
                </Table.Body>
            </Table>
        </div>
    );
}
