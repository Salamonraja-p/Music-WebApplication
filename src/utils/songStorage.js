export const getSongs = () => {
  return JSON.parse(localStorage.getItem("songs")) || [];
};

export const saveSongs = (songs) => {
  localStorage.setItem("songs", JSON.stringify(songs));
};

export const addSong = (song) => {
  const songs = getSongs();
  songs.push({ id: Date.now(), ...song });
  saveSongs(songs);
};

export const deleteSong = (id) => {
  const songs = getSongs().filter(s => s.id !== id);
  saveSongs(songs);
};

export const updateSong = (updated) => {
  const songs = getSongs().map(s =>
    s.id === updated.id ? updated : s
  );
  saveSongs(songs);
};