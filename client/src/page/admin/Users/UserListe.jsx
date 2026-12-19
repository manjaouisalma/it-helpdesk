import { useEffect, useState } from "react"
import Sidebar from "../../../components/sidebar"
import api from "../../../services/api"
import TopNavbar from "../../../components/TopNavbar"

const ITEMS_PER_PAGE = 5

function Users() {
    const [users, setUsers] = useState([])
    const [message, setMessage] = useState("")
    const [loading, setLoading] = useState(true)
    const [page, setPage] = useState(1)

    useEffect(() => {
        const getUsers = async () => {
            try {
                const response = await api.get('/users')
                setUsers(response.data.users)
            } catch (error) {
                setMessage(error.response?.data?.message || "Erreur lors du chargement des utilisateurs")
            } finally {
                setLoading(false)
            }
        }
        getUsers()
    }, [])

    const totalPages = Math.max(1, Math.ceil(users.length / ITEMS_PER_PAGE))
    const start = (page - 1) * ITEMS_PER_PAGE
    const currentUsers = users.slice(start, start + ITEMS_PER_PAGE)

    return (
        <div className="flex min-h-screen bg-gray-50">
            <Sidebar />

            <main className="min-w-0 flex-1">
                <TopNavbar/>
            <div className="p-6 md:p-8">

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
                                        <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">Utilisateur</th>
                                        <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">Email</th>
                                        <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">Créé le</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100">
                                    {currentUsers.length === 0 ? (
                                        <tr>
                                            <td colSpan="3" className="px-6 py-10 text-center text-gray-500">
                                                Aucun utilisateur trouvé
                                            </td>
                                        </tr>
                                    ) : (
                                        currentUsers.map((user) => (
                                            <tr key={user._id} className="transition hover:bg-gray-50">
                                                <td className="px-6 py-4">
                                                    <div className="flex items-center gap-3">
                                                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-100 text-sm font-bold uppercase text-green-700">
                                                            {user.nom?.charAt(0) || "?"}
                                                        </div>
                                                        <span className="font-medium text-gray-800">{user.nom}</span>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 text-sm text-gray-600">{user.email}</td>
                                                <td className="px-6 py-4 text-sm text-gray-600">
                                                    {new Date(user.createdAt).toLocaleDateString("fr-FR")}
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
                                                ? "bg-green-600 text-white"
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
        </div>
    )
}

export default Users