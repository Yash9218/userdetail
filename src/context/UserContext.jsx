import React, { createContext, useContext, useEffect, useState } from "react";
import { fetchUsers } from "../api";

const UserContext = createContext();

export function useUsers() {
  return useContext(UserContext);
}

const LOCAL_KEY = "user_dashboard_users_v1";

export function UserProvider({ children }) {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Load from localStorage first; fallback to API
  useEffect(() => {
    const saved = localStorage.getItem(LOCAL_KEY);
    if (saved) {
      try {
        setUsers(JSON.parse(saved));
        setLoading(false);
        return;
      } catch {
        localStorage.removeItem(LOCAL_KEY);
      }
    }

    fetchUsers()
      .then((data) => {
        setUsers(data);
        localStorage.setItem(LOCAL_KEY, JSON.stringify(data));
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  function persist(next) {
    localStorage.setItem(LOCAL_KEY, JSON.stringify(next));
  }

  function addUser(newUser) {
    const id = Date.now();
    const payload = { ...newUser, id };
    const next = [payload, ...users];
    setUsers(next);
    persist(next);
  }

  function updateUser(id, updates) {
    const next = users.map((u) =>
      String(u.id) === String(id) ? { ...u, ...updates } : u
    );
    setUsers(next);
    persist(next);
  }

  function deleteUser(id) {
    const next = users.filter((u) => String(u.id) !== String(id));
    setUsers(next);
    persist(next);
  }

  return (
    <UserContext.Provider
      value={{ users, addUser, updateUser, deleteUser, loading, error }}
    >
      {children}
    </UserContext.Provider>
  );
}
