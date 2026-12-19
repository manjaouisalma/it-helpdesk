import { useEffect, useState } from "react";
import Sidebar from "../../../components/sidebar";
import api from "../../../services/api";
import { Trash2, Eye, X, AlertTriangle, Pencil, ChevronLeft, ChevronRight } from "lucide-react";
import AssignerTicket from "./AssignerTicket";
import TopNavbar from "../../../components/TopNavbar";
function Tickets() {
    const [tickets, setTickets] = useState([])
    const [message, setMessage] = useState("")
    const [loading, setLoading] = useState(true)
    const [search, setSearch] = useState("")
    const [status, setStatus] = useState("all")
    const [messageType, setMessageType] = useState("success")

    // States pour les fenêtres
    const [selectedTicket, setSelectedTicket] = useState(null)
    const [ticketToDelete, setTicketToDelete] = useState(null)

    const [currentPage, setCurrentPage] = useState(1)
    const ticketsPerPage = 3

    const showMessage = (text, type = "success") => {
        setMessage(text)
        setMessageType(type)
    }

    useEffect(() => {
        if (!message) return
        const timer = setTimeout(() => setMessage(""), 4000)
        return () => clearTimeout(timer)
    }, [message])

    useEffect(() => {
        const getTickets = async () => {
            try {
                const response = await api.get(`/tickets?status=${status}`);
                setTickets(response.data.Tickets);
            } catch (error) {
                showMessage(error.message, "error");
            } finally {
                setLoading(false);
            }
        };
        getTickets();
    }, [status]);

    const filtertickets = tickets.filter((ticket) => {
        return ticket.title.toLowerCase().includes(search.toLowerCase())
    })

    const totalPages = Math.ceil(filtertickets.length / ticketsPerPage)
    const indexOfLastTicket = currentPage * ticketsPerPage
    const indexOfFirstTicket = indexOfLastTicket - ticketsPerPage
    const currentTickets = filtertickets.slice(indexOfFirstTicket, indexOfLastTicket)

    const getPriorityStyle = (priority) => {
        switch (priority) {
            case "High":
                return "bg-red-100 text-red-700";
            case "Medium":
                return "bg-orange-100 text-orange-700";
            case "Low":
                return "bg-green-100 text-green-700"
            default:
                return "bg-gray-100 text-gray-700";
        }
    };

    const getStatusStyle = (status) => {
        switch (status) {
            case "Open":
                return "bg-blue-100 text-blue-700";
            case "In Progress":
                return "bg-yellow-100 text-yellow-700";
            case "Pending":
                return "bg-orange-100 text-orange-700";
            case "Resolved":
                return "bg-green-100 text-green-700";
            default:
                return "bg-gray-100 text-gray-700";
        }
    }

    const deleteTicket = async (id) => {
        try {
            await api.delete(`/tickets/${id}`)
            setTickets(tickets.filter((ticket) => ticket._id !== id))
            setTicketToDelete(null)
            if (currentTickets.length === 1 && currentPage > 1) {
                setCurrentPage(currentPage - 1)
            }
            showMessage("Ticket supprimé avec succès !", "success")
        } catch (error) {
            setTicketToDelete(null)
            showMessage(error.response?.data?.message || error.message, "error")
        }
    }

    const voirTicket = async (id) => {
        try {
            await api.get(`/tickets/${id}`)
            setSelectedTicket(tickets.find((ticket) => ticket._id === id))
        } catch (error) {
            showMessage(error.message, "error")
        }
    }

    return (
        <div className="flex min-h-screen bg-gray-50">
            <Sidebar />
            <main className="min-w-0 flex-1">
                <TopNavbar/>
            <div className="p-6 md:p-8">
                <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
                    <div className="flex flex-col gap-3 border-b border-gray-100 p-4 lg:flex-row lg:items-center lg:justify-between">
                        <div>
                            <h2 className="text-lg font-semibold text-gray-800">
                                All tickets
                            </h2>
                            <p className="mt-1 text-sm text-gray-500">
                                List of support requests
                            </p>
                        </div>

                        <div className="flex flex-col gap-3 sm:flex-row">
                            <select
                                value={status}
                                onChange={(e) => {
                                    setStatus(e.target.value)
                                    setCurrentPage(1)
                                }}
                                className="rounded-xl border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm text-gray-700 outline-none transition focus:border-green-400 focus:ring-2 focus:ring-green-100"
                            >
                                <option value="all">Tous les status</option>
                                <option value="Open">Open</option>
                                <option value="In Progress">In Progress</option>
                                <option value="Pending">Pending</option>
                                <option value="Resolved">Resolved</option>
                                <option value="Closed">Closed</option>
                            </select>
                            <input
                                type="text"
                                placeholder="Search ticket..."
                                value={search}
                                onChange={(e) => {
                                    setSearch(e.target.value)
                                    setCurrentPage(1)
                                }}
                                className="w-full rounded-xl border border-gray-200 bg-gray-50 py-2.5 pl-4 pr-4 text-sm outline-none transition focus:border-green-400 focus:ring-2 focus:ring-green-100 sm:w-64"
                            />
                        </div>
                    </div>
                    {message && (
                        <div
                            className={`m-4 flex items-center justify-between gap-3 rounded-lg border p-4 text-sm font-medium ${
                                messageType === "success"
                                    ? "border-green-200 bg-green-50 text-green-700"
                                    : "border-red-200 bg-red-50 text-red-600"
                            }`}
                        >
                            <span>{message}</span>
                            <button
                                onClick={() => setMessage("")}
                                className="rounded p-1 transition hover:bg-black/5"
                            >
                                <X size={16} />
                            </button>
                        </div>
                    )}

                    {loading ? (
                        <div className="p-10 text-center text-gray-500">
                            Loading tickets...
                        </div>
                    ) : (
                        <div>
                            <table className="w-full table-fixed text-left">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="w-[20%] px-3 py-3 text-xs font-semibold uppercase tracking-wider text-gray-500">
                                            Title
                                        </th>
                                        <th className="w-[13%] px-3 py-3 text-xs font-semibold uppercase tracking-wider text-gray-500">
                                            Status
                                        </th>
                                        <th className="w-[13%] px-3 py-3 text-xs font-semibold uppercase tracking-wider text-gray-500">
                                            Category
                                        </th>
                                        <th className="w-[11%] px-3 py-3 text-xs font-semibold uppercase tracking-wider text-gray-500">
                                            Priority
                                        </th>
                                        <th className="w-[24%] px-3 py-3 text-xs font-semibold uppercase tracking-wider text-gray-500">
                                            Assigned To
                                        </th>
                                        <th className="w-[110px] px-3 py-3 text-center text-xs font-semibold uppercase tracking-wider text-gray-500">
                                            Action
                                        </th>
                                    </tr>
                                </thead>

                                <tbody className="divide-y divide-gray-100">
                                    {currentTickets.map((ticket) => (
                                        <tr
                                            key={ticket._id}
                                            className="align-middle transition hover:bg-gray-50">
                                            <td className="px-3 py-3">
                                                <p className="truncate font-medium text-gray-800">
                                                    {ticket.title}
                                                </p>
                                            </td>
                                            <td className="px-3 py-3">
                                                <span className={`inline-flex whitespace-nowrap rounded-full px-3 py-1 text-xs font-medium ${getStatusStyle(ticket.status)}`}>
                                                    {ticket.status}
                                                </span>
                                            </td>

                                            <td className="px-3 py-3">
                                                <p className="truncate text-sm text-gray-500">
                                                    {ticket.category}
                                                </p>
                                            </td>

                                            <td className="px-3 py-3">
                                                <span className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${getPriorityStyle(ticket.priority)}`}>
                                                    {ticket.priority}
                                                </span>
                                            </td>

                                            <td className="px-3 py-3">
                                                <div className="flex flex-col items-start gap-1.5">
                                                    <p className="w-full truncate text-sm text-gray-500">
                                                        {ticket.assignedTo
                                                            ? ticket.assignedTo.nom : "Non assigné"}
                                                    </p>
                                                    <AssignerTicket
                                                        ticketId={ticket._id}
                                                        onAssigned={() => window.location.reload()}
                                                    />
                                                </div>
                                            </td>

                                            <td className="px-3 py-3">
                                                <div className="flex flex-nowrap items-center justify-center gap-1">
                                                    <button
                                                        onClick={() => voirTicket(ticket._id)}
                                                        className="shrink-0 rounded-lg p-2 text-blue-500 transition hover:bg-blue-50 hover:text-blue-700"
                                                        title="Voir le ticket">
                                                        <Eye size={18} />
                                                    </button>
                                                    <button
                                                        onClick={() => setTicketToDelete(ticket._id)}
                                                        className="shrink-0 rounded-lg p-2 text-red-500 transition hover:bg-red-50 hover:text-red-700"
                                                        title="Supprimer le ticket">
                                                        <Trash2 size={18} />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                    {filtertickets.length === 0 && (
                                        <tr>
                                            <td
                                                colSpan="6"
                                                className="px-6 py-12 text-center">
                                                <div className="flex flex-col items-center">
                                                    <div className="mb-3 rounded-full bg-gray-100 p-4">
                                                        <span className="text-2xl">
                                                            🎫
                                                        </span>
                                                    </div>
                                                    <p className="font-medium text-gray-700">
                                                        No tickets found
                                                    </p>
                                                    <p className="mt-1 text-sm text-gray-500">
                                                        There are no tickets to display.
                                                    </p>
                                                </div>
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    )}
                    
                    {!loading && filtertickets.length > 0 && (
                        <div className="flex flex-col gap-4 border-t border-gray-100 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">

                            <p className="text-sm text-gray-500">
                                Showing{" "}
                                <span className="font-semibold text-gray-800">{indexOfFirstTicket + 1}</span>
                                {" "}to{" "}
                                <span className="font-semibold text-gray-800">
                                    {Math.min(indexOfLastTicket, filtertickets.length)}
                                </span>
                                {" "}of{" "}
                                <span className="font-semibold text-gray-800">{filtertickets.length}</span>
                                {" "}tickets
                            </p>

                            <div className="flex items-center gap-2">
                                <button
                                    onClick={() => setCurrentPage(currentPage - 1)}
                                    disabled={currentPage === 1}
                                    className="flex items-center gap-1 rounded-lg border border-gray-200 px-3 py-2 text-sm font-medium text-gray-600 transition hover:border-green-300 hover:bg-green-50 hover:text-green-700 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-gray-200 disabled:hover:bg-transparent disabled:hover:text-gray-600"
                                >
                                    <ChevronLeft size={16} />
                                    Previous
                                </button>

                                {Array.from({ length: totalPages }, (_, index) => index + 1).map((page) => (
                                    <button
                                        key={page}
                                        onClick={() => setCurrentPage(page)}
                                        className={`h-9 w-9 rounded-lg text-sm font-semibold transition ${
                                            currentPage === page
                                                ? "bg-green-600 text-white shadow-sm"
                                                : "border border-gray-200 text-gray-600 hover:border-green-300 hover:bg-green-50 hover:text-green-700"
                                        }`}
                                    >
                                        {page}
                                    </button>
                                ))}

                                <button
                                    onClick={() => setCurrentPage(currentPage + 1)}
                                    disabled={currentPage === totalPages}
                                    className="flex items-center gap-1 rounded-lg border border-gray-200 px-3 py-2 text-sm font-medium text-gray-600 transition hover:border-green-300 hover:bg-green-50 hover:text-green-700 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-gray-200 disabled:hover:bg-transparent disabled:hover:text-gray-600"
                                >
                                    Next
                                    <ChevronRight size={16} />
                                </button>
                            </div>
                        </div>
                    )}
                </div>
        </div>
            </main>

{/* DETAILS MODAL */}
{selectedTicket && (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/50 p-4">
        <div className="w-full max-w-2xl overflow-hidden rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-gray-100 px-6 py-5">

                <div>
                    <div className="flex items-center gap-3">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-100">
                            <span className="text-2xl">🎫</span>
                        </div>

                        <div>
                            <h2 className="text-xl font-bold text-gray-800">
                                Ticket Details
                            </h2>
                            <p className="text-xs text-gray-500">
                                Support request information
                            </p>
                        </div>
                    </div>
                </div>

                <button
                    onClick={() => setSelectedTicket(null)}
                    className="rounded-lg p-2 text-gray-400 transition hover:bg-gray-100 hover:text-gray-700"
                >
                    <X size={20} />
                </button>

            </div>
            <div className="max-h-[70vh] space-y-6 overflow-y-auto p-6">
                <div>
                    <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-gray-400">
                        Ticket title
                    </p>
                    <h3 className="text-lg font-bold text-gray-800">
                        {selectedTicket.title}
                    </h3>
                </div>
                <div>
                    <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-gray-400">
                        Description
                    </p>
                    <div className="rounded-xl border border-gray-100 bg-gray-50 p-4 text-sm leading-7 text-gray-700">
                        {selectedTicket.description || "No description provided."}
                    </div>
                </div>
                <div>
                    <h3 className="mb-4 text-sm font-bold text-gray-800">
                        Ticket Information
                    </h3>
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div className="rounded-xl border border-gray-100 p-4">
                            <div className="mb-3 flex items-center gap-2">
                                <div className="h-2 w-2 rounded-full bg-blue-500"></div>
                                <p className="text-xs font-medium text-gray-500">
                                    Status
                                </p>
                            </div>
                            <span className={`rounded-full px-3 py-1.5 text-xs font-semibold ${getStatusStyle(selectedTicket.status)}`}>
                                {selectedTicket.status}
                            </span>
                        </div>
                        <div className="rounded-xl border border-gray-100 p-4">
                            <div className="mb-3 flex items-center gap-2">
                                <div className="h-2 w-2 rounded-full bg-orange-500"></div>
                                <p className="text-xs font-medium text-gray-500">
                                    Priority
                                </p>
                            </div>
                            <span className={`rounded-full px-3 py-1.5 text-xs font-semibold ${getPriorityStyle(selectedTicket.priority)}`}>
                                {selectedTicket.priority}
                            </span>
                        </div>
                        <div className="rounded-xl border border-gray-100 p-4">
                            <p className="mb-2 text-xs font-medium text-gray-500">
                                Category
                            </p>
                            <p className="text-sm font-semibold text-gray-800">
                                {selectedTicket.category || "Not specified"}
                            </p>
                        </div>
                        <div className="rounded-xl border border-gray-100 p-4">
                            <p className="mb-2 text-xs font-medium text-gray-500">
                                Created By
                            </p>
                            <p className="break-all text-sm font-semibold text-gray-800">
                                {selectedTicket.createdBy?.nom
                                    ? `${selectedTicket.createdBy.nom}`
                                    : selectedTicket.createdBy|| "Not assigned"}
                            </p>
                        </div>
                        <div className="rounded-xl border border-gray-100 p-4">
                            <p className="mb-2 text-xs font-medium text-gray-500">
                                Assigned To
                            </p>

                            <p className="break-all text-sm font-semibold text-gray-800">
                                {selectedTicket.assignedTo?.nom
                                    ? `${selectedTicket.assignedTo.nom}`
                                    : selectedTicket.assignedTo || "Not assigned"}
                            </p>
                        </div>
                        <div className="rounded-xl border border-gray-100 p-4">
                            <p className="mb-2 text-xs font-medium text-gray-500">
                                Resolved At
                            </p>
                            <p className="text-sm font-semibold text-gray-800">
                                {selectedTicket.resolvedAt
                                    ? new Date(selectedTicket.resolvedAt).toLocaleDateString("fr-FR")
                                    : "Not resolved yet"}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
            <div className="flex justify-end border-t border-gray-100 bg-gray-50 px-6 py-4">
                <button
                    onClick={() => setSelectedTicket(null)}
                    className="rounded-xl bg-gray-800 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-gray-700"
                >
                    Fermer
                </button>

            </div>

        </div>
    </div>
)}
          {/* DELETE CONFIRMATION MODAL */}
            {ticketToDelete && (
                <div className="fixed inset-0 z-[60] flex items-center justify-center bg-gray-900/50 p-4">

                    <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">

                        <div className="flex flex-col items-center text-center">

                            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-red-100">
                                <AlertTriangle size={28} className="text-red-600" />
                            </div>

                            <h2 className="text-xl font-bold text-gray-800">
                                Supprimer ce ticket ?
                            </h2>

                            <p className="mt-3 text-sm leading-6 text-gray-500">
                                Êtes-vous sûre de vouloir supprimer ce ticket ?
                                Cette action est irréversible.
                            </p>

                        </div>

                        <div className="mt-7 flex gap-3">

                            <button
                                onClick={() => setTicketToDelete(null)}
                                className="flex-1 rounded-xl border border-gray-200 px-4 py-2.5 text-sm font-semibold text-gray-600 transition hover:bg-gray-50"
                            >
                                Annuler
                            </button>

                            <button
                                onClick={() => deleteTicket(ticketToDelete)}
                                className="flex-1 rounded-xl bg-red-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-red-700"
                            >
                                Supprimer
                            </button>

                        </div>
                    </div>
                </div>
            )}

        </div>
    );
}

export default Tickets;