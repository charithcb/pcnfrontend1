import { Table, Button } from "flowbite-react";

export default function AdminStaffPage() {
    return (
        <div>
            <div className="flex justify-between mb-4">
                <h1 className="text-xl font-semibold">Staff Management</h1>
                <Button>Add Staff</Button>
            </div>

            <Table hoverable>
                <Table.Head>
                    <Table.HeadCell>Name</Table.HeadCell>
                    <Table.HeadCell>Email</Table.HeadCell>
                    <Table.HeadCell>Role</Table.HeadCell>
                </Table.Head>

                <Table.Body>
                    <Table.Row>
                        <Table.Cell>Sam Perera</Table.Cell>
                        <Table.Cell>sam@pcn.com</Table.Cell>
                        <Table.Cell>SALES STAFF</Table.Cell>
                    </Table.Row>
                </Table.Body>
            </Table>
        </div>
    );
}
