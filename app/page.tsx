"use client";

import { useState } from "react";
import Sidebar from "@/components/layout/Sidebar";
import Header from "@/components/layout/Header";
import MetricCard from "@/components/ui/MetricCard";
import ChartCard from "@/components/ui/ChartCard";
import LeadsTable from "@/components/ui/LeadsTable";
import AddLeadModal from "@/components/ui/AddLeadModal";

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const metrics = [
    { title: "Total Leads", value: "124" },
    { title: "Revenue", value: "$12,400" },
    { title: "Pending Tasks", value: "18" },
    { title: "Conversion Rate", value: "32%" },
  ];
  const [leads, setLeads] = useState([
    {
      name: "John Doe",
      email: "john@example.com",
      status: "New",
      value: "$500",
    },
    {
      name: "Sarah Smith",
      email: "sarah@example.com",
      status: "Qualified",
      value: "$1200",
    },
    {
      name: "Michael Brown",
      email: "michael@example.com",
      status: "Closed",
      value: "$3400",
    },
  ]);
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
        <LeadsTable leads={leads} />

        {isModalOpen && (
          <AddLeadModal
            onClose={() => setIsModalOpen(false)}
            onAddLead={(newLead) => {
              setLeads([...leads, newLead]);
              setIsModalOpen(false);
            }}
          />
        )}
      </main>
    </div>
  );
}