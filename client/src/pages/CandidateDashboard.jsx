import { useEffect, useState } from "react";

import { getApplications } from "../services/candidateApi";

import CandidateHeader from "../components/candidate/CandidateHeader";
import CandidateStats from "../components/candidate/CandidateStats";
import StatusFilter from "../components/candidate/StatusFilter";
import ApplicationCard from "../components/candidate/ApplicationCard";
import Pagination from "../components/candidate/Pagination";

export default function CandidateDashboard() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalApplications, setTotalApplications] = useState(0);
  const [status, setStatus] = useState("");

  // Fetch candidate applications
  useEffect(() => {
    const myApplications = async () => {
      try {
        setLoading(true);
        setError("");

        const application = await getApplications(page, 10, status);

        setApplications(application.applications);
        setTotalPages(application.totalPages);
        setTotalApplications(application.totalApplications);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    myApplications();
  }, [page, status]);

  // Handle status filter
  const handleStatusChange = (value) => {
    setStatus(value);
    setPage(1);
  };

  return (
    <div className="min-h-screen bg-[#f5f7fb] px-4 py-8 sm:px-6 lg:px-10">
      <div className="max-w-6xl mx-auto">
        <CandidateHeader totalApplications={totalApplications} />

        <CandidateStats
          totalApplications={totalApplications}
          currentPageApplications={applications.length}
          totalPages={totalPages}
        />

        {/* Applications Section */}
        <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
          {/* Section Header */}
          <div className="p-5 sm:p-7 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h2 className="text-xl font-bold text-slate-900">
                My Applications
              </h2>

              <p className="text-sm text-slate-500 mt-1">
                Manage and track your submitted applications.
              </p>
            </div>

            <StatusFilter status={status} onChange={handleStatusChange} />
          </div>

          {/* Loading */}
          {loading ? (
            <div className="py-20 text-center">
              <div className="w-9 h-9 border-4 border-blue-100 border-t-blue-600 rounded-full animate-spin mx-auto"></div>

              <p className="text-sm text-slate-500 mt-4">
                Loading your applications...
              </p>
            </div>
          ) : error ? (
            <div className="py-16 text-center">
              <p className="text-red-500 font-medium">{error}</p>
            </div>
          ) : applications.length === 0 ? (
            <div className="py-20 text-center px-4">
              <div className="w-16 h-16 rounded-2xl bg-slate-100 flex items-center justify-center mx-auto text-2xl">
                ▤
              </div>

              <h3 className="text-lg font-semibold text-slate-800 mt-5">
                No applications found
              </h3>

              <p className="text-sm text-slate-500 mt-2">
                You don't have any applications with this status yet.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {applications.map((app) => (
                <ApplicationCard key={app._id} app={app} />
              ))}
            </div>
          )}

          {/* Pagination */}
          {!loading && !error && totalPages > 0 && (
            <Pagination
              page={page}
              totalPages={totalPages}
              applicationsLength={applications.length}
              totalApplications={totalApplications}
              onPageChange={setPage}
            />
          )}
        </div>

        <p className="text-center text-xs text-slate-400 mt-8">
          Keep moving forward. Your next opportunity is waiting.
        </p>
      </div>
    </div>
  );
}
