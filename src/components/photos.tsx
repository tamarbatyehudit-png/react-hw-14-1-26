import { useState, useEffect } from "react";

// 1. Define what a Photo looks like (The "Contract")
type Photo = {
  id: number;
  albumId: number;
  title: string;
  thumbnailUrl: string;
};

// 2. The component receives 'albumId' as a prop from the parent
const Photos = ({ albumId }: { albumId: number }) => {
  const [photos, setPhotos] = useState<Photo[]>([]);

  // 3. The function to fetch data
  const fetchPhotos = async () => {
    try {
      // We use backticks `` and ${} to put the albumId directly into the URL
      const response = await fetch(
        `https://jsonplaceholder.typicode.com/photos?albumId=${albumId}`
      );
      const photosJson = await response.json();
      
      // We only take the first 4 photos so the screen isn't overwhelmed
      setPhotos(photosJson.slice(0, 4)); 
    } catch (err) {
      console.log("Error fetching photos:", err);
    }
  };

  // 4. Run the fetch whenever the albumId changes
  useEffect(() => {
    fetchPhotos();
  }, [albumId]);

  // 5. The "Visuals"
  return (
    <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
      {photos.map((photo) => (
        <div key={photo.id}>
            <img 
  key={photo.id}
  src={photo.thumbnailUrl} 
  alt={photo.title} 
  style={{ 
    borderRadius: "8px", 
    width: "150px", 
    height: "150px", 
    objectFit: "cover",
    border: "1px solid #ddd",
    backgroundColor: "#f0f0f0" // This gives it that nice clean grey look if the image is slow
  }} 

          />
        </div>
      ))}
    </div>
  );
};

export default Photos;