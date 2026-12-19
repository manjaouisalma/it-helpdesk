import { useState, useEffect } from "react";
import Sidebar from "../../../components/sidebar";
import TopNavbar from "../../../components/TopNavbar";
import api from "../../../services/api";
import {Eye,Pencil,Trash2} from "lucide-react"
import ModifierTicket from "./ModifierTicket";
import TicketDetails from "./TicketsDetails";
const priorityColors={
    Low:"bg-gray-100 text-gray-700",
    Medium:"bg-yellow-100 text-yellow-800",
    High:"bg-orange-100 text-orange-800",
    Critical:"bg-red-100 text-red-700"
}

const statusColors={
    "Open":"bg-blue-100 text-blue-700",
    "In Progress":"bg-purple-100 text-purple-700",
    "Pending":"bg-yellow-100 text-yellow-800",
    "Resolved":"bg-green-100 text-green-700",
    "Closed":"bg-gray-200 text-gray-700"
}

const badge="inline-block whitespace-nowrap rounded-full px-3 py-1 text-xs font-medium"

function MesTickets(){
    const [tickets,setTickets]=useState([])
    const [error,setError]=useState("")
    const [ticketToDelete,setTicketToDelete]=useState(null)
    const [ticketToEdit,setTicketToEdit]=useState(null)
    const [selectedTicket,setSelectedTicket]=useState(null)

    const getMesTickets=async()=>{
        try{
            const response=await api.get('/tickets/mes-tickets')
            setTickets(response.data.Tickets)
        }catch(error){
            setError(error.message)
        }
    }

    useEffect(()=>{
        getMesTickets()
    },[])

    const deleteTicket=async(id)=>{
        try{
            await api.delete(`/tickets/mes-tickets/${id}`)
            await getMesTickets()
        }catch(error){
            setError(error.message)
        }finally{
            setTicketToDelete(null)
        }
    }

    return(
        <div className="flex min-h-screen bg-gray-50">
            <Sidebar/>
            <main className="min-w-0 flex-1">
                <TopNavbar/>
                <div className="p-6 md:p-8">
                    <h1 className="mb-6 text-xl font-semibold text-gray-900">Mes tickets</h1>

                    {error && (
                        <p className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                            {error}
                        </p>
                    )}

                    {!error && tickets?.length === 0 && (
                        <p className="text-sm text-gray-500">Aucun ticket pour le moment.</p>
                    )}

                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
                        {tickets?.map((t)=>(
                            <div key={t._id} className="flex flex-col rounded-xl border border-gray-200 bg-white p-5">
                                <div className="mb-3 flex items-start justify-between gap-3">
                                    <h2 className="font-semibold text-gray-900">{t.title}</h2>
                                    <span className={`${badge} ${statusColors[t.status]}`}>{t.status}</span>
                                </div>
                                <p className="mb-4 line-clamp-3 text-sm text-gray-600">{t.description}</p>
                                <div className="mt-auto flex items-center justify-between border-t border-gray-100 pt-3">
                                    <span className="text-sm text-gray-500">{t.category}</span>
                                    <span className={`${badge} ${priorityColors[t.priority]}`}>{t.priority}</span>
                                </div>

                                <div className="flex items-center gap-1 border-t border-gray-100 pt-3">
                                    <button
                                        onClick={()=>setSelectedTicket(t)}
                                        className="shrink-0 rounded-lg p-2 text-blue-500 transition hover:bg-blue-50 hover:text-blue-700"
                                        title="Voir le ticket">
                                        <Eye size={18} />
                                    </button>

                                    {t.status === "Open" && (
                                        <>
                                            <button
                                                onClick={()=>setTicketToEdit(t)}
                                                className="shrink-0 rounded-lg p-2 text-yellow-500 transition hover:bg-yellow-50 hover:text-yellow-700"
                                                title="Modifier le ticket">
                                                <Pencil size={18} />
                                            </button>
                                            <button
                                                onClick={()=>setTicketToDelete(t)}
                                                className="shrink-0 rounded-lg p-2 text-red-500 transition hover:bg-red-50 hover:text-red-700"
                                                title="Supprimer le ticket">
                                                <Trash2 size={18} />
                                            </button>
                                        </>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </main>

            {ticketToDelete && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
                    <div className="w-full max-w-md rounded-xl bg-white p-6">
                        <h2 className="text-lg font-semibold text-gray-900">Supprimer le ticket</h2>
                        <p className="mt-2 text-sm text-gray-600">
                            Voulez-vous vraiment supprimer le ticket <span className="font-medium">« {ticketToDelete.title} »</span> ? Cette action est irréversible.
                        </p>
                        <div className="mt-6 flex justify-end gap-3">
                            <button
                                onClick={()=>setTicketToDelete(null)}
                                className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50">
                                Annuler
                            </button>
                            <button
                                onClick={()=>deleteTicket(ticketToDelete._id)}
                                className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700">
                                Supprimer
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {ticketToEdit && (
                <ModifierTicket
                    ticket={ticketToEdit}
                    onClose={()=>setTicketToEdit(null)}
                    onUpdated={()=>{
                        setTicketToEdit(null)
                        getMesTickets()
                    }}
                />
            )}

            {
                selectedTicket && (
                    <TicketDetails
                    ticket={selectedTicket}
                    onClose={()=>setSelectedTicket(null)}
                    getStatusStyle={(s)=>statusColors[s]}
                    getPriorityStyle={(p)=>priorityColors[p]}
                />
                
            )}
        </div>
    )
}

export default MesTickets;