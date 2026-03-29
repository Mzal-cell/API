import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { UsersService } from "../api/users.service";

export default function UserList() {
  const [searchTerm, setSearchTerm] = useState("");

  const { data, isLoading, isError, refetch, isFetching } = useQuery({
    queryKey: ["users"],
    queryFn: UsersService.getAll,
  });

  // 1. Handle Loading State
  if (isLoading) return <div className="loading-skeleton">Loading users...</div>;

  // 2. Handle Error State
  if (isError) return <p className="error">Something went wrong. Please try again.</p>;

  // 3. Filter and Limit Data
  const filteredUsers = data
    ?.filter(user => user.name.toLowerCase().includes(searchTerm.toLowerCase()))
    .slice(0, 5); // Only show first 5

  return (
    <div className="user-container">
      <div className="controls">
        <input 
          type="text" 
          placeholder="Search by name..." 
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
        <button onClick={() => refetch()} className="reload-btn">
          {isFetching ? "Refreshing..." : "Reload Users"}
        </button>
      </div>

      {filteredUsers.length === 0 ? (
        <p className="empty-state">No users found</p>
      ) : (
        <div className="users-grid">
          {filteredUsers.map((user) => (
            <div key={user.id} className="user-card">
              <h3>{user.name}</h3>
              <p className="email">✉ {user.email}</p>
              <p className="phone">📞 {user.phone}</p>
              <p className="company"><strong>Company:</strong> {user.company.name}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}