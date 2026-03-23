import { useState } from "react";
import Header from "./Header";
import Sidebar from "./Sidebar";

export default function Layout({ children, onSearch }) {

  const [isOpen, setIsOpen] = useState(false); // ✅ default closed

  const toggleSidebar = () => {
    setIsOpen(prev => !prev);
  };

  return (
    <div className="flex h-screen bg-gray-100">

      
      <Sidebar isOpen={isOpen} />

      <div className="flex-1 flex flex-col">

      
        <Header 
          onSearch={onSearch} 
          toggleSidebar={toggleSidebar} 
        />

        <div className="p-4 overflow-y-auto">
          {children}
        </div>

      </div>
    </div>
  );
}