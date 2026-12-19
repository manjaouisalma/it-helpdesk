import { useEffect, useState } from "react"
import { Search, Plus, Trash2, X, AlertTriangle,CheckCircle ,UserCheck, UserX } from "lucide-react"
import Sidebar from "../../../components/sidebar"
import api from "../../../services/api"
import CreateAgent from "./CreateAgent"
import TopNavbar from "../../../components/TopNavbar"
const ITEMS_PER_PAGE = 4

function Agents() {
    const [agents, setAgents] = useState([])
    const [message, setMessage] = useState("")
    const [loading, setLoading] = useState(true)
    const [success, setSuccess] = useState("")
    const [search,setSearch]=useState("")
    const [status,setStatus] = useState("")
    const [page, setPage] = useState(1)
    const [showCreate, setShowCreate] = useState(false)
    const [agentToDelete, setAgentToDelete] = useState(null)

    const getAgent = async () => {
        try {
            const response = await api.get(`/users/agent?status=${status}`)
            setAgents(response.data.Agent)
        } catch (error) {
            setMessage(error.response?.data?.message || "Erreur lors du chargement des agents")
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        getAgent()
    }, [status])

    useEffect(() => {
        if (!success) return
        const timer = setTimeout(() => setSuccess(""), 3000)
        return () => clearTimeout(timer)
    }, [success])

    const confirmDelete = async () => {
    try {
        const response = await api.delete(`/users/agent/${agentToDelete._id}`)
        setAgents(agents.filter((a) => a._id !== agentToDelete._id))
        if (page > 1 && currentAgents.length === 1) setPage(page - 1)
        setSuccess(response.data.message || "Agent supprimé avec succès")
        setAgentToDelete(null)
    } catch (error) {
        alert(error.response?.data?.message || "Erreur lors de la suppression")
        setAgentToDelete(null)
    }
}

const toggleStatus = async (id) => {
    try {
        const response = await api.patch(`/users/agent/${id}/status`)
        setSuccess(response.data.message)
        getAgent()
    } catch (error) {
        alert(error.response?.data?.message || "Erreur lors du changement de statut")
    }
}

    const filtrerAgent=agents.filter((agent)=>{
        return agent.nom.toLowerCase().includes(search.toLocaleLowerCase())
    })

    const totalPages = Math.max(1, Math.ceil(filtrerAgent.length / ITEMS_PER_PAGE))
    const start = (page - 1) * ITEMS_PER_PAGE
    const currentAgents = filtrerAgent.slice(start, start + ITEMS_PER_PAGE)

    return (
        <div className="flex min-h-screen bg-gray-50">
            {success && (
            <div className="fixed right-6 top-6 z-[60] flex items-center gap-3 rounded-xl border border-emerald-200 bg-white px-5 py-3 shadow-lg">
                <CheckCircle size={20} className="text-emerald-500" />
                <span className="text-sm font-medium text-gray-800">{success}</span>
            </div>
        )}
            <Sidebar />

            <main className="min-w-0 flex-1">
                <TopNavbar/>
            <div className="p-6 md:p-8">

                <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex flex-1 flex-col gap-3 sm:flex-row">
                        <div className="relative w-full sm:max-w-xs">
                            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                            <input
                                type="text"
                                placeholder="Rechercher un agent..."
                                value={search}
                                onChange={(e)=>setSearch(e.target.value)}
                                className="w-full rounded-lg border border-gray-300 bg-white py-2.5 pl-10 pr-3 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                            />
                        </div>
                        <select className="rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-600 outline-none focus:border-emerald-500"
                            value={status}
                            onChange={(e)=>{
                                    console.log("status selected",e.target.value)
                                    setStatus(e.target.value)
                                    setPage(1)
                                }}
                            >
                            <option value="">Tous les statuts</option>
                            <option value="true">Actif</option>
                            <option value="false">Désactivé</option>
                        </select>
                    </div>

                    <button
                        onClick={() => setShowCreate(true)}
                        className="flex items-center justify-center gap-2 rounded-lg bg-emerald-500 px-4 py-2.5 text-sm font-medium text-white shadow-sm hover:bg-emerald-600"
                    >
                        <Plus size={18} />
                        Ajouter agent
                    </button>
                </div>

                {message && (
                    <div className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                        {message}
                    </div>
                )}
                {loading && (
                    <div className="rounded-xl bg-white p-10 text-center text-gray-500 shadow-sm">
                        Chargement...
                    </div>
                )}
                {!loading && !message && (
                    <div className="overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-gray-200">
                        <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-gray-200">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">Agent</th>
                                        <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">Email</th>
                                        <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">Statut</th>
                                        <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">Créé le</th>
                                        <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">Action</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100">
                                    {currentAgents.length === 0 ? (
                                        <tr>
                                            <td colSpan="5" className="px-6 py-10 text-center text-gray-500">
                                                Aucun agent trouvé
                                            </td>
                                        </tr>
                                    ) : (
                                        currentAgents.map((agent) => (
                                            <tr key={agent._id} className="transition hover:bg-gray-50">
                                                <td className="px-6 py-4">
                                                    <div className="flex items-center gap-3">
                                                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-100 text-sm font-bold uppercase text-emerald-700">
                                                            {agent.nom?.charAt(0) || "?"}
                                                        </div>
                                                        <span className="font-medium text-gray-800">{agent.nom}</span>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 text-sm text-gray-600">{agent.email}</td>
                                                <td className="px-6 py-4">
                                                    <span
                                                        className={`rounded-full px-3 py-1 text-xs font-semibold ${
                                                            agent.isActive !== false
                                                                ? "bg-emerald-100 text-emerald-700"
                                                                : "bg-red-100 text-red-700"
                                                        }`}
                                                    >
                                                        {agent.isActive !== false ? "Actif" : "Désactivé"}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4 text-sm text-gray-600">
                                                    {new Date(agent.createdAt).toLocaleDateString("fr-FR")}
                                                </td>
                                                <td className="px-6 py-4">
                                                <div className="flex items-center gap-1">
                                                    <button
                                                        onClick={() => toggleStatus(agent._id)}
                                                        className={`rounded-lg p-2 transition ${
                                                            agent.isActive !== false
                                                                ? "text-amber-500 hover:bg-amber-50"
                                                                : "text-emerald-600 hover:bg-emerald-50"
                                                        }`}
                                                        title={agent.isActive !== false ? "Désactiver" : "Activer"}
                                                    >
                                                        {agent.isActive !== false ? <UserX size={18} /> : <UserCheck size={18} />}
                                                    </button>

                                                    <button
                                                        onClick={() => setAgentToDelete(agent)}
                                                        className="rounded-lg p-2 text-red-500 transition hover:bg-red-50"
                                                        title="Supprimer"
                                                    >
                                                        <Trash2 size={18} />
                                                    </button>
                                                </div>
                                            </td>
                                            </tr>
                                        ))
                                    )}
                                </tbody>
                            </table>
                        </div>

                        <div className="flex flex-col items-center justify-between gap-3 border-t border-gray-200 bg-white px-6 py-4 sm:flex-row">
                            <p className="text-sm text-gray-500">
                                Page <span className="font-semibold">{page}</span> sur <span className="font-semibold">{totalPages}</span>
                            </p>

                            <div className="flex items-center gap-1">
                                <button
                                    onClick={() => setPage((p) => p - 1)}
                                    disabled={page === 1}
                                    className="rounded-lg border border-gray-300 px-3 py-1.5 text-sm text-gray-600 hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40"
                                >
                                    Précédent
                                </button>

                                {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
                                    <button
                                        key={n}
                                        onClick={() => setPage(n)}
                                        className={`rounded-lg px-3 py-1.5 text-sm font-medium ${
                                            n === page
                                                ? "bg-emerald-500 text-white"
                                                : "border border-gray-300 text-gray-600 hover:bg-gray-100"
                                        }`}
                                    >
                                        {n}
                                    </button>
                                ))}

                                <button
                                    onClick={() => setPage((p) => p + 1)}
                                    disabled={page === totalPages}
                                    className="rounded-lg border border-gray-300 px-3 py-1.5 text-sm text-gray-600 hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40"
                                >
                                    Suivant
                                </button>
                            </div>
                        </div>
                    </div>
                
                )}
            </div>
            </main>

            {showCreate && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
                    <CreateAgent
                        onClose={() => setShowCreate(false)}
                        onSuccess={(msg) => {
                            setShowCreate(false)
                            getAgent()
                            setSuccess(msg || "Agent créé avec succès")
                        }}
                    />
                </div>
            )}

            {agentToDelete && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
                    <div className="w-full max-w-sm rounded-2xl bg-white p-6 text-center shadow-xl">
                        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-red-100 text-red-600">
                            <AlertTriangle size={24} />
                        </div>
                        <h3 className="text-lg font-bold text-gray-800">Supprimer cet agent ?</h3>
                        <p className="mt-2 text-sm text-gray-500">
                            Voulez-vous vraiment supprimer <span className="font-semibold">{agentToDelete.nom}</span> ?
                            Cette action est irréversible.
                        </p>
                        <div className="mt-6 flex justify-center gap-3">
                            <button
                                onClick={() => setAgentToDelete(null)}
                                className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100"
                            >
                                Non
                            </button>
                            <button
                                onClick={confirmDelete}
                                className="rounded-lg bg-red-500 px-4 py-2 text-sm font-medium text-white hover:bg-red-600"
                            >
                                Oui, supprimer
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}

export default Agents