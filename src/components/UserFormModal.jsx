import React, { useEffect, useState } from "react";
import { useUsers } from "../context/UserContext";

export default function UserFormModal({ open, onClose, initial = null, onSaved }) {
  const { addUser, updateUser } = useUsers();
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    city: "",
  });

  useEffect(() => {
    if (initial) {
      setForm({
        name: initial.name || "",
        email: initial.email || "",
        phone: initial.phone || "",
        company: initial.company?.name || "",
        city: initial.address?.city || "",
      });
    } else {
      setForm({ name: "", email: "", phone: "", company: "", city: "" });
    }
  }, [initial, open]);

  if (!open) return null;

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    const payload = {
      name: form.name,
      email: form.email,
      phone: form.phone,
      company: { name: form.company },
      address: { city: form.city },
    };
    if (initial) {
      updateUser(initial.id, payload);
      onSaved?.("updated");
    } else {
      addUser(payload);
      onSaved?.("created");
    }
    onClose();
  }

  return (
    <div className="modal-backdrop">
      <div className="modal">
        <h3>{initial ? "Edit User" : "Create User"}</h3>
        <form onSubmit={handleSubmit} className="form">
          <label>
            Name
            <input name="name" value={form.name} onChange={handleChange} required />
          </label>
          <label>
            Email
            <input name="email" value={form.email} onChange={handleChange} />
          </label>
          <label>
            Phone
            <input name="phone" value={form.phone} onChange={handleChange} />
          </label>
          <label>
            Company
            <input name="company" value={form.company} onChange={handleChange} />
          </label>
          <label>
            City
            <input name="city" value={form.city} onChange={handleChange} />
          </label>

          <div className="form-actions">
            <button type="button" className="btn secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn primary">
              {initial ? "Save Changes" : "Create"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
