import { X } from "lucide-react";
import api from "../../../services/api";

function TicketDetails({ticket:selectedTicket,onClose,onUpdated,getStatusStyle,getPriorityStyle}){
    if(!selectedTicket) return null

    const changeStatus=async(newStatus)=>{
        try{
            const response=await api.put(`/tickets/${selectedTicket._id}/status`,{status:newStatus})
            onUpdated({
                ...selectedTicket,
                status:response.data.ticket.status,
                resolvedAt:response.data.ticket.resolvedAt
            })
        }catch(error){
            alert(error.response?.data?.message || error.message)
        }
    }

    return(
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/50 p-4">
            <div className="w-full max-w-2xl overflow-hidden rounded-2xl bg-white shadow-2xl">

                <div className="flex items-center justify-between border-b border-gray-100 px-6 py-5">
                    <div className="flex items-center gap-3">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-100">
                            <span className="text-2xl">🎫</span>
                        </div>
                        <div>
                            <h2 className="text-xl font-bold text-gray-800">Ticket Details</h2>
                            <p className="text-xs text-gray-500">Support request information</p>
                        </div>
                    </div>
                    <button
                        onClick={onClose}
                        className="rounded-lg p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-700"
                    >
                        <X size={20}/>
                    </button>
                </div>

                <div className="max-h-[70vh] space-y-6 overflow-y-auto p-6">
                    <div>
                        <p className="mb-2 text-xs font-semibold uppercase text-gray-400">Ticket title</p>
                        <h3 className="text-lg font-bold text-gray-800">{selectedTicket.title}</h3>
                    </div>

                    <div>
                        <p className="mb-2 text-xs font-semibold uppercase text-gray-400">Description</p>
                        <div className="rounded-xl border border-gray-100 bg-gray-50 p-4 text-sm leading-7 text-gray-700">
                            {selectedTicket.description || "No description provided."}
                        </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div className="rounded-xl border border-gray-100 p-4">
                            <p className="mb-2 text-xs font-medium text-gray-500">Status</p>
                            <span className={`rounded-full px-3 py-1.5 text-xs font-semibold ${getStatusStyle(selectedTicket.status)}`}>
                                {selectedTicket.status}
                            </span>
                            <select
                                value={selectedTicket.status}
                                onChange={(e)=>changeStatus(e.target.value)}
                                className="mt-3 block w-full rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 text-sm"
                            >
                                <option value="Open">Open</option>
                                <option value="In Progress">In Progress</option>
                                <option value="Pending">Pending</option>
                                <option value="Resolved">Resolved</option>
                                <option value="Closed">Closed</option>
                            </select>
                        </div>

                        <div className="rounded-xl border border-gray-100 p-4">
                            <p className="mb-2 text-xs font-medium text-gray-500">Priority</p>
                            <span className={`rounded-full px-3 py-1.5 text-xs font-semibold ${getPriorityStyle(selectedTicket.priority)}`}>
                                {selectedTicket.priority}
                            </span>
                        </div>

                        <div className="rounded-xl border border-gray-100 p-4">
                            <p className="mb-2 text-xs font-medium text-gray-500">Category</p>
                            <p className="text-sm font-semibold text-gray-800">
                                {selectedTicket.category || "Not specified"}
                            </p>
                        </div>

                        <div className="rounded-xl border border-gray-100 p-4">
                            <p className="mb-2 text-xs font-medium text-gray-500">Created By</p>
                            <p className="break-all text-sm font-semibold text-gray-800">
                                {selectedTicket.createdBy?.nom
                                    ? `${selectedTicket.createdBy.email}`
                                    : selectedTicket.createdBy || "Unknown"}
                            </p>
                        </div>

                        <div className="rounded-xl border border-gray-100 p-4">
                            <p className="mb-2 text-xs font-medium text-gray-500">Resolved At</p>
                            <p className="text-sm font-semibold text-gray-800">
                                {selectedTicket.resolvedAt
                                    ? new Date(selectedTicket.resolvedAt).toLocaleDateString("fr-FR")
                                    : "Not resolved yet"}
                            </p>
                        </div>
                    </div>
                </div>

                <div className="flex justify-end border-t border-gray-100 bg-gray-50 px-6 py-4">
                    <button
                        onClick={onClose}
                        className="rounded-xl bg-gray-800 px-6 py-2.5 text-sm font-semibold text-white hover:bg-gray-700"
                    >
                        Fermer
                    </button>
                </div>

            </div>
        </div>
    )
}

export default TicketDetails