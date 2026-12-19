import Notification from "../models/notification.js";

export const getMyNotifications = async (req, res) => {
    try {
        const notifications = await Notification.find({
            user: req.user.id
        })
        .populate("ticket", "title")
        .sort({ createdAt: -1 });

        const unreadCount = await Notification.countDocuments({
            user: req.user.id,
            isRead: false
        });

        res.status(200).json({
            notifications,
            unreadCount
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

export const markAsRead = async (req, res) => {
    try {
        const notification = await Notification.findOneAndUpdate(
            {
                _id: req.params.id,
                user: req.user.id
            },
            { isRead: true },
            { new: true }
        );

        res.status(200).json(notification);

    } catch (error) {
        res.status(500).json({ 
            message: error.message 
        });
    }
};

export const markAllAsRead = async (req, res) => {
    try {
        await Notification.updateMany(
            {
                user: req.user.id,
                isRead: false
            },
            { isRead: true }
        );

        res.status(200).json({
            message: "All notifications marked as read"
        });

    } catch (error) {
        res.status(500).json({ 
            message: error.message 
        });
    }
};
