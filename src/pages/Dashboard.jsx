import React, { useMemo, useState } from "react";
import { useUsers } from "../context/UserContext";
import UserCard from "../components/UserCard";
import UserFormModal from "../components/UserFormModal";

export default function Dashboard() {
  const { users, loading, error, deleteUser } = useUsers();
  const [q, setQ] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase();
    if (!term) return users;
    return users.filter((u) => (u.name || "").toLowerCase().includes(term));
  }, [users, q]);

  return (
    <main className="page">
      <header className="page-header fancy">
        <h1>User Dashboard</h1>
        <div className="header-actions">
          <input
            placeholder="Search by name"
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
          <button
            className="btn primary"
            onClick={() => {
              setEditing(null);
              setModalOpen(true);
            }}
          >
            + New User
          </button>
        </div>
      </header>

      {loading && <p>Loading users…</p>}
      {error && <p className="error">{error}</p>}

      <section className="grid">
        {filtered.map((user) => (
          <UserCard
            key={user.id}
            user={user}
            onEdit={(u) => {
              setEditing(u);
              setModalOpen(true);
            }}
            onDelete={(id) => deleteUser(id)}
          />
        ))}
      </section>

      <UserFormModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        initial={editing}
      />
    </main>
  );
}
