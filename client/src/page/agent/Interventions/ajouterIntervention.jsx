import { useState, useEffect } from "react";
import api from "../../../services/api";
import { X } from "lucide-react";

function AjouterIntervention({onClose,onSuccess}){
    const [tickets,setTickets]=useState([])
    const [ticket,setTicket]=useState("")
    const [description,setDescription]=useState("")
    const [duree,setDuree]=useState("")
    const [message,setMessage]=useState("")

    useEffect(()=>{
        const getTickets=async()=>{
            try{
                const response=await api.get('/tickets/my-tickets?status=all')
                setTickets(response.data)
            }catch(error){
                setMessage(error.message)
            }
        }
        getTickets()
    },[])

    const HandleSubmit=async(e)=>{
        e.preventDefault()
        try{
            const response=await api.post('/interventions',{
                ticket:ticket,
                description:description,
                duree:duree
            })
            onSuccess(response.data.message)
        }catch(error){
            setMessage(error.response?.data?.message || error.message)
        }
    }

    return (
        <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
            <div className="mb-5 flex items-center justify-between">
                <div>
                    <h2 className="text-xl font-bold text-gray-800">Ajouter une intervention</h2>
                    <p className="text-sm text-gray-500">Décrivez ce que vous avez fait</p>
                </div>
                <button onClick={onClose} className="rounded-lg p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-600">
                    <X size={20} />
                </button>
            </div>

            {message && (
                <div className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                    {message}
                </div>
            )}

            <form onSubmit={HandleSubmit} className="space-y-4">
                <div>
                    <label className="mb-1 block text-sm font-medium text-gray-700">Ticket</label>
                    <select
                        value={ticket}
                        onChange={(e)=>setTicket(e.target.value)}
                        required
                        className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                    >
                        <option value="">Choisir un ticket</option>
                        {
                            tickets.map((t)=>(
                                <option key={t._id} value={t._id}>{t.title}</option>
                            ))
                        }
                    </select>
                </div>

                <div>
                    <label className="mb-1 block text-sm font-medium text-gray-700">Description</label>
                    <textarea
                        placeholder="Qu'avez-vous fait ?"
                        value={description}
                        onChange={(e)=>setDescription(e.target.value)}
                        required
                        rows={4}
                        className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                    />
                </div>

                <div>
                    <label className="mb-1 block text-sm font-medium text-gray-700">Durée (minutes)</label>
                    <input
                        type="number"
                        min="0"
                        placeholder="15"
                        value={duree}
                        onChange={(e)=>setDuree(e.target.value)}
                        required
                        className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                    />
                </div>

                <div className="flex justify-end gap-3 pt-2">
                    <button
                        type="button"
                        onClick={onClose}
                        className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100"
                    >
                        Annuler
                    </button>
                    <button
                        type="submit"
                        className="rounded-lg bg-emerald-500 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-600"
                    >
                        Ajouter
                    </button>
                </div>
            </form>
        </div>
    )
}

export default AjouterIntervention