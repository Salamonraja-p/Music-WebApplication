export default function Sidebar({ isOpen }) {
  return (
    <aside className={`
      ${isOpen ? "w-60 p-4" : "w-0 p-0 overflow-hidden"}
      bg-white border-r transition-all duration-300
    `}>
      
      {isOpen && (
        <div className="flex flex-col gap-4">
          <a href="/home">🏠 Home</a>
          <a href="/music">🎵 Music</a>
        </div>
      )}

    </aside>
  );
}