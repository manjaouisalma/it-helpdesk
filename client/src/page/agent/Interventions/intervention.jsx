import { useState, useEffect } from "react";
import { Plus } from "lucide-react";
import Sidebar from "../../../components/sidebar";
import TopNavbar from "../../../components/TopNavbar";
import api from "../../../services/api";
import AjouterIntervention from './ajouterIntervention'

function Intervention(){
    const [intervention,setIntervention]=useState([])
    const [error,setError]=useState("")
    const [loading,setLoading]=useState(true)
    const [showCreate, setShowCreate] = useState(false)

    const getIntervention=async()=>{
            try{
                const response=await api.get('/interventions/my-interventions')
                setIntervention(response.data.intervention)
            }catch(error){
                setError(error.message)
            }finally{
                setLoading(false)
            }
        }
    useEffect(()=>{
        getIntervention()
    },[])

    return (
        <div className="flex min-h-screen bg-gray-50">
            <Sidebar/>
            <main className="min-w-0 flex-1">
                <TopNavbar/>
                <div className="p-6 md:p-8">

                    <div className="mb-6 flex items-center justify-between">
                        <button
                            onClick={(e)=>setShowCreate(true)}
                            className="flex items-center gap-2 rounded-xl bg-green-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-green-700"
                        >
                            <Plus size={16}/>
                            Ajouter une intervention
                        </button>
                    </div>
                    {error && <p className="mb-4 rounded-lg bg-red-50 p-4 text-sm text-red-600">{error}</p>}
                    {loading ? (
                        <p className="p-10 text-center text-gray-500">Chargement...</p>
                    ) : intervention?.length===0 ? (
                        <div className="rounded-2xl border border-gray-200 bg-white p-12 text-center shadow-sm">
                            <p className="font-medium text-gray-700">Aucune intervention</p>
                            <p className="mt-1 text-sm text-gray-500">Vos interventions apparaîtront ici.</p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
                            {intervention?.map((intrv)=>(
                                <div key={intrv._id} className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition hover:shadow-md">
                                    <div className="mb-3 flex items-start justify-between gap-3">
                                        <h3 className="truncate font-semibold text-gray-800">
                                            {intrv.ticket?.title }
                                        </h3>
                                        <span className="shrink-0 rounded-full bg-blue-100 px-3 py-1 text-xs font-medium text-blue-700">
                                            {intrv.duree} min
                                        </span>
                                    </div>
                                    <p className="text-sm leading-6 text-gray-600">
                                        {intrv.description}
                                    </p>
                                    <p className="mt-4 text-xs text-gray-400">
                                        {new Date(intrv.createdAt).toLocaleDateString("fr-FR")}
                                    </p>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </main>
            {showCreate && (
                            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
                                <AjouterIntervention
                                    onClose={() => setShowCreate(false)}
                                    onSuccess={(msg) => {
                                        setShowCreate(false)
                                        getIntervention()
                                        //setSuccess(msg || "Intervention créé avec succès")
                                    }}
                                />
                            </div>
                        )}
        </div>
    )
}

export default Intervention