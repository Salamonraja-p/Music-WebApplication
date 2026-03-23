export default function SongCard({ song, onDelete, onEdit }) {
  return (
    <div className="bg-white rounded-xl shadow hover:shadow-lg transition overflow-hidden">

      
      <div className="aspect-square bg-gray-200">
        <img
          src={song.image || "https://via.placeholder.com/300"}
          alt={song.name}
          className="w-full h-full object-cover"
        />
      </div>

    
      <div className="p-3">

        
        <h3 className="font-semibold text-gray-800 truncate">
          {song.name}
        </h3>

        
        <p className="text-sm text-gray-500 truncate">
          {song.artist}
        </p>

        
        <div className="flex justify-between items-center mt-2">

         
          <a 
            href={song.url} 
            target="_blank"
            rel="noreferrer"
            className="text-blue-500 text-sm font-medium hover:underline"
          >
            ▶ Play
          </a>

        
          <div className="flex gap-2">
            
            {onEdit && (
              <button 
                onClick={() => onEdit(song)}
                className="text-green-500 text-xs"
              >
                Edit
              </button>
            )}

            {onDelete && (
              <button 
                onClick={() => onDelete(song.id)}
                className="text-red-500 text-xs"
              >
                Delete
              </button>
            )}

          </div>

        </div>

      </div>

    </div>
  );
}