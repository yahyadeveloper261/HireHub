import { useEffect, useState } from "react";

import { getAdminStats } from "../services/adminApi";

import DashboardHeader from "../components/admin/DashboardHeader";
import StatsCard from "../components/admin/StatsCard";

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalCandidates: 0,
    totalEmployers: 0,
    totalJobs: 0,
    totalApplications: 0,
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const data = await getAdminStats();

        setStats(data);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  const cards = [
    {
      title: "Total Users",
      value: stats.totalUsers,
      icon: "👥",
    },
    {
      title: "Total Candidates",
      value: stats.totalCandidates,
      icon: "🧑‍💻",
    },
    {
      title: "Total Employers",
      value: stats.totalEmployers,
      icon: "🏢",
    },
    {
      title: "Total Jobs",
      value: stats.totalJobs,
      icon: "💼",
    },
    {
      title: "Total Applications",
      value: stats.totalApplications,
      icon: "📄",
    },
  ];

  if (loading) {
    return (
      <div className="p-6 text-center text-gray-600">Loading Dashboard...</div>
    );
  }

  if (error) {
    return <div className="p-6 text-center text-red-600">{error}</div>;
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <DashboardHeader />

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((card) => (
          <StatsCard
            key={card.title}
            title={card.title}
            value={card.value}
            icon={card.icon}
          />
        ))}
      </div>
    </div>
  );
}
