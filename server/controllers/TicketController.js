import Ticket from "../models/Ticket.js";
import User from "../models/User.js";
import Notification from "../models/notification.js";

export const AjouterTicket = async (req, res) => {
    try {
        const { title, description, category, priority, status, assignedTo } = req.body;

        const ticket = await Ticket.create({
            title,
            description,
            category,
            priority,
            status,
            assignedTo,
            createdBy: req.user.id
        });

        const admins = await User.find({ role: "admin" });
        await Notification.insertMany(
            admins.map(admin => ({
                user: admin._id,
                ticket: ticket._id,
                message: `New ticket created: ${ticket.title}`,
                type: "new_ticket"
            }))
        );

        return res.status(201).json({
            message: "Ticket Ajouter avec succes"
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


export const getTicket = async (req, res) => {
    try {
        const status = req.query.status;
        let tickets;

        if (status == "all") {
            tickets = await Ticket.find()
                .populate("assignedTo", "nom")
                .populate("createdBy", "nom email")
                .sort({ createdAt: -1 });
        } else {
            tickets = await Ticket.find({ status: status })
                .populate("assignedTo", "nom")
                .sort({ createdAt: -1 });
        }

        res.status(200).json({
            message: "La liste des Tickets",
            Tickets: tickets
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};



export const assignTicket = async (req, res) => {
    try {
        const { agentId } = req.body;

        const agent = await User.findById(agentId);

        if (!agent) {
            return res.status(404).json({
                message: "Agent not found"
            });
        }

        if (agent.role !== "agent") {
            return res.status(403).json({
                message: "Cet utilisateur n'est pas un agent"
            });
        }

        const updateticket = await Ticket.findByIdAndUpdate(
            req.params.id,
            { assignedTo: agentId },
            { new: true }
        );

        if (!updateticket) {
            return res.status(404).json({
                message: "Ticket not found"
            });
        }

        await Notification.create({
            user: agentId,
            ticket: updateticket._id,
            message: `You have been assigned a new ticket: ${updateticket.title}`,
            type: "assigned"
        });

        res.status(200).json({
            message: "Ticket modifier avec succes"
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

export const DeleteTicket = async (req, res) => {
    try {
        const deleteTicket = await Ticket.findByIdAndDelete(req.params.id);

        if (!deleteTicket) {
            return res.status(404).json({
                message: "Ticket not found"
            });
        }

        res.status(200).json({
            message: "Ticket supprimer avec succes"
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};



export const getTicketById = async (req, res) => {
    try {
        const ticket = await Ticket.findById(req.params.id);

        if (!ticket) {
            return res.status(404).json({
                message: "Ticket not found"
            });
        }

        res.status(200).json({
            message: "Ticket",
            Ticket: ticket
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// Get My Tickets (Agent)
export const getMyTickets = async (req, res) => {
    try {
        const status = req.query.status;
        let tickets;

        if (status == "all") {
            tickets = await Ticket.find({
                assignedTo: req.user.id
            })
                .populate("createdBy", "nom email")
                .sort({ createdAt: -1 });

        } else {
            tickets = await Ticket.find({
                status: status
            }).sort({ createdAt: -1 });
        }

        res.status(200).json(tickets);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// Update Status
export const UpdateStatus = async (req, res) => {
    try {
        const { status } = req.body;

        const ticket = await Ticket.findById(req.params.id);

        if (!ticket) {
            return res.status(404).json({
                message: "Ticket not found"
            });
        }

        const oldStatus = ticket.status;

        ticket.status = status;

        if (status === "Resolved") {
            ticket.resolvedAt = new Date();
        }

        await ticket.save();

        if (oldStatus !== status) {
            await Notification.create({
                user: ticket.createdBy,
                ticket: ticket._id,
                message: `Your ticket status changed to ${status}`,
                type: "status_changed"
            });
        }

        return res.status(200).json({
            message: "Ticket modifier avec succes",
            ticket
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// Agent Dashboard
export const getAgentState = async (req, res) => {
    try {
        const total = await Ticket.countDocuments({
            assignedTo: req.user.id
        });

        const open = await Ticket.countDocuments({
            assignedTo: req.user.id,
            status: "Open"
        });

        const inProgress = await Ticket.countDocuments({
            assignedTo: req.user.id,
            status: "In Progress"
        });

        const resolved = await Ticket.countDocuments({
            assignedTo: req.user.id,
            status: "Resolved"
        });

        const recentTicket = await Ticket.find({
            assignedTo: req.user.id
        }).sort({ createdAt: -1 }).limit(4);

        res.status(200).json({
            total,
            open,
            inProgress,
            resolved,
            recentTicket
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


export const MesTickets = async (req, res) => {
    try {
        const Tickets = await Ticket.find({
            createdBy: req.user.id
        }).populate("assignedTo", "nom email");

        res.status(200).json({
            Tickets: Tickets
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// Delete Open Tickets
export const deleteOpenTickets = async (req, res) => {
    try {
        await Ticket.findOneAndDelete({
            _id: req.params.id,
            createdBy: req.user.id,
            status: "Open"
        });

        res.status(200).json({
            message: "Tikcet Supprimer avec succes"
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// Update Open Tickets
export const UpdateOpenTickets = async (req, res) => {
    try {
        const { title, description, category, priority } = req.body;

        const updateticket = await Ticket.findOneAndUpdate(
            {
                _id: req.params.id,
                createdBy: req.user.id,
                status: "Open"
            },
            {
                title,
                description,
                category,
                priority
            }
        );

        if (updateticket) {
            return res.status(200).json({
                message: "Ticket modifier avec succes"
            });
        }

        return res.status(404).json({
            message: "Ticket not found or cannot be updated"
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// User Dashboard
export const getUserState = async (req, res) => {
    try {
        const Total = await Ticket.countDocuments({
            createdBy: req.user.id
        });

        const open = await Ticket.countDocuments({
            createdBy: req.user.id,
            status: "Open"
        });

        const progress = await Ticket.countDocuments({
            createdBy: req.user.id,
            status: "In Progress"
        });

        const Resolved = await Ticket.countDocuments({
            createdBy: req.user.id,
            status: "Resolved"
        });

        const Closed = await Ticket.countDocuments({
            createdBy: req.user.id,
            status: "Closed"
        });

        const recentTicket = await Ticket.find({
            createdBy: req.user.id
        }).sort({ createdAt: -1 }).limit(4);

        res.status(200).json({
            Total,
            open,
            progress,
            Resolved,
            Closed,
            recentTicket
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// Admin Statistics
export const getStats = async (req, res) => {
    try {
        const sevenDaysAgo = new Date();
        sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 6);
        sevenDaysAgo.setHours(0, 0, 0, 0);

        const [
            total,
            unassigned,
            activeAgents,
            byStatus,
            byPriority,
            byAgent,
            last7days,
            recent,
        ] = await Promise.all([
            Ticket.countDocuments(),

            Ticket.countDocuments({
                assignedTo: null
            }),

            User.countDocuments({
                role: "agent",
                isActive: true
            }),

            Ticket.aggregate([
                {
                    $group: {
                        _id: "$status",
                        count: { $sum: 1 }
                    }
                }
            ]),

            Ticket.aggregate([
                {
                    $group: {
                        _id: "$priority",
                        count: { $sum: 1 }
                    }
                }
            ]),

            Ticket.aggregate([
                {
                    $match: {
                        assignedTo: { $ne: null }
                    }
                },
                {
                    $group: {
                        _id: "$assignedTo",
                        count: { $sum: 1 }
                    }
                },
                {
                    $lookup: {
                        from: "users",
                        localField: "_id",
                        foreignField: "_id",
                        as: "agent"
                    }
                },
                {
                    $unwind: "$agent"
                },
                {
                    $project: {
                        _id: 0,
                        nom: "$agent.nom",
                        count: 1
                    }
                },
                {
                    $sort: {
                        count: -1
                    }
                },
                {
                    $limit: 5
                },
            ]),

            Ticket.aggregate([
                {
                    $match: {
                        createdAt: { $gte: sevenDaysAgo }
                    }
                },
                {
                    $group: {
                        _id: {
                            $dateToString: {
                                format: "%Y-%m-%d",
                                date: "$createdAt"
                            }
                        },
                        count: { $sum: 1 }
                    }
                },
                {
                    $sort: {
                        _id: 1
                    }
                },
            ]),

            Ticket.find()
                .sort({ createdAt: -1 })
                .limit(5)
                .populate("assignedTo", "nom"),
        ]);

        res.status(200).json({
            total,
            unassigned,
            activeAgents,
            byStatus,
            byPriority,
            byAgent,
            last7days,
            recent,
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};
