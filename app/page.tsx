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

  const [editingLead, setEditingLead] =
    useState<Lead | null>(null);




  const metrics = [
    { title: "Total Leads", value: "124" },
    { title: "Revenue", value: "$12,400" },
    { title: "Pending Tasks", value: "18" },
    { title: "Conversion Rate", value: "32%" },
  ];
  const [leads, setLeads] = useState<Lead[]>([]);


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
        <LeadsTable
          leads={leads}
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