import { useState } from "react";
import Sidebar from "../../../components/sidebar";
import TopNavbar from "../../../components/TopNavbar";
import api from "../../../services/api";

function CreateTicket(){
    const [title,setTitle]=useState("");
    const [description ,setDescription]=useState("");
    const [category,setCategory]=useState("");
    const [priority,setPriority]=useState("");
    const [status,setStatus]=useState("");
    const [error,setError]=useState("")
    const [success,setSuccess]=useState("")
    
    const handleSubmit=async(e)=>{
        e.preventDefault()
        setError("")
        setSuccess("")
        try{
            await api.post("/tickets/createTicket",{
                title,
                description,
                category,
                priority,
                status
            })
            setSuccess("Ticket ajouté avec succès !")
        }catch(error){
            setError(error.message)
        }
    }


    return(
        <div className="flex min-h-screen bg-gray-50">
            <Sidebar/>
            <main className="min-w-0 flex-1">
                <TopNavbar/>
            <div className="p-6 md:p-8">
                <form
                    onSubmit={handleSubmit}
                    className="mx-auto grid max-w-5xl grid-cols-1 gap-5 rounded-xl border border-gray-200 bg-white p-6 md:grid-cols-3"
                >
                    <h1 className="text-xl font-semibold text-gray-900 md:col-span-3">
                        Nouveau ticket
                    </h1>

                    {success && (
                        <p className="rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700 md:col-span-3">
                            {success}
                        </p>
                    )}
                    {error && (
                        <p className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 md:col-span-3">
                            {error}
                        </p>
                    )}

                    <div className="md:col-span-3">
                        <label className="mb-1 block text-sm font-medium text-gray-700">Titre</label>
                        <input type="text"
                            className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-800 outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100"
                            value={title}
                            onChange={(e)=>setTitle(e.target.value)}
                        />
                    </div>

                    <div className="md:col-span-3">
                        <label className="mb-1 block text-sm font-medium text-gray-700">Description</label>
                        <textarea type="text"
                            rows="4"
                            className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-800 outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100"
                            value={description}
                            onChange={(e)=>{setDescription(e.target.value)}}
                        />
                    </div>

                    <div>
                        <select
                            className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-800 outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100"
                            value={category}
                            onChange={(e)=>setCategory(e.target.value)}
                        >
                            <option value="">Choisir une catégorie</option>
                            <option value="Hardware">Hardware</option>
                            <option value="Software">Software</option>
                            <option value="Network">Network</option>
                            <option value="Access">Access</option>
                            <option value="Other">Other</option>
                        </select>
                    </div>
                    <div>
                        <select
                            className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-800 outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100"
                            value={priority}
                            onChange={(e)=>setPriority(e.target.value)}
                        >
                            <option value="">Choisir une priorité</option>
                            <option value="Low">Low</option>
                            <option value="Medium">Medium</option>
                            <option value="High">High</option>
                            <option value="Critical">Critical</option>
                        </select>
                    </div>
                    <div>
                        <select
                            className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-800 outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100"
                            value={status}
                            onChange={(e)=>setStatus(e.target.value)}
                        >
                            <option value="">Choisir un status</option>
                            <option value="Open">Open</option>
                            <option value="In Progress">In Progress</option>
                            <option value="Pending">Pending</option>
                            <option value="Resolved">Resolved</option>
                            <option value="Closed">Closed</option>
                        </select>
                    </div>

                    <div className="flex justify-end md:col-span-3">
                        <button className="rounded-lg bg-green-600 px-5 py-2 text-sm font-medium text-white hover:bg-green-700">
                            Ajouter ticket
                        </button>
                    </div>
                </form>
            </div>
            </main>
            
        </div>
    )
}

export default CreateTicket;