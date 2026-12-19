
import {
    LayoutDashboard, Users, Ticket, ClipboardList,
    LogOut, Headset,UserRound
} from "lucide-react";
import { NavLink, useNavigate } from "react-router-dom";
function Sidebar() {

    const navigate = useNavigate();
    const user = JSON.parse(localStorage.getItem("user")) || {};

    const menus = {
        admin: [
            { name: "Dashboard", path: "/admin/dashboard", icon: LayoutDashboard },
            { name: "Tickets", path: "/admin/tickets", icon: Ticket },
            { name: "Agents", path: "/admin/agents", icon: Headset },
            { name: "Utilisateurs", path: "/admin/users", icon: Users },
            { name: "Profile", path: "/admin/profile", icon: UserRound },
        ],

        agent: [
            { name: "Dashboard", path: "/agent/dashboard", icon: LayoutDashboard },
            { name: "Tickets", path: "/agent/tickets", icon: Ticket },
            { name: "Mes interventions", path: "/agent/interventions", icon: ClipboardList },
            { name: "Profile", path: "/agent/profile", icon: UserRound },
        ],

        user: [
            { name: "Dashboard", path: "/user/dashboard", icon: LayoutDashboard },
            { name: "Mes tickets", path: "/user/MesTickets", icon: Ticket },
            { name: "Créer un ticket", path: "/user/create-ticket", icon: ClipboardList },
            { name: "Profile", path: "/user/profile", icon: UserRound },
        ]
    };

    const menuItems = menus[user.role];

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/login");
    };

    return (
        <aside className="h-screen w-64 bg-[#142D26] text-white flex flex-col">
            <div className="h-20 flex items-center px-5 border-b border-white/10">
                <div className="flex items-center gap-3">
                    <div className="bg-emerald-500 p-2 rounded-xl">
                        <Headset size={25} />
                    </div>
                    <div>
                        <h1 className="font-bold text-lg">IT Helpdesk</h1>
                        <p className="text-xs text-gray-400">Support Platform</p>
                    </div>
                </div>
            </div>

            <nav className="flex-1 px-3 py-6 space-y-2">
                <p className="text-xs text-gray-500 px-3 mb-4">
                    MENU PRINCIPAL
                </p>
                {menuItems.map((item) => {
                    const Icon = item.icon;
                    return (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            className={({ isActive }) =>
                                `flex items-center gap-3 px-3 py-3 rounded-xl transition-all ${
                                    isActive
                                    ? "bg-emerald-500 text-white shadow-lg shadow-emerald-900/30"
                                    : "text-gray-300 hover:bg-white/10 hover:text-white"
                                }`
                            }
                        >
                            <Icon size={21} />

                            <span className="text-sm font-medium">
                                {item.name}
                            </span>

                        </NavLink>
                    );
                })}
            </nav>

            <div className="p-3 border-t border-white/10">
                <button
                    onClick={handleLogout}
                    className="flex items-center gap-3 w-full px-3 py-3 rounded-xl text-red-300 hover:bg-red-500/10 transition-all"
                >
                    <LogOut size={21} />
                    <span className="text-sm font-medium">
                        Déconnexion
                    </span>
                </button>
            </div>
        </aside>
    );
}

export default Sidebar;
