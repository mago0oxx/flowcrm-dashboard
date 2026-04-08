"use Client";
import { useState } from "react";

interface AddLeadModalProps {
    onClose: () => void;
    onAddLead: (lead: {
        name: string;
        email: string;
        status: string;
        value: string;
    }) => void;
}

export default function AddLeadModal({
    onClose,
    onAddLead,
}: AddLeadModalProps) {

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [value, setValue] = useState("");




    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
            <div className="bg-slate-900 p-8 rounded-xl w-[400px] border border-slate-800">
                <h2 className="text-2xl font-bold mb-6">
                    Add New Lead
                </h2>

                <div className="space-y-4">
                    <input
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full p-3 rounded-lg bg-slate-800"
                        placeholder="Name"
                    />

                    <input
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full p-3 rounded-lg bg-slate-800"
                        placeholder="Email"
                    />

                    <input
                        value={value}
                        onChange={(e) => setValue(e.target.value)}
                        className="w-full p-3 rounded-lg bg-slate-800"
                        placeholder="Value"
                    />
                </div>

                <div className="flex justify-end gap-3 mt-6">
                    <button
                        onClick={onClose}
                        className="px-4 py-2 bg-red-500 rounded-lg"
                    >
                        Cancel
                    </button>

                    <button
                        onClick={() =>
                            onAddLead({
                                name,
                                email,
                                value,
                                status: "New",
                            })
                        }
                        className="px-4 py-2 bg-blue-500 rounded-lg"
                    >
                        Save
                    </button>
                </div>
            </div>
        </div>
    );
}