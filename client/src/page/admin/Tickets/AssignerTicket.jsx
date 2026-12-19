import axios from "axios";
import api from "../../../services/api";
import { useEffect, useState } from "react";

function AssignerTicket({ ticketId, onAssigned }) {

    const [agents, setAgents] = useState([]);
    const [selectedAgent, setSelectedAgent] = useState("");
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");
    const [isError, setIsError] = useState(false);

    useEffect(() => {
        const getAgent = async () => {
            try {
                const response = await api.get("/users/agent");
                setAgents(response.data.Agent);
            } catch (error) {
                setIsError(true);
                setMessage(error.response?.data?.message || error.message);
            }
        };

        getAgent();
    }, []);

    const assigner = async () => {
        if (!selectedAgent) {
            setIsError(true);
            setMessage("Veuillez choisir un agent");
            return;
        }
        try {
            setLoading(true);
            setMessage("");

            await api.put(
                `/tickets/${ticketId}`,
                { agentId: selectedAgent }
            );

            setIsError(false);
            setMessage("Ticket assigné avec succès");

            if (onAssigned) {
                onAssigned();
            }

        } catch (error) {
            setIsError(true);
            setMessage(error.response?.data?.message || error.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex w-full flex-col gap-1.5">

            <div className="flex w-full items-center gap-1.5">
                <select
                    value={selectedAgent}
                    onChange={(e) => setSelectedAgent(e.target.value)}
                    className="min-w-0 flex-1 rounded-lg border border-gray-200 bg-gray-50 px-2 py-1.5 text-xs text-gray-700 outline-none transition focus:border-green-400 focus:ring-2 focus:ring-green-100"
                >
                    <option value="">Choisir un agent</option>

                    {agents.map((agent) => (
                        <option key={agent._id} value={agent._id}>
                            {agent.nom}
                        </option>
                    ))}
                </select>

                <button
                    onClick={assigner}
                    disabled={loading}
                    className="shrink-0 rounded-lg bg-green-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-50"
                >
                    {loading ? "..." : "Assigner"}
                </button>
            </div>

            {message && (
                <p
                    className={`text-xs font-medium ${
                        isError ? "text-red-600" : "text-green-600"
                    }`}
                >
                    {message}
                </p>
            )}

        </div>
    );
}

export default AssignerTicket;