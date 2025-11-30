import { useState } from "react";
import {
    Card,
    Button,
    TextInput,
    Select,
    Table,
    Label,
} from "flowbite-react";

type InvoiceLine = {
    id: string;
    description: string;
    qty: number;
    unitPrice: number;
};

export default function AdminInvoicePage() {
    const [customerName, setCustomerName] = useState("");
    const [customerEmail, setCustomerEmail] = useState("");
    const [orderId, setOrderId] = useState("");
    const [invoiceNo, setInvoiceNo] = useState("INV-2025-001");
    const [invoiceDate, setInvoiceDate] = useState(
        new Date().toISOString().slice(0, 10)
    );
    const [lines, setLines] = useState<InvoiceLine[]>([
        {
            id: crypto.randomUUID(),
            description: "Vehicle reservation fee",
            qty: 1,
            unitPrice: 50000,
        },
    ]);
    const [notes, setNotes] = useState("Thank you for choosing PCN Inventory.");

    const subtotal = lines.reduce(
        (sum, line) => sum + line.qty * line.unitPrice,
        0
    );
    const taxRate = 0.08; // 8% example
    const tax = subtotal * taxRate;
    const total = subtotal + tax;

    const addLine = () => {
        setLines((prev) => [
            ...prev,
            {
                id: crypto.randomUUID(),
                description: "",
                qty: 1,
                unitPrice: 0,
            },
        ]);
    };

    const updateLine = (
        id: string,
        field: keyof InvoiceLine,
        value: string
    ) => {
        setLines((prev) =>
            prev.map((line) =>
                line.id === id
                    ? {
                        ...line,
                        [field]:
                            field === "qty" || field === "unitPrice"
                                ? Number(value) || 0
                                : value,
                    }
                    : line
            )
        );
    };

    const removeLine = (id: string) => {
        setLines((prev) => prev.filter((line) => line.id !== id));
    };

    const handleGeneratePdf = () => {
        // later you can hook this to your backend / pdf library
        console.log("Generate PDF with current invoice data");
        alert("TODO: hook up PDF generation.");
    };

    const handleSendEmail = () => {
        console.log("Send invoice email", { customerEmail });
        alert("TODO: call backend to send invoice email.");
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-semibold tracking-tight">
                        Invoice Generator
                    </h1>
                    <p className="text-sm text-gray-500">
                        Create and preview invoices for vehicle orders and services.
                    </p>
                </div>
                <div className="flex gap-3">
                    <Button color="light" onClick={handleSendEmail}>
                        Send as Email
                    </Button>
                    <Button color="blue" onClick={handleGeneratePdf}>
                        Download PDF
                    </Button>
                </div>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
                {/* LEFT: Invoice form */}
                <Card className="space-y-4">
                    <h2 className="text-lg font-semibold">Invoice Details</h2>

                    {/* invoice + order meta */}
                    <div className="grid gap-4 md:grid-cols-2">
                        <div>
                            <Label htmlFor="invoiceNo" value="Invoice No." />
                            <TextInput
                                id="invoiceNo"
                                value={invoiceNo}
                                onChange={(e) => setInvoiceNo(e.target.value)}
                            />
                        </div>
                        <div>
                            <Label htmlFor="invoiceDate" value="Date" />
                            <TextInput
                                id="invoiceDate"
                                type="date"
                                value={invoiceDate}
                                onChange={(e) => setInvoiceDate(e.target.value)}
                            />
                        </div>
                        <div>
                            <Label htmlFor="orderId" value="Related Order" />
                            {/* later you can turn this into a Select with loaded orders */}
                            <TextInput
                                id="orderId"
                                placeholder="ORD-12345"
                                value={orderId}
                                onChange={(e) => setOrderId(e.target.value)}
                            />
                        </div>
                        <div>
                            <Label htmlFor="paymentStatus" value="Payment Status" />
                            <Select id="paymentStatus">
                                <option>UNPAID</option>
                                <option>PARTIALLY PAID</option>
                                <option>PAID</option>
                            </Select>
                        </div>
                    </div>

                    {/* customer info */}
                    <div className="grid gap-4 md:grid-cols-2 pt-2">
                        <div>
                            <Label htmlFor="customerName" value="Customer Name" />
                            <TextInput
                                id="customerName"
                                placeholder="Customer full name"
                                value={customerName}
                                onChange={(e) => setCustomerName(e.target.value)}
                            />
                        </div>
                        <div>
                            <Label htmlFor="customerEmail" value="Customer Email" />
                            <TextInput
                                id="customerEmail"
                                type="email"
                                placeholder="name@example.com"
                                value={customerEmail}
                                onChange={(e) => setCustomerEmail(e.target.value)}
                            />
                        </div>
                    </div>

                    {/* line items */}
                    <div className="pt-4 space-y-3">
                        <div className="flex justify-between items-center">
                            <h3 className="font-medium">Line Items</h3>
                            <Button size="xs" color="light" onClick={addLine}>
                                + Add line
                            </Button>
                        </div>

                        <Table>
                            <Table.Head>
                                <Table.HeadCell>Description</Table.HeadCell>
                                <Table.HeadCell className="w-24 text-center">
                                    Qty
                                </Table.HeadCell>
                                <Table.HeadCell className="w-32 text-right">
                                    Unit Price
                                </Table.HeadCell>
                                <Table.HeadCell className="w-32 text-right">
                                    Amount
                                </Table.HeadCell>
                                <Table.HeadCell />
                            </Table.Head>
                            <Table.Body>
                                {lines.map((line) => {
                                    const amount = line.qty * line.unitPrice;
                                    return (
                                        <Table.Row key={line.id}>
                                            <Table.Cell className="align-top">
                                                <TextInput
                                                    value={line.description}
                                                    onChange={(e) =>
                                                        updateLine(line.id, "description", e.target.value)
                                                    }
                                                    placeholder="Description"
                                                />
                                            </Table.Cell>
                                            <Table.Cell className="align-top">
                                                <TextInput
                                                    type="number"
                                                    min={1}
                                                    className="text-center"
                                                    value={line.qty.toString()}
                                                    onChange={(e) =>
                                                        updateLine(line.id, "qty", e.target.value)
                                                    }
                                                />
                                            </Table.Cell>
                                            <Table.Cell className="align-top">
                                                <TextInput
                                                    type="number"
                                                    min={0}
                                                    className="text-right"
                                                    value={line.unitPrice.toString()}
                                                    onChange={(e) =>
                                                        updateLine(line.id, "unitPrice", e.target.value)
                                                    }
                                                />
                                            </Table.Cell>
                                            <Table.Cell className="align-top text-right">
                                                LKR {amount.toLocaleString()}
                                            </Table.Cell>
                                            <Table.Cell className="align-top text-right">
                                                <button
                                                    type="button"
                                                    className="text-xs text-red-500 hover:underline"
                                                    onClick={() => removeLine(line.id)}
                                                >
                                                    Remove
                                                </button>
                                            </Table.Cell>
                                        </Table.Row>
                                    );
                                })}
                            </Table.Body>
                        </Table>
                    </div>

                    {/* notes */}
                    <div className="pt-4">
                        <Label htmlFor="notes" value="Notes / Footer" />
                        <textarea
                            id="notes"
                            className="mt-1 w-full rounded-lg border-gray-200 text-sm focus:border-blue-500 focus:ring-blue-500"
                            rows={3}
                            value={notes}
                            onChange={(e) => setNotes(e.target.value)}
                        />
                    </div>
                </Card>

                {/* RIGHT: Live preview */}
                <Card className="bg-white shadow-sm border border-gray-100">
                    <div className="flex justify-between items-start mb-6">
                        <div>
                            <h2 className="text-xl font-semibold tracking-tight">
                                PCN Inventory
                            </h2>
                            <p className="text-xs text-gray-500">
                                Colombo · Sri Lanka
                                <br />
                                support@pcn-inventory.com
                            </p>
                        </div>
                        <div className="text-right">
                            <p className="uppercase text-xs text-gray-500">Invoice</p>
                            <p className="font-semibold">{invoiceNo}</p>
                            <p className="text-xs text-gray-500 mt-1">
                                Date: {invoiceDate || "—"}
                            </p>
                        </div>
                    </div>

                    <div className="grid gap-4 md:grid-cols-2 text-xs">
                        <div>
                            <p className="font-semibold text-gray-700 mb-1">
                                Bill To
                            </p>
                            <p className="text-gray-900">
                                {customerName || "Customer name"}
                            </p>
                            <p className="text-gray-500">
                                {customerEmail || "email@example.com"}
                            </p>
                        </div>
                        <div className="text-right md:text-left">
                            <p className="font-semibold text-gray-700 mb-1">
                                Related Order
                            </p>
                            <p className="text-gray-900">
                                {orderId || "ORD-XXXXX"}
                            </p>
                        </div>
                    </div>

                    <Table className="mt-6">
                        <Table.Head>
                            <Table.HeadCell>Description</Table.HeadCell>
                            <Table.HeadCell className="text-center">
                                Qty
                            </Table.HeadCell>
                            <Table.HeadCell className="text-right">
                                Unit
                            </Table.HeadCell>
                            <Table.HeadCell className="text-right">
                                Amount
                            </Table.HeadCell>
                        </Table.Head>
                        <Table.Body>
                            {lines.map((line) => (
                                <Table.Row key={line.id}>
                                    <Table.Cell>{line.description || "—"}</Table.Cell>
                                    <Table.Cell className="text-center">
                                        {line.qty}
                                    </Table.Cell>
                                    <Table.Cell className="text-right">
                                        LKR {line.unitPrice.toLocaleString()}
                                    </Table.Cell>
                                    <Table.Cell className="text-right">
                                        LKR {(line.qty * line.unitPrice).toLocaleString()}
                                    </Table.Cell>
                                </Table.Row>
                            ))}
                        </Table.Body>
                    </Table>

                    {/* totals */}
                    <div className="mt-6 flex flex-col items-end gap-1 text-sm">
                        <div className="flex justify-between w-64">
                            <span className="text-gray-500">Subtotal</span>
                            <span className="font-medium">
                LKR {subtotal.toLocaleString()}
              </span>
                        </div>
                        <div className="flex justify-between w-64">
              <span className="text-gray-500">
                Tax ({(taxRate * 100).toFixed(0)}%)
              </span>
                            <span className="font-medium">
                LKR {tax.toLocaleString()}
              </span>
                        </div>
                        <div className="flex justify-between w-64 border-t pt-2 mt-2">
                            <span className="font-semibold">Total</span>
                            <span className="font-semibold">
                LKR {total.toLocaleString()}
              </span>
                        </div>
                    </div>

                    <p className="mt-6 text-[11px] text-gray-500 border-t pt-3">
                        {notes}
                    </p>
                </Card>
            </div>
        </div>
    );
}
