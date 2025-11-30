import { useEffect, useState } from "react";
import { Table, Button, Spinner, Modal, TextInput } from "flowbite-react";
import axios from "../../lib/axios";

interface Vehicle {
    id: string;
    make: string;
    model: string;
    year: number;
    price: number;
    status: string;
}

export default function AdminVehiclesPage() {
    const [vehicles, setVehicles] = useState<Vehicle[]>([]);
    const [loading, setLoading] = useState(false);

    const fetchVehicles = async () => {
        setLoading(true);
        try {
            const res = await axios.get("/vehicle");
            setVehicles(res.data);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchVehicles();
    }, []);

    return (
        <div className="space-y-4">
            <div className="flex justify-between">
                <h1 className="text-xl font-semibold">Manage Vehicles</h1>
                <Button>Add Vehicle</Button>
            </div>

            {loading ? (
                <Spinner />
            ) : (
                <Table hoverable>
                    <Table.Head>
                        <Table.HeadCell>Make</Table.HeadCell>
                        <Table.HeadCell>Model</Table.HeadCell>
                        <Table.HeadCell>Year</Table.HeadCell>
                        <Table.HeadCell>Price</Table.HeadCell>
                        <Table.HeadCell>Status</Table.HeadCell>
                        <Table.HeadCell>Actions</Table.HeadCell>
                    </Table.Head>

                    <Table.Body>
                        {vehicles.map((v) => (
                            <Table.Row key={v.id}>
                                <Table.Cell>{v.make}</Table.Cell>
                                <Table.Cell>{v.model}</Table.Cell>
                                <Table.Cell>{v.year}</Table.Cell>
                                <Table.Cell>LKR {v.price.toLocaleString()}</Table.Cell>
                                <Table.Cell>{v.status}</Table.Cell>
                                <Table.Cell>
                                    <div className="flex gap-2">
                                        <Button size="xs">Edit</Button>
                                        <Button size="xs" color="failure">Delete</Button>
                                    </div>
                                </Table.Cell>
                            </Table.Row>
                        ))}
                    </Table.Body>
                </Table>
            )}
        </div>
    );
}
