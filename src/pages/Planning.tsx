import { useState } from "react";
import data from "../data/artists.json";

type Artist = {
  id: number;
  name: string;
  genre: string;
  day: string;
  stage: string;
  hour: string;
};

export const Planning = () => {
  const [favorites, setFavorites] = useState<Artist[]>([]);

  const addToPlanning = (artist: Artist) => {
    const exists = favorites.find((a) => a.id === artist.id);

    if (!exists) {
      setFavorites([...favorites, artist]);
    }
  };

  const removeFromPlanning = (id: number) => {
    setFavorites(favorites.filter((a) => a.id !== id));
  };

  return (
    <div className="min-h-screen bg-purple-950 text-white p-6">

      <h1 className="text-3xl font-bold text-yellow-400 mb-6 font-serif [text-shadow:0_0_20px_rgba(168,85,247,0.8)]">
        My Planning 🎟️
      </h1>

      <div className="mb-6">
        <h2 className="text-lg mb-3">Add artists:</h2>

        <div className="flex flex-wrap gap-2">
          {data.map((artist) => (
            <button
              key={artist.id}
              onClick={() => addToPlanning(artist)}
              className="bg-purple-800 px-3 py-2 rounded hover:bg-purple-700"
            >
              {artist.name}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-4">

        {favorites.length === 0 ? (
          <p className="text-gray-300">
            No artists added yet...
          </p>
        ) : (
          favorites.map((artist) => (
            <div
              key={artist.id}
              className="bg-purple-900 p-4 font-serif rounded-lg flex justify-between items-center"
            >
              <div>
                <h3 className="font-serif text-yellow-300">
                  {artist.name}
                </h3>

                <p className="text-sm text-gray-300">
                  {artist.day} • {artist.stage}
                </p>
              </div>

              <button
                onClick={() => removeFromPlanning(artist.id)}
                className="bg-red-500 px-3 py-1 rounded"
              >
                Remove
              </button>
            </div>
          ))
        )}

      </div>

    </div>
  );
};