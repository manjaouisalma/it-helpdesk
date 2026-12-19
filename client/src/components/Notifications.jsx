
import { useState, useEffect } from "react";
import api from "../services/api";
import { Bell, Check, CheckCheck } from "lucide-react";

export default function Notifications() {

    const [notifications, setNotifications] = useState([]);
    const [unreadCount, setUnreadCount] = useState(0);
    const [open, setOpen] = useState(false);
    const [error, setError] = useState("");

    const getNotifications = async () => {
        try {
            const response = await api.get("/notifications");

            setNotifications(response.data.notifications);
            setUnreadCount(response.data.unreadCount);

        } catch (error) {
            setError(error.message);
        }
    };

    const markAsRead = async (id) => {
        try {
            await api.patch(`/notifications/${id}/read`);

            getNotifications();

        } catch (error) {
            setError(error.message);
        }
    };

    const markAllAsRead = async () => {
        try {
            await api.patch("/notifications/read-all");

            getNotifications();

        } catch (error) {
            setError(error.message);
        }
    };

    useEffect(() => {
        getNotifications();

        const interval = setInterval(() => {
            getNotifications();
        }, 10000);

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="relative">
            <button
                onClick={() => setOpen(!open)}
                className="relative p-2 rounded-lg hover:bg-gray-100 transition"
            >
                <Bell size={22} className="text-gray-600" />

                {unreadCount > 0 && (
                    <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full min-w-5 h-5 flex items-center justify-center px-1">
                        {unreadCount}
                    </span>
                )}
            </button>
            {open && (
                <div className="absolute right-0 top-12 w-80 sm:w-96 bg-white rounded-xl shadow-xl border border-gray-100 z-50">
                    <div className="flex justify-between items-center p-4 border-b">
                        <div>
                            <h2 className="font-bold text-gray-800">
                                Notifications
                            </h2>

                            <p className="text-xs text-gray-500 mt-1">
                                {unreadCount} unread notifications
                            </p>
                        </div>

                        <button
                            onClick={markAllAsRead}
                            disabled={unreadCount === 0}
                            className="text-blue-600 hover:text-blue-800 disabled:text-gray-300 text-sm flex items-center gap-1"
                        >
                            <CheckCheck size={17} />
                            Read all
                        </button>

                    </div>

                    {error && (
                        <p className="text-red-500 text-sm p-3">
                            {error}
                        </p>
                    )}

                    <div className="max-h-96 overflow-y-auto">

                        {notifications?.length === 0 ? (
                            <div className="p-8 text-center">

                                <Bell
                                    size={30}
                                    className="mx-auto text-gray-300 mb-2"
                                />

                                <p className="text-gray-500 text-sm">
                                    No notifications yet
                                </p>

                            </div>
                        ) : (

                            notifications?.map((notification) => (

                                <div
                                    key={notification._id}
                                    className={`p-4 border-b border-gray-100 flex gap-3 hover:bg-gray-50 ${
                                        !notification.isRead
                                        ? "bg-blue-50"
                                        : "bg-white"
                                    }`}
                                >

                                    <div className="mt-1">
                                        <div className="w-9 h-9 rounded-full bg-blue-100 flex items-center justify-center">
                                            <Bell
                                                size={17}
                                                className="text-blue-600"
                                            />
                                        </div>
                                    </div>

                                    <div className="flex-1 min-w-0">

                                        <p className="text-sm text-gray-700">
                                            {notification.message}
                                        </p>

                                        <p className="text-xs text-gray-400 mt-2">
                                            {new Date(
                                                notification.createdAt
                                            ).toLocaleString()}
                                        </p>

                                        {!notification.isRead && (
                                            <button
                                                onClick={() => markAsRead(notification._id)}
                                                className="text-xs text-blue-600 hover:underline mt-2 flex items-center gap-1"
                                            >
                                                <Check size={14} />
                                                Mark as read
                                            </button>
                                        )}

                                    </div>

                                    {!notification.isRead && (
                                        <div className="w-2 h-2 rounded-full bg-blue-600 mt-2"></div>
                                    )}

                                </div>

                            ))

                        )}

                    </div>

                </div>
            )}

        </div>
    );
}
