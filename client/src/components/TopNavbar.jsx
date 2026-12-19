
import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import Notifications from "./Notifications";

function TopNavbar() {
    const location = useLocation();

    const [showProfile, setShowProfile] = useState(false);
    const profileRef = useRef(null);

    let user = {};

    try {
        user = JSON.parse(localStorage.getItem("user") || "{}");
    } catch {
        user = {};
    }

    const fullName = user.nom || user.name || "Utilisateur";
    const role = user.role || "user";

    const roleName = {
        admin: "Admin",
        agent: "Agent",
        user: "User"
    };

    const initial = fullName.charAt(0).toUpperCase();

    useEffect(() => {
        const onClick = (e) => {
            if (profileRef.current && !profileRef.current.contains(e.target)) {
                setShowProfile(false);
            }
        };

        const onKey = (e) => {
            if (e.key === "Escape") {
                setShowProfile(false);
            }
        };

        document.addEventListener("mousedown", onClick);
        document.addEventListener("keydown", onKey);

        return () => {
            document.removeEventListener("mousedown", onClick);
            document.removeEventListener("keydown", onKey);
        };
    }, []);

    const getPageTitle = () => {
        const path = location.pathname.toLowerCase();

        if (path.includes("dashboard")) return "Dashboard";

        if (path.includes("intervention")) return "Mes interventions";

        if (path.includes("profile")) return "Mon profil";

        if (path.includes("ticket")) {
            if (path.includes("create") || path.includes("add") || path.includes("new")) {
                return "Ajouter un ticket";
            }

            return role === "admin"
                ? "Gestion des tickets"
                : "Mes tickets";
        }

        if (path.includes("agent")) return "Gestion des agents";

        if (path.includes("user")) return "Gestion des utilisateurs";

        return "Dashboard";
    };

    return (
        <header className="sticky top-0 z-40 flex h-[72px] items-center justify-between border-b border-slate-200/80 bg-white/90 px-6 backdrop-blur md:px-8">

            <div className="min-w-0">
                <h1 className="truncate text-xl font-semibold tracking-tight text-slate-900 md:text-[22px]">
                    {getPageTitle()}
                </h1>

                <p className="mt-0.5 hidden text-xs text-slate-500 sm:block">
                    Bienvenue dans votre espace de gestion
                </p>
            </div>

            <div className="flex items-center gap-2">

                {/* Notifications */}
                <Notifications />

                <div className="mx-1 h-7 w-px bg-slate-200" />

                {/* Profile */}
                <div className="relative" ref={profileRef}>

                    <button
                        type="button"
                        onClick={() => setShowProfile((v) => !v)}
                        aria-expanded={showProfile}
                        aria-haspopup="menu"
                        className="flex items-center gap-3 rounded-full py-1 pl-1 pr-2 transition hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 sm:pr-3"
                    >
                        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-600 text-sm font-semibold text-white">
                            {initial}
                        </span>

                        <span className="hidden text-left leading-tight sm:block">
                            <span className="block text-sm font-medium text-slate-900">
                                {fullName}
                            </span>

                            <span className="block text-xs capitalize text-slate-500">
                                {roleName[role] || "User"}
                            </span>
                        </span>
                    </button>

                    {showProfile && (
                        <div
                            role="menu"
                            className="absolute right-0 mt-3 w-52 rounded-xl border border-slate-100 bg-white p-3 shadow-lg"
                        >
                            <p className="text-sm font-semibold text-slate-800">
                                {fullName}
                            </p>

                            <p className="mt-1 text-xs text-slate-500">
                                {roleName[role] || "User"}
                            </p>
                        </div>
                    )}

                </div>

            </div>

        </header>
    );
}

export default TopNavbar;
