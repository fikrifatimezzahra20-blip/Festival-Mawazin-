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

export const Passeport = () => {
  const [watched, setWatched] = useState<Artist[]>([]);

  const markAsWatched = (artist: Artist) => {
    const exists = watched.find((a) => a.id === artist.id);

    if (!exists) {
      setWatched([...watched, artist]);
    }
  };

  const removeWatched = (id: number) => {
    setWatched(watched.filter((a) => a.id !== id));
  };

  return (
    <div className="min-h-screen bg-purple-950 text-white p-6">

      <h1 className="text-4xl font-bold text-yellow-400 font-serif
      [text-shadow:0_0_20px_rgba(168,85,247,0.8)] mb-6">
        My Passeport 🎟️
      </h1>

      <p className="text-gray-300 mb-6">
        Here you can save all concerts you attended during Mawazin Festival.
      </p>

      <div className="mb-6">
        <h2 className="text-lg font-serif
        [text-shadow:0_0_20px_rgba(168,85,247,0.8)] mb-3">
          Mark concerts as "I was there"
        </h2>

        <div className="flex flex-wrap gap-2">
          {data.map((artist) => (
            <button
              key={artist.id}
              onClick={() => markAsWatched(artist)}
              className="bg-purple-800 px-3 py-2 rounded hover:bg-purple-700"
            >
              {artist.name}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-4">

        {watched.length === 0 ? (
          <p className="text-gray-400">
            No concerts added yet...
          </p>
        ) : (
          watched.map((artist) => (
            <div
              key={artist.id}
              className="bg-purple-900 p-4 rounded-lg flex justify-between items-center"
            >
              <div>
                <h3 className="font-bold text-yellow-300 font-serif
                [text-shadow:0_0_20px_rgba(168,85,247,0.8)]">
                  {artist.name}
                </h3>

                <p className="text-sm text-gray-300">
                  {artist.day} • {artist.stage}
                </p>
              </div>

              <button
                onClick={() => removeWatched(artist.id)}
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