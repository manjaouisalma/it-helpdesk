import { useEffect, useState } from "react";
import Sidebar from "../../../components/sidebar";
import TopNavbar from "../../../components/TopNavbar";
import api from "../../../services/api";
import { Eye, ChevronLeft, ChevronRight } from "lucide-react";
import TicketDetails from "./TicketsDetais";

function TicketsListe(){
    const [tickets,setTickets]=useState([])
    const [error,setError]=useState("")
    const [loading,setLoading]=useState(true)
    const [search,setSearch]=useState("")
    const [status,setStatus]=useState("all")
    const [selectedTicket,setSelectedTicket]=useState(null)
    const [currentPage,setCurrentPage]=useState(1)
    const ticketsPerPage=3

    useEffect(()=>{
        const getMyTickets=async()=>{
            try{
                const response=await api.get(`/tickets/my-tickets?status=${status}`)
                setTickets(response.data)
            }catch(error){
                setError(error.message)
            }finally{
                setLoading(false)
            }
        }
        getMyTickets();
    },[status])

    const filterTickets=tickets.filter((ticket)=>
        ticket.title.toLowerCase().includes(search.toLowerCase())
    )

    const totalPages=Math.ceil(filterTickets.length/ticketsPerPage)
    const indexOfLastTicket=currentPage*ticketsPerPage
    const indexOfFirstTicket=indexOfLastTicket-ticketsPerPage
    const currentTickets=filterTickets.slice(indexOfFirstTicket,indexOfLastTicket)

    const getStatusStyle=(status)=>{
        if(status==="Open") return "bg-blue-100 text-blue-700"
        if(status==="In Progress") return "bg-yellow-100 text-yellow-700"
        if(status==="Pending") return "bg-orange-100 text-orange-700"
        if(status==="Resolved") return "bg-green-100 text-green-700"
        return "bg-gray-100 text-gray-700"
    }

    const getPriorityStyle=(priority)=>{
        if(priority==="High") return "bg-red-100 text-red-700"
        if(priority==="Medium") return "bg-orange-100 text-orange-700"
        if(priority==="Low") return "bg-green-100 text-green-700"
        return "bg-gray-100 text-gray-700"
    }
    const updateTicket=(updated)=>{
    setTickets(tickets.map((t)=>t._id===updated._id ? updated : t))
    setSelectedTicket(updated)
}

    return(
        <div className="flex min-h-screen bg-gray-50">
            <Sidebar/>
            <main className="min-w-0 flex-1">
                <TopNavbar/>
                <div className="p-6 md:p-8">
                    <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
                        <div className="flex flex-col gap-3 border-b border-gray-100 p-4 lg:flex-row lg:items-center lg:justify-between">
                            <h2 className="text-lg font-semibold text-gray-800">Mes tickets</h2>
                            <div className="flex flex-col gap-3 sm:flex-row">
                                <select
                                    value={status}
                                    onChange={(e)=>{
                                        setStatus(e.target.value)
                                        setCurrentPage(1)
                                    }}
                                    className="rounded-xl border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm text-gray-700 outline-none focus:border-green-400 focus:ring-2 focus:ring-green-100"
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
                                    placeholder="Rechercher..."
                                    value={search}
                                    onChange={(e)=>{
                                        setSearch(e.target.value)
                                        setCurrentPage(1)
                                    }}
                                    className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm outline-none focus:border-green-400 focus:ring-2 focus:ring-green-100 sm:w-64"
                                />
                            </div>
                        </div>

                        {error && <p className="m-4 rounded-lg bg-red-50 p-4 text-sm text-red-600">{error}</p>}

                        {loading ? (
                            <p className="p-10 text-center text-gray-500">Chargement...</p>
                        ) : (
                            <div className="overflow-x-auto">
                                <table className="w-full text-left">
                                    <thead className="bg-gray-50 text-xs uppercase text-gray-500">
                                        <tr>
                                            <th className="px-4 py-3">Titre</th>
                                            <th className="px-4 py-3">Description</th>
                                            <th className="px-4 py-3">Status</th>
                                            <th className="px-4 py-3">Categorie</th>
                                            <th className="px-4 py-3">Priorité</th>
                                            <th className="px-4 py-3">Action</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-100 text-sm text-gray-500">
                                        {currentTickets.map((ticket)=>(
                                            <tr key={ticket._id} className="hover:bg-gray-50">
                                                <td className="px-4 py-3 font-medium text-gray-800">{ticket.title}</td>
                                                <td className="max-w-xs truncate px-4 py-3">{ticket.description}</td>
                                                <td className="px-4 py-3">
                                                    <span className={`whitespace-nowrap rounded-full px-3 py-1 text-xs font-medium ${getStatusStyle(ticket.status)}`}>
                                                        {ticket.status}
                                                    </span>
                                                </td>
                                                <td className="px-4 py-3">{ticket.category}</td>
                                                <td className="px-4 py-3">
                                                    <span className={`rounded-full px-3 py-1 text-xs font-medium ${getPriorityStyle(ticket.priority)}`}>
                                                        {ticket.priority}
                                                    </span>
                                                </td>
                                                <td className="px-4 py-3">
                                                    <button
                                                        onClick={()=>setSelectedTicket(ticket)}
                                                        className="rounded-lg p-2 text-blue-500 hover:bg-blue-50"
                                                        title="Voir le ticket">
                                                        <Eye size={18}/>
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                        {filterTickets.length===0 && (
                                            <tr>
                                                <td colSpan="6" className="px-4 py-10 text-center">Aucun ticket</td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        )}

                        {!loading && filterTickets.length>0 && (
                            <div className="flex flex-col gap-4 border-t border-gray-100 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
                                <p className="text-sm text-gray-500">
                                    Showing {indexOfFirstTicket+1} to {Math.min(indexOfLastTicket,filterTickets.length)} of {filterTickets.length} tickets
                                </p>
                                <div className="flex items-center gap-2">
                                    <button
                                        onClick={()=>setCurrentPage(currentPage-1)}
                                        disabled={currentPage===1}
                                        className="flex items-center gap-1 rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-600 hover:bg-green-50 disabled:opacity-40"
                                    >
                                        <ChevronLeft size={16}/>
                                        Previous
                                    </button>
                                    {Array.from({length:totalPages},(_,index)=>index+1).map((page)=>(
                                        <button
                                            key={page}
                                            onClick={()=>setCurrentPage(page)}
                                            className={`h-9 w-9 rounded-lg text-sm font-semibold ${
                                                currentPage===page
                                                    ? "bg-green-600 text-white"
                                                    : "border border-gray-200 text-gray-600 hover:bg-green-50"
                                            }`}
                                        >
                                            {page}
                                        </button>
                                    ))}
                                    <button
                                        onClick={()=>setCurrentPage(currentPage+1)}
                                        disabled={currentPage===totalPages}
                                        className="flex items-center gap-1 rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-600 hover:bg-green-50 disabled:opacity-40"
                                    >
                                        Next
                                        <ChevronRight size={16}/>
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </main>
            <TicketDetails
                ticket={selectedTicket}
                onClose={()=>setSelectedTicket(null)}
                onUpdated={updateTicket}
                getStatusStyle={getStatusStyle}
                getPriorityStyle={getPriorityStyle}
            />
        </div>
    )
}

export default TicketsListe;