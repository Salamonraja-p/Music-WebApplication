import { useState, useEffect } from "react";
import Layout from "../components/Layout";
import { getSongs, addSong, deleteSong } from "../utils/songStorage";

export default function Music() {
  const [songs, setSongs] = useState([]);
  const [form, setForm] = useState({
    name: "",
    artist: "",
    url: "",
  });

  const [page, setPage] = useState(1);
  const perPage = 10;

  useEffect(() => {
    setSongs(getSongs());
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    addSong(form);
    setSongs(getSongs());
  };

  const start = (page - 1) * perPage;
  const current = songs.slice(start, start + perPage);

  return (
    <Layout>
      
    
      <form onSubmit={handleSubmit} className="mb-4 flex gap-2">
        <input placeholder="Name" onChange={e => setForm({...form, name: e.target.value})} className="border p-2"/>
        <input placeholder="Artist" onChange={e => setForm({...form, artist: e.target.value})} className="border p-2"/>
        <input placeholder="YouTube URL" onChange={e => setForm({...form, url: e.target.value})} className="border p-2"/>
        <input placeholder="Image URL" onChange={e => setForm({...form, image: e.target.value})} className="border p-2"/>
        <button className="bg-blue-500 text-white px-3">Add</button>
      </form>

    
      {current.map(song => (
        <div key={song.id} className="bg-white p-3 mb-2 flex justify-between">
          <span>{song.name} - {song.artist}</span>
          <button onClick={() => {
            deleteSong(song.id);
            setSongs(getSongs());
          }} className="text-red-500">
            Delete
          </button>
        </div>
      ))}

    
      <div className="mt-4 flex gap-2">
        <button onClick={() => setPage(p => p - 1)}>Prev</button>
        <button onClick={() => setPage(p => p + 1)}>Next</button>
      </div>

    </Layout>
  );
}