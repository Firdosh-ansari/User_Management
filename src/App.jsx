import { useEffect, useState, useMemo } from "react";
import UserList from "./components/UserList";
import UserModal from "./components/UserModal";
import './index.css'
import "./App.css";

const App = () => {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedUser, setSelectedUser] = useState(null);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      setError(null);
      const localUrl = `${(import.meta.env.VITE_API) || "http://localhost:3000"}/users`;
      let response = await fetch(localUrl);
      if (!response.ok) {
        response = await fetch("https://jsonplaceholder.typicode.com/users");
      }
      if (!response.ok) throw new Error("Failed to fetch users");
      const data = await response.json();
      setUsers(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const [debouncedSearch, setDebouncedSearch] = useState(search);
  useEffect(() => {
    const handler = setTimeout(() => setDebouncedSearch(search), 300);
    return () => clearTimeout(handler);
  }, [search]);

  const filteredUsers = useMemo(() => 
    users
      .filter(user => user.name.toLowerCase().includes(debouncedSearch.toLowerCase()))
      .sort((a, b) => a.name.localeCompare(b.name)),
    [users, debouncedSearch]
  );

  if (loading) return <h2 className="loading">Loading users...</h2>;
  if (error) return (
    <div className="error">
      {error} <button onClick={fetchUsers}>Retry</button>
    </div>
  );
  const saveUser = async (userData) => {
    try {
      setLoading(true);
      setError(null);
      const base = (import.meta.env.VITE_API) || "http://localhost:3000";
      if (userData.id) {
        const res = await fetch(`${base}/users/${userData.id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(userData),
        });
        if (!res.ok) throw new Error("Failed to update user");
      } else {
        const res = await fetch(`${base}/users`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(userData),
        });
        if (!res.ok) throw new Error("Failed to create user");
      }
      await fetchUsers();
      setSelectedUser(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const deleteUser = async (id) => {
    try {
      setLoading(true);
      setError(null);
      const base = (import.meta.env.VITE_API) || "http://localhost:3000";
      const res = await fetch(`${base}/users/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Failed to delete user");
      await fetchUsers();
      setSelectedUser(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <h1>User Management Dashboard</h1>
      <p>Total Users: {filteredUsers.length}</p>
      <div style={{display: 'flex', justifyContent: 'center', gap: 12, marginBottom: 12}}>
        <button className="refresh-btn" onClick={() => setSelectedUser({})}>New User</button>
        <button className="refresh-btn" onClick={fetchUsers}>Refresh</button>
      </div>
      <div className="search-refresh-container">
        <input
          type="text"
          placeholder="Search user by name..."
          className="search-input"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <UserList users={filteredUsers} onUserClick={setSelectedUser} selectedId={selectedUser?.id} />
      <UserModal user={selectedUser} onClose={() => setSelectedUser(null)} onSave={saveUser} onDelete={deleteUser} />
    </div>
  );
};

export default App;
