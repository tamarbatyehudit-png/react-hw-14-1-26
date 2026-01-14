import { useState, useEffect } from "react";
import Photos from "./photos"; // Importing the child you just built!

type Album = {
  id: number;
  userId: number;
  title: string;
};

const Albums = () => {
  const [albums, setAlbums] = useState<Album[]>([]);

  const fetchAlbums = async () => {
    try {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/albums"
      );
      const albumsJson = await response.json();
      // We take only 5 albums so it's easy to look at
      setAlbums(albumsJson.slice(0, 5));
    } catch (err) {
      console.log({ err });
    }
  };

  useEffect(() => {
    fetchAlbums();
  }, []);

  return (
    <div className="albums-container" style={{ padding: "20px" }}>
      <h1>School Project: Albums & Photos</h1>
      {albums.map((album) => (
        <div 
          key={album.id} 
          style={{ border: "2px solid #333", margin: "10px 0", padding: "15px", borderRadius: "10px" }}
        >
          <h2 style={{ color: "#007bff" }}>{album.title}</h2>
          
          {/* This is the key part: we hand the ID to the child component */}
          <Photos albumId={album.id} />
          
        </div>
      ))}
    </div>
  );
};

export default Albums;