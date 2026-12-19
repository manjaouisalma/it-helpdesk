import { useState } from "react"
import api from "../../../services/api"
function ModifierTicket({ticket,onClose,onUpdated}){
    const [title,setTitle]=useState(ticket.title)
    const [description,setDescription]=useState(ticket.description)
    const [category,setCategory]=useState(ticket.category)
    const [priority,setPriority]=useState(ticket.priority)
    const [error,setError]=useState("")

    const HandleSubmit=async(e)=>{
        e.preventDefault()
        try{
            await api.put(`tickets/modifier/${ticket._id}`,{
                title,
                description,
                category,
                priority
            })
            onUpdated()
        }catch(error){
            setError(error.message)
        }
    }

    return(
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
            <form
                onSubmit={HandleSubmit}
                className="w-full max-w-lg space-y-4 rounded-xl bg-white p-6"
            >
                <h2 className="text-lg font-semibold text-gray-900">Modifier le ticket</h2>

                {error && (
                    <p className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                        {error}
                    </p>
                )}

                <div>
                    <label className="mb-1 block text-sm font-medium text-gray-700">Titre</label>
                    <input type="text"
                        className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-800 outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100"
                        value={title}
                        onChange={(e)=>setTitle(e.target.value)}
                    />
                </div>

                <div>
                    <label className="mb-1 block text-sm font-medium text-gray-700">Description</label>
                    <textarea
                        className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-800 outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100"
                        value={description}
                        onChange={(e)=>setDescription(e.target.value)}
                    />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                        <label className="mb-1 block text-sm font-medium text-gray-700">Catégorie</label>
                        <select
                            className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-800 outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100"
                            value={category}
                            onChange={(e)=>setCategory(e.target.value)}
                        >
                            <option value="Hardware">Hardware</option>
                            <option value="Software">Software</option>
                            <option value="Network">Network</option>
                            <option value="Access">Access</option>
                            <option value="Other">Other</option>
                        </select>
                    </div>
                    <div>
                        <label className="mb-1 block text-sm font-medium text-gray-700">Priorité</label>
                        <select
                            className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-800 outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100"
                            value={priority}
                            onChange={(e)=>setPriority(e.target.value)}
                        >
                            <option value="Low">Low</option>
                            <option value="Medium">Medium</option>
                            <option value="High">High</option>
                            <option value="Critical">Critical</option>
                        </select>
                    </div>
                </div>

                <div className="flex justify-end gap-3 pt-2">
                    <button
                        type="button"
                        onClick={onClose}
                        className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50">
                        Annuler
                    </button>
                    <button
                        className="rounded-lg bg-green-600 px-4 py-2 text-sm font-medium text-white hover:bg-green-700">
                        Enregistrer
                    </button>
                </div>
            </form>
        </div>
    )
}


export default ModifierTicket