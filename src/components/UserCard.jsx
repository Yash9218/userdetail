import React from "react";
import { Link } from "react-router-dom";

export default function UserCard({ user, onEdit, onDelete }) {
  return (
    <article className="card user-card">
      <div className="card-top">
        <div className="avatar">{user.name?.[0]?.toUpperCase()}</div>
        <div>
          <h3>{user.name}</h3>
          <p className="muted">{user.company?.name}</p>
        </div>
      </div>

      <div className="card-body">
        <p>Email: {user.email}</p>
        <p>Phone: {user.phone}</p>
        <p>City: {user.address?.city}</p>
      </div>

      <div className="card-actions">
        <Link to={`/user/${user.id}`} className="btn-link">
          View
        </Link>
        <button className="btn outline" onClick={() => onEdit(user)}>
          Edit
        </button>
        <button className="btn danger" onClick={() => onDelete(user.id)}>
          Delete
        </button>
      </div>
    </article>
  );
}
