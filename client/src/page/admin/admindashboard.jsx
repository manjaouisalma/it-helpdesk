import { useEffect, useState } from "react";
import { Doughnut, Bar, Line } from "react-chartjs-2";
import {
    Chart as ChartJS,
    ArcElement,
    CategoryScale,
    LinearScale,
    BarElement,
    PointElement,
    LineElement,
    Tooltip,
    Legend,
    Filler,
} from "chart.js";
import { Ticket, Clock, CheckCircle2, UserX, Users } from "lucide-react";
import Sidebar from "../../components/sidebar";
import TopNavbar from "../../components/TopNavbar";
import api from "../../services/api";

ChartJS.register(
    ArcElement, CategoryScale, LinearScale, BarElement,
    PointElement, LineElement, Tooltip, Legend, Filler
);

const STATUS_COLORS = {
    Open: "#3b82f6",
    "In Progress": "#eab308",
    Pending: "#f97316",
    Resolved: "#22c55e",
    Closed: "#6b7280",
};

const PRIORITY_COLORS = {
    High: "#ef4444",
    Medium: "#f97316",
    Low: "#22c55e",
};

function StatCard({ title, value, icon: Icon, color }) {
    return (
        <div className="flex items-center gap-4 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
            <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${color}`}>
                <Icon size={22} />
            </div>
            <div>
                <p className="text-sm text-gray-500">{title}</p>
                <p className="text-2xl font-bold text-gray-800">{value}</p>
            </div>
        </div>
    );
}

function ChartCard({ title, children }) {
    return (
        <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
            <h3 className="mb-4 text-sm font-semibold text-gray-800">{title}</h3>
            <div className="h-64">{children}</div>
        </div>
    );
}

function AdminDashboard() {
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const getStats = async () => {
            try {
                const response = await api.get("/tickets/stats");
                console.log("STATS:", response.data); // validation
                setStats(response.data);
            } catch (err) {
                setError(err.response?.data?.message || err.message);
            } finally {
                setLoading(false);
            }
        };
        getStats();
    }, []);

    const countOf = (list, key) => list.find((i) => i._id === key)?.count || 0;

    // ----- Doughnut: status -----
    const statusLabels = Object.keys(STATUS_COLORS);
    const statusData = {
        labels: statusLabels,
        datasets: [
            {
                data: statusLabels.map((s) => countOf(stats?.byStatus || [], s)),
                backgroundColor: statusLabels.map((s) => STATUS_COLORS[s]),
                borderWidth: 0,
            },
        ],
    };

    // ----- Line: 7 derniers jours -----
    const days = Array.from({ length: 7 }, (_, i) => {
        const d = new Date();
        d.setDate(d.getDate() - (6 - i));
        return d;
    });
    const toKey = (d) =>
        `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    const lineData = {
        labels: days.map((d) => d.toLocaleDateString("fr-FR", { day: "2-digit", month: "short" })),
        datasets: [
            {
                label: "Tickets créés",
                data: days.map((d) => countOf(stats?.last7days || [], toKey(d))),
                borderColor: "#16a34a",
                backgroundColor: "rgba(22,163,74,0.15)",
                fill: true,
                tension: 0.4,
                pointRadius: 4,
            },
        ],
    };

    const barOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: { y: { beginAtZero: true, ticks: { precision: 0 } } },
    };



    const doughnutOptions = {
        responsive: true,
        maintainAspectRatio: false,
        cutout: "65%",
        plugins: { legend: { position: "bottom" } },
    };

    return (
        <div className="flex min-h-screen bg-gray-50">
            <Sidebar />
            <main className="min-w-0 flex-1">
                <TopNavbar />
                <div className="space-y-6 p-6 md:p-8">
                    {loading && (
                        <div className="p-10 text-center text-gray-500">Loading dashboard...</div>
                    )}

                    {error && (
                        <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-600">
                            {error}
                        </div>
                    )}

                    {stats && (
                        <>
                            {/* KPI */}
                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
                                <StatCard title="Total tickets" value={stats.total} icon={Ticket} color="bg-indigo-100 text-indigo-600" />
                                <StatCard title="Open" value={countOf(stats.byStatus, "Open")} icon={Clock} color="bg-blue-100 text-blue-600" />
                                <StatCard title="Resolved" value={countOf(stats.byStatus, "Resolved")} icon={CheckCircle2} color="bg-green-100 text-green-600" />
                                <StatCard title="Non assignés" value={stats.unassigned} icon={UserX} color="bg-orange-100 text-orange-600" />
                                <StatCard title="Agents actifs" value={stats.activeAgents} icon={Users} color="bg-purple-100 text-purple-600" />
                            </div>

                            {/* Charts */}
                            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                                <div className="lg:col-span-2">
                                    <ChartCard title="Tickets créés (7 derniers jours)">
                                        <Line data={lineData} options={barOptions} />
                                    </ChartCard>
                                </div>
                                <ChartCard title="Tickets par status">
                                    <Doughnut data={statusData} options={doughnutOptions} />
                                </ChartCard>
                            </div>
                        </>
                    )}
                </div>
            </main>
        </div>
    );
}

export default AdminDashboard;