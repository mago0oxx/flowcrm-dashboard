"use client";

import { useState, useEffect } from "react";
import Sidebar from "@/components/layout/Sidebar";
import Header from "@/components/layout/Header";
import MetricCard from "@/components/ui/MetricCard";
import ChartCard from "@/components/ui/ChartCard";
import LeadsTable from "@/components/ui/LeadsTable";
import AddLeadModal from "@/components/ui/AddLeadModal";
import {
  collection,
  getDocs,
  addDoc,
  deleteDoc,
  updateDoc,
  doc
} from "firebase/firestore";
import { db } from "@/lib/firebase";

type NewLead = {
  name: string;
  email: string;
  status: string;
  value: string;
};
type Lead = {
  id: string;
  name: string;
  email: string;
  status: string;
  value: string;
};

export default function Home() {

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [editingLead, setEditingLead] = useState<Lead | null>(null);
  const [leads, setLeads] = useState<Lead[]>([]);
  const [sortOption, setSortOption] = useState("none");








  const filteredLeads = leads.filter((lead) => {
    const matchesSearch =
      lead.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      lead.email.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus =
      statusFilter === "All" || lead.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const totalLeads = leads.length;

  const totalRevenue = leads.reduce(
    (sum, lead) =>
      sum +
      parseFloat(
        lead.value.replace("$", "")
      ),
    0
  );

  const pendingLeads = leads.filter(
    (lead) => lead.status === "New"
  ).length;

  const conversionRate =
    totalLeads > 0
      ? Math.round(
        (leads.filter(
          (lead) =>
            lead.status === "Closed"
        ).length /
          totalLeads) *
        100
      )
      : 0;
  const metrics = [
    {
      title: "Total Leads",
      value: totalLeads.toString(),
    },
    {
      title: "Revenue",
      value: `$${totalRevenue}`,
    },
    {
      title: "Pending Leads",
      value: pendingLeads.toString(),
    },
    {
      title: "Conversion Rate",
      value: `${conversionRate}%`,
    },
  ];
  const sortedLeads = [...filteredLeads].sort((a, b) => {
    switch (sortOption) {
      case "value-desc":
        return (
          parseFloat(b.value.replace("$", "")) -
          parseFloat(a.value.replace("$", ""))
        );

      case "value-asc":
        return (
          parseFloat(a.value.replace("$", "")) -
          parseFloat(b.value.replace("$", ""))
        );

      case "name-asc":
        return a.name.localeCompare(b.name);

      case "name-desc":
        return b.name.localeCompare(a.name);

      default:
        return 0;
    }
  });
  useEffect(() => {
    const fetchLeads = async () => {
      const querySnapshot = await getDocs(
        collection(db, "leads")
      );

      const firebaseLeads: Lead[] =
        querySnapshot.docs.map((doc) => ({
          id: doc.id,
          ...(doc.data() as Omit<Lead, "id">),
        }));

      setLeads(firebaseLeads);
    };

    fetchLeads();
  }, []);
  return (
    <div className="flex min-h-screen bg-slate-950 text-white">
      <Sidebar />

      <main className="flex-1 p-8">
        <Header onAddLead={() => setIsModalOpen(true)} />

        <div className="grid grid-cols-4 gap-6">
          {metrics.map((metric, index) => (
            <MetricCard
              key={index}
              title={metric.title}
              value={metric.value}
            />
          ))}
        </div>

        <ChartCard />




        <div className="flex gap-4 mb-6 p-8">
          <input
            type="text"
            placeholder="Search by name or email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="p-2 rounded-lg bg-slate-800 text-white w-full"
          />

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="p-2 rounded-lg bg-slate-800 text-white"
          >
            <option value="All">All</option>
            <option value="New">New</option>
            <option value="Qualified">Qualified</option>
            <option value="Closed">Closed</option>
          </select>
          <select
            value={sortOption}
            onChange={(e) => setSortOption(e.target.value)}
            className="p-2 rounded-lg bg-slate-800 text-white"
          >
            <option value="none">Sort</option>
            <option value="value-desc">Value ↓</option>
            <option value="value-asc">Value ↑</option>
            <option value="name-asc">Name A-Z</option>
            <option value="name-desc">Name Z-A</option>
          </select>
        </div>

        <LeadsTable
          leads={sortedLeads}
          onDeleteLead={async (id) => {
            await deleteDoc(doc(db, "leads", id));

            setLeads(
              leads.filter((lead) => lead.id !== id)
            );
          }}
          onEditLead={(lead) => {
            setEditingLead(lead);
            setIsModalOpen(true);
          }}
        />

        {isModalOpen && (
          <AddLeadModal
            onClose={() => {
              setIsModalOpen(false);
              setEditingLead(null);
            }}
            onAddLead={async (newLead) => {
              if (editingLead) {
                await updateDoc(
                  doc(db, "leads", editingLead.id),
                  {
                    name: newLead.name,
                    email: newLead.email,
                    status: newLead.status,
                    value: newLead.value,
                  }
                );

                setLeads(
                  leads.map((l) =>
                    l.id === editingLead.id
                      ? {
                        ...newLead,
                        id: editingLead.id,
                      }
                      : l
                  )
                );
              } else {
                const docRef = await addDoc(
                  collection(db, "leads"),
                  {
                    name: newLead.name,
                    email: newLead.email,
                    status: newLead.status,
                    value: newLead.value,
                  }
                );

                setLeads([
                  ...leads,
                  {
                    ...newLead,
                    id: docRef.id,
                  },
                ]);
              }

              setIsModalOpen(false);
              setEditingLead(null);
            }}
            editingLead={editingLead}
          />
        )}
      </main>
    </div>
  );
}