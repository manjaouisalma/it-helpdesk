
import { useState, useEffect } from "react";
import Sidebar from "../../components/sidebar";
import TopNavbar from "../../components/TopNavbar";
import api from "../../services/api";
import {
    User,
    Mail,
    ShieldCheck,
    CalendarDays
} from "lucide-react";

function MyProfile() {
    const [profile, setProfile] = useState(null);
    const [error, setError] = useState("");

    const getMyProfile = async () => {
        try {
            const res = await api.get("/Profile/MyProfile");
            setProfile(res.data);
        } catch (error) {
            setError(error.response?.data?.message || error.message);
        }
    };

    useEffect(() => {
        getMyProfile();
    }, []);

    return (
        <div className="flex min-h-screen bg-gray-50">
            <Sidebar />

            <main className="min-w-0 flex-1">
                <TopNavbar />

                <div className="p-5 md:p-6 max-w-5xl mx-auto">

                    {error && (
                        <div className="rounded-lg bg-red-100 p-3 text-sm text-red-600">
                            {error}
                        </div>
                    )}

                    {!profile && !error && (
                        <p className="text-sm text-slate-500">Loading profile...</p>
                    )}

                    {profile && (
                        <>
                            <div className="mb-6 overflow-hidden rounded-xl bg-white shadow-sm border border-slate-100">
                                <div className="h-24 bg-gradient-to-r from-green-900 via-green-700 to-green-500"></div>
                                <div className="flex items-center gap-4 px-6 pb-5">
                                    <div className="-mt-9 flex h-16 w-16 shrink-0 items-center justify-center rounded-full border-4 border-white bg-violet-100 text-2xl font-bold text-violet-700 shadow-sm">
                                        {profile.nom?.charAt(0).toUpperCase()}
                                    </div>

                                    <div className="pt-3">
                                        <h2 className="text-base font-bold text-slate-800">
                                            {profile.nom}
                                        </h2>

                                        <p className="text-xs text-slate-500">
                                            {profile.email}
                                        </p>

                                        <span className="mt-2 inline-block rounded-full bg-violet-100 px-3 py-1 text-[11px] font-semibold capitalize text-violet-700">
                                            {profile.role}
                                        </span>
                                    </div>

                                </div>
                            </div>
                            <div>
                                <h3 className="mb-4 text-base font-bold text-slate-800">
                                    Personal Information
                                </h3>

                                <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                                    <div className="flex items-center gap-3 rounded-xl border border-slate-100 bg-white p-4 shadow-sm">
                                        <div className="rounded-lg bg-violet-100 p-2.5 text-violet-700">
                                            <User size={19} />
                                        </div>

                                        <div className="min-w-0">
                                            <p className="text-xs text-slate-400">Full Name</p>
                                            <h4 className="mt-1 truncate text-sm font-semibold text-slate-800">
                                                {profile.nom}
                                            </h4>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3 rounded-xl border border-slate-100 bg-white p-4 shadow-sm">
                                        <div className="rounded-lg bg-blue-100 p-2.5 text-blue-600">
                                            <Mail size={19} />
                                        </div>

                                        <div className="min-w-0">
                                            <p className="text-xs text-slate-400">Email Address</p>
                                            <h4 className="mt-1 break-all text-sm font-semibold text-slate-800">
                                                {profile.email}
                                            </h4>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3 rounded-xl border border-slate-100 bg-white p-4 shadow-sm">
                                        <div className="rounded-lg bg-emerald-100 p-2.5 text-emerald-600">
                                            <ShieldCheck size={19} />
                                        </div>

                                        <div>
                                            <p className="text-xs text-slate-400">Account Role</p>
                                            <h4 className="mt-1 text-sm font-semibold capitalize text-slate-800">
                                                {profile.role}
                                            </h4>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3 rounded-xl border border-slate-100 bg-white p-4 shadow-sm">
                                        <div className="rounded-lg bg-orange-100 p-2.5 text-orange-600">
                                            <CalendarDays size={19} />
                                        </div>

                                        <div>
                                            <p className="text-xs text-slate-400">Member Since</p>
                                            <h4 className="mt-1 text-sm font-semibold text-slate-800">
                                                {profile.createdAt
                                                    ? new Date(profile.createdAt).toLocaleDateString("en-GB")
                                                    : "Not available"}
                                            </h4>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </>
                    )}
                </div>
            </main>
        </div>
    );
}

export default MyProfile;
