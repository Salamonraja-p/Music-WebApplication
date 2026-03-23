import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Header({ onSearch, toggleSidebar }) {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  
 const handleSubmit = (e) => {
  e.preventDefault();
  if (onSearch) {
    onSearch(query);
  }
};

  const logout = () => {
    localStorage.removeItem("currentUser");
    navigate("/");
  };

  return (
    <header className="bg-white border-b px-6 py-3 flex justify-between items-center">

    
      <div className="flex items-center gap-3">
        <button onClick={toggleSidebar}>☰</button>
        <h2 className="font-bold text-blue-500">INKLIDOXTUBE</h2>
      </div>

      
      <form onSubmit={handleSubmit} className="flex gap-2">
        <input
          type="text"
          placeholder="Search songs..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="border p-2 rounded"
        />
        <button className="bg-blue-500 text-white px-3 rounded">
          Search
        </button>
      </form>

      
      <button
        onClick={logout}
        className="bg-red-500 text-white px-3 py-1 rounded"
      >
        Logout
      </button>

    </header>
  );
}