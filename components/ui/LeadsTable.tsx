interface Lead {
  name: string;
  email: string;
  status: string;
  value: string;
}

interface LeadsTableProps {
  leads: Lead[];
}
export default function LeadsTable({
  leads,
}: LeadsTableProps) {
    return (
        <div className="bg-slate-900 mt-8 p-6 rounded-xl border border-slate-800 shadow-lg">
            <h3 className="text-xl font-semibold mb-4">
                Recent Leads
            </h3>

            <table className="w-full text-left">
                <thead>

                    <tr className="text-slate-400 border-b border-slate-700">
                        <th className="pb-3">Name</th>
                        <th className="pb-3">Email</th>
                        <th className="pb-3">Status</th>
                        <th className="pb-3">Value</th>
                        <th className="pb-3">Actions</th>
                    </tr>
                </thead>

                <tbody>
                    {leads.map((lead, index) => (
                        <tr
                            key={index}
                            className="border-b border-slate-800 hover:bg-slate-800 transition"
                        >
                            <td className="py-4">{lead.name}</td>
                            <td>{lead.email}</td>
                            <td>
                                <span
                                    className={`px-3 py-1 rounded-full text-sm font-medium ${lead.status === "New"
                                        ? "bg-green-500/20 text-green-400"
                                        : lead.status === "Qualified"
                                            ? "bg-yellow-500/20 text-yellow-400"
                                            : "bg-blue-500/20 text-blue-400"
                                        }`}
                                >
                                    {lead.status}
                                </span>
                            </td>
                            <td>{lead.value}</td>
                            <td>
                                <div className="flex gap-2">
                                    <button className="px-3 py-1 bg-blue-500/20 text-blue-400 rounded-lg hover:bg-blue-500/30 transition">
                                        Edit
                                    </button>

                                    <button className="px-3 py-1 bg-red-500/20 text-red-400 rounded-lg hover:bg-red-500/30 transition">
                                        Delete
                                    </button>
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}