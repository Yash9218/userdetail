import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useUsers } from "../context/UserContext";
import UserFormModal from "../components/UserFormModal";

export default function UserDetails() {
  const { id } = useParams();
  const { users, deleteUser } = useUsers();
  const user = users.find((u) => String(u.id) === String(id));
  const [open, setOpen] = useState(false);

  if (!user)
    return (
      <main className="page">
        <p>User not found.</p>
        <Link to="/">Back to Dashboard</Link>
      </main>
    );

  return (
    <main className="page detail-page">
      <div className="detail-header">
        <Link to="/" className="btn-link">
          ⟵ Back
        </Link>
        <div>
          <button className="btn outline" onClick={() => setOpen(true)}>
            Edit
          </button>
          <button className="btn danger" onClick={() => deleteUser(id)}>
            Delete
          </button>
        </div>
      </div>

      <h2>{user.name}</h2>
      <p>Email: {user.email}</p>
      <p>Phone: {user.phone}</p>
      <p>Company: {user.company?.name}</p>
      <p>City: {user.address?.city}</p>

      <UserFormModal
        open={open}
        onClose={() => setOpen(false)}
        initial={user}
      />
    </main>
  );
}
