import { Table } from "flowbite-react";

export default function AdminLogsPage() {
    return (
        <div>
            <h1 className="text-xl font-semibold mb-4">Audit Logs</h1>

            <Table hoverable>
                <Table.Head>
                    <Table.HeadCell>User</Table.HeadCell>
                    <Table.HeadCell>Action</Table.HeadCell>
                    <Table.HeadCell>Timestamp</Table.HeadCell>
                </Table.Head>

                <Table.Body>
                    <Table.Row>
                        <Table.Cell>admin@pcn.com</Table.Cell>
                        <Table.Cell>Updated vehicle price</Table.Cell>
                        <Table.Cell>2025-02-10 09:32</Table.Cell>
                    </Table.Row>
                </Table.Body>
            </Table>
        </div>
    );
}
