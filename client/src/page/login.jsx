import { useState } from 'react'
import {Link,useNavigate} from 'react-router-dom'
import { loginUser } from '../services/authservice'

function Login(){
    const [email,setEmail]=useState("")
    const [password,setPassword]=useState("")
    const [message,setMessage]=useState("")
    const [isError, setIsError] = useState(false);
    const navigate=useNavigate()
    const HandelSubmit=async(e)=>{
        e.preventDefault()
        setMessage("")
        setIsError(false)
        const userData={email,password}
        try{
            const response = await loginUser(userData)
            console.log("Response",response)
            //recupere les informations
            const user=response.user
            // Sauvegarder le token
            localStorage.setItem("token", response.token);
            localStorage.setItem("user",JSON.stringify({
                id:user.id,
                email:user.email,
                role:user.role
            })) 
            //console.log(localStorage.getItem("token"))
            setMessage("Vous êtes connecté(e) avec succès")
            setIsError(false)
            setEmail("")
            setPassword("")
            if(user.role === "admin"){
                navigate('/admin/dashboard')
            }else if(user.role === "agent"){
                navigate('/agent/dashboard')
            }else if(user.role === "user"){
                navigate('/user/dashboard')
            }
        }catch(error){
            console.log(error.response?.data)
            setMessage(
                error.response?.data.message ||
                "Une erreur est survenue."
            )
            setIsError(true)
        }
    }
    return(
        <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4 py-6">
            <div className="w-full max-w-sm bg-white rounded-2xl shadow-xl shadow-slate-200/70 border border-slate-100 p-6 sm:p-7">
                <div className="flex flex-col items-center mb-5">
                    <div className="w-12 h-12 bg-emerald-50 rounded-xl flex items-center justify-center mb-3">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            strokeWidth="1.7"
                            stroke="currentColor"
                            className="w-7 h-7 text-emerald-600"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M12 18.5a3.5 3.5 0 0 0 3.5-3.5v-1a3.5 3.5 0 1 0-7 0v1a3.5 3.5 0 0 0 3.5 3.5Z"
                            />
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M5 13v-2a7 7 0 0 1 14 0v2M5 13H4a2 2 0 0 0-2 2v1a2 2 0 0 0 2 2h1v-5Zm14 0h1a2 2 0 0 1 2 2v1a2 2 0 0 1-2 2h-1v-5Z"
                            />
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M15.5 18.5c-.8 1.2-2 1.5-3.5 1.5"
                            />
                        </svg>

                    </div>

                    <h1 className="text-xl font-bold text-slate-800">
                        IT-<span className="text-emerald-600">Helpdesk</span>
                    </h1>

                    <p className="text-xs text-slate-400 mt-0.5">
                        Support technique & assistance
                    </p>

                </div>

                <form onSubmit={HandelSubmit} className="space-y-4">
                    <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                            Adresse email
                        </label>

                        <input
                            type="email"
                            placeholder="exemple@email.com"
                            required
                            value={email}
                            onChange={(e)=>setEmail(e.target.value)}
                            className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-200 bg-slate-50 text-slate-700 outline-none focus:bg-white focus:border-emerald-500 focus:ring-4 focus:ring-emerald-50 transition"
                        />
                    </div>

                    <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                            Mot de passe
                        </label>

                        <input
                            type="password"
                            placeholder="Entrez votre mot de passe"
                            required
                            value={password}
                            onChange={(e)=>setPassword(e.target.value)}
                            className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-200 bg-slate-50 text-slate-700 outline-none focus:bg-white focus:border-emerald-500 focus:ring-4 focus:ring-emerald-50 transition"
                        />
                    </div>

                    {message && (
                            <p
                                className={`text-xs text-center rounded-lg p-2.5 ${
                                    isError
                                        ? "text-red-700 bg-red-50 border border-red-200"
                                        : "text-emerald-700 bg-emerald-50 border border-emerald-200"
                                }`}
                            >
                                {message}
                            </p>
                        )}

                    <button
                        type="submit"
                        className="w-full bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white text-sm font-semibold py-2.5 rounded-lg shadow-lg shadow-emerald-100 transition duration-300"
                    >
                        Se connecter
                    </button>

                </form>
                <div className="mt-5 text-center">
                    <p className="text-xs text-slate-500">
                        Vous n'avez pas encore de compte ?
                        <Link
                            to="/register"
                            className="text-emerald-600 font-semibold ml-1 hover:text-emerald-700"
                        >
                            S'inscrire
                        </Link>
                    </p>
                </div>

                <p className="text-center text-[11px] text-slate-400 mt-5">
                    © 2026 IT-Helpdesk. Tous droits réservés.
                </p>

            </div>
        </div>
    )
}

export default Login