import { useEffect, useState } from "react";
import Sidebar from "../../components/sidebar";
import TopNavbar from "../../components/TopNavbar";
import api from "../../services/api";

export default function AgentDashboard() {
    const [stats, setStats] = useState({
        total: 0,
        open: 0,
        inProgress: 0,
        resolved: 0
    });

    const [recentTickets, setRecentTickets] = useState([]);
    const [error, setError] = useState("");

    useEffect(() => {
        const getAgentStats = async () => {
            try {
                const response = await api.get("/tickets/dashboard");
                setStats(response.data);
                setRecentTickets(response.data.recentTicket);
            } catch (error) {
                setError(error.response?.data?.message || error.message);
            }
        };

        getAgentStats();
    }, []);

    const getStatusStyle = (status) => {
        switch (status) {
            case "Open":
                return "bg-blue-100 text-blue-600";
            case "In Progress":
                return "bg-purple-100 text-purple-600";
            case "Pending":
                return "bg-yellow-100 text-yellow-600";
            case "Resolved":
                return "bg-green-100 text-green-600";
            case "Closed":
                return "bg-gray-100 text-gray-600";
            default:
                return "bg-gray-100 text-gray-600";
        }
    };

    const getPriorityStyle = (priority) => {
        switch (priority) {
            case "Low":
                return "bg-green-100 text-green-600";
            case "Medium":
                return "bg-yellow-100 text-yellow-600";
            case "High":
                return "bg-orange-100 text-orange-600";
            case "Critical":
                return "bg-red-100 text-red-600";
            default:
                return "bg-gray-100 text-gray-600";
        }
    };

    return (
        <div className="flex min-h-screen bg-gray-50">

            <Sidebar />

            <main className="min-w-0 flex-1">

                <TopNavbar />

                <div className="p-6 md:p-8">

                    {error && (
                        <p className="text-red-500 mb-4">{error}</p>
                    )}
                    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">

                        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                            <p className="text-gray-500 text-sm">Total Tickets</p>
                            <h2 className="text-3xl font-bold text-blue-600 mt-3">
                                {stats.total}
                            </h2>
                        </div>

                        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                            <p className="text-gray-500 text-sm">Open Tickets</p>
                            <h2 className="text-3xl font-bold text-yellow-500 mt-3">
                                {stats.open}
                            </h2>
                        </div>

                        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                            <p className="text-gray-500 text-sm">In Progress</p>
                            <h2 className="text-3xl font-bold text-purple-600 mt-3">
                                {stats.inProgress}
                            </h2>
                        </div>

                        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                            <p className="text-gray-500 text-sm">Resolved</p>
                            <h2 className="text-3xl font-bold text-green-600 mt-3">
                                {stats.resolved}
                            </h2>
                        </div>

                    </div>

                    <div className="bg-white rounded-xl shadow-sm border border-gray-100 mt-8">
                        <div className="p-6 border-b border-gray-100">
                            <h2 className="text-lg font-bold text-gray-800">
                                My Recent Tickets
                            </h2>
                        </div>

                        <div className="overflow-x-auto">

                            <table className="w-full text-left">

                                <thead className="bg-gray-50 text-xs uppercase text-gray-500">
                                    <tr>
                                        <th className="px-4 py-3">Titre</th>
                                        <th className="px-4 py-3">Description</th>
                                        <th className="px-4 py-3">Status</th>
                                        <th className="px-4 py-3">Categorie</th>
                                        <th className="px-4 py-3">Priorité</th>
                                        <th className="px-4 py-3">Date</th>
                                    </tr>
                                </thead>

                                <tbody className="divide-y divide-gray-100 text-sm text-gray-500">

                                    {recentTickets?.map((ticket) => (
                                        <tr key={ticket._id} className="hover:bg-gray-50">

                                            <td className="px-4 py-3 font-medium text-gray-800">
                                                {ticket.title}
                                            </td>

                                            <td className="max-w-xs truncate px-4 py-3">
                                                {ticket.description}
                                            </td>

                                            <td className="px-4 py-3">
                                                <span className={`whitespace-nowrap rounded-full px-3 py-1 text-xs font-medium ${getStatusStyle(ticket.status)}`}>
                                                    {ticket.status}
                                                </span>
                                            </td>

                                            <td className="px-4 py-3">
                                                {ticket.category}
                                            </td>

                                            <td className="px-4 py-3">
                                                <span className={`rounded-full px-3 py-1 text-xs font-medium ${getPriorityStyle(ticket.priority)}`}>
                                                    {ticket.priority}
                                                </span>
                                            </td>

                                            <td className="px-4 py-3 whitespace-nowrap">
                                                {new Date(ticket.createdAt).toLocaleDateString()}
                                            </td>

                                        </tr>
                                    ))}

                                    {recentTickets?.length === 0 && (
                                        <tr>
                                            <td colSpan="6" className="px-4 py-10 text-center">
                                                Aucun ticket assigné.
                                            </td>
                                        </tr>
                                    )}

                                </tbody>

                            </table>

                        </div>

                    </div>

                </div>

            </main>

        </div>
    );
}
