import type { ReactNode } from "react";
import { Navbar, Sidebar } from "flowbite-react";
import { NavLink, Link } from "react-router-dom";
import useAuthStore from "../stores/authStore";

interface Props {
    children: ReactNode;
}

export default function AdminLayout({ children }: Props) {
    const { user, logout } = useAuthStore();

    return (
        <div className="min-h-screen flex bg-gray-50 text-gray-900">

            {/* Sidebar */}
            <aside className="hidden md:block w-64 bg-white border-r">
                <Sidebar className="h-full">
                    <Sidebar.Logo href="/admin" img={undefined}>
            <span className="font-semibold tracking-tight">
              PCN Admin
            </span>
                    </Sidebar.Logo>

                    <Sidebar.Items>
                        <Sidebar.ItemGroup>
                            <Sidebar.Item as={NavLink} to="/admin">
                                Dashboard
                            </Sidebar.Item>
                            <Sidebar.Item as={NavLink} to="/admin/vehicles">
                                Vehicles
                            </Sidebar.Item>
                            <Sidebar.Item as={NavLink} to="/admin/orders">
                                Orders
                            </Sidebar.Item>
                            <Sidebar.Item as={NavLink} to="/admin/shipments">
                                Shipments
                            </Sidebar.Item>
                            <Sidebar.Item as={NavLink} to="/admin/documents">
                                Documents
                            </Sidebar.Item>
                            <Sidebar.Item as={NavLink} to="/admin/inquiries">
                                Inquiries
                            </Sidebar.Item>
                            <Sidebar.Item as={NavLink} to="/admin/reservations">
                                Reservations
                            </Sidebar.Item>
                            <Sidebar.Item as={NavLink} to="/admin/appointments">
                                Appointments
                            </Sidebar.Item>
                            <Sidebar.Item as={NavLink} to="/admin/staff">
                                Staff Management
                            </Sidebar.Item>
                            <Sidebar.Item as={NavLink} to="/admin/inventory">
                                Inventory Stock
                            </Sidebar.Item>
                            <Sidebar.Item as={NavLink} to="/admin/reports">
                                Reports
                            </Sidebar.Item>
                            <Sidebar.Item as={NavLink} to="/admin/logs">
                                Audit Logs
                            </Sidebar.Item>
                        </Sidebar.ItemGroup>
                    </Sidebar.Items>
                </Sidebar>
            </aside>

            {/* Main Content */}
            <main className="flex-1 flex flex-col">
                <Navbar className="border-b bg-white">
                    <Navbar.Brand as={Link} to="/admin">
            <span className="font-semibold tracking-tight">
              Admin Dashboard
            </span>
                    </Navbar.Brand>
                    <div className="flex gap-4 items-center">
                        <span className="text-sm text-gray-600">{user?.email}</span>
                        <button
                            onClick={logout}
                            className="text-sm text-blue-600 hover:underline">
                            Logout
                        </button>
                        <Navbar.Toggle />
                    </div>
                </Navbar>

                <div className="p-5 md:p-8">{children}</div>
            </main>
        </div>
    );
}
