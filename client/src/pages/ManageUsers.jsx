import { useEffect, useState } from "react";

import {
  getAllUsers,
  updateUserStatus,
  deleteUser,
} from "../services/adminApi";

import UserFilters from "../components/admin/UserFilters";
import UserTable from "../components/admin/UserTable";

export default function ManageUsers() {
  const [users, setUsers] = useState([]);

  const [search, setSearch] = useState("");
  const [role, setRole] = useState("");
  const [status, setStatus] = useState("");

  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchUsers = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getAllUsers(page, search, role, status);

      setUsers(data.users);
      setTotalPages(data.totalPages);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, [page, search, role, status]);

  const handleStatusChange = async (id, isBlocked) => {
    try {
      await updateUserStatus(id, isBlocked);
      fetchUsers();
    } catch (error) {
      setError(error.message);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this user?")) {
      return;
    }

    try {
      await deleteUser(id);
      fetchUsers();
    } catch (error) {
      setError(error.message);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="m-6 text-2xl font-bold text-gray-800">Manage Users</h1>

      <UserFilters
        search={search}
        setSearch={(value) => {
          setSearch(value);
          setPage(1);
        }}
        role={role}
        setRole={(value) => {
          setRole(value);
          setPage(1);
        }}
        status={status}
        setStatus={(value) => {
          setStatus(value);
          setPage(1);
        }}
      />

      {loading ? (
        <p className="py-8 text-center">Loading Users...</p>
      ) : error ? (
        <p className="py-8 text-center text-red-600">{error}</p>
      ) : (
        <>
          <UserTable
            users={users}
            onBlock={handleStatusChange}
            onDelete={handleDelete}
          />

          <div className="mt-6 flex items-center justify-center gap-4">
            <button
              onClick={() => setPage(page - 1)}
              disabled={page === 1}
              className="rounded-lg bg-gray-700 px-4 py-2 text-white disabled:opacity-40"
            >
              Previous
            </button>

            <span className="font-medium">
              Page {page} of {totalPages}
            </span>

            <button
              onClick={() => setPage(page + 1)}
              disabled={page === totalPages || totalPages === 0}
              className="rounded-lg bg-blue-600 px-4 py-2 text-white disabled:opacity-40"
            >
              Next
            </button>
          </div>
        </>
      )}
    </div>
  );
}
