import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import { getSongs } from "../utils/songStorage";
import SongCard from "../components/SongCard";

export default function Home() {
  const [songs, setSongs] = useState([]);
  const [filtered, setFiltered] = useState([]);

  useEffect(() => {
    const data = getSongs();
    setSongs(data);
    setFiltered(data);
  }, []);

  const handleSearch = (query) => {
    const res = songs.filter((s) =>
      s.name?.toLowerCase().includes(query.toLowerCase())
    );
    setFiltered(res);
  };

  return (
    <Layout onSearch={handleSearch}>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filtered.map((song) => (
          <SongCard key={song.id} song={song} />
        ))}
      </div>
    </Layout>
  );
}