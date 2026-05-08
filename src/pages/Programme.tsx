import { useState } from "react";
import data from "../data/artists.json";

type Artist = {
  id: number;
  name: string;
  genre: string;
  day: string;
  stage: string;
  hour: string;
  bio: string;
};

export const Programme = () => {
  const [selectedGenre, setSelectedGenre] = useState("All");
  const [selectedDay, setSelectedDay] = useState("All");

  const genres = ["All", "Pop", "Jazz", "Rock", "K-Pop", "Arab-Pop"];
  const days = ["All","19 June","20 June","21 June","22 June","23 June","24 June","25 June","26 June","27 June",];

  const filteredArtists = data.filter((artist: Artist) => {
    const matchGenre =
      selectedGenre === "All" || artist.genre === selectedGenre;

    const matchDay =
      selectedDay === "All" || artist.day === selectedDay;

    return matchGenre && matchDay;
  });

  return (
    <div className="min-h-screen bg-purple-950 text-white p-6">

      <h1 className="text-4xl font-bold text-yellow-400 mb-6 font-serif [text-shadow:0_0_20px_rgba(168,85,247,0.8)]">
        Programme 🎤
      </h1>

      <div className="flex flex-wrap gap-4 mb-6">

        <select
          className="p-2 rounded bg-purple-900"
          onChange={(e) => setSelectedGenre(e.target.value)}
        >
          {genres.map((g) => (
            <option key={g} value={g}>
              {g}
            </option>
          ))}
        </select>

        <select
          className="p-2 rounded bg-purple-900"
          onChange={(e) => setSelectedDay(e.target.value)}
        >
          {days.map((d) => (
            <option key={d} value={d}>
              {d}
            </option>
          ))}
        </select>

      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

        {filteredArtists.map((artist) => (
          <div
            key={artist.id}
            className="bg-purple-900 p-4 rounded-xl shadow-lg hover:scale-105 transition"
          >

            <h2 className="text-xl font-bold text-yellow-300">
              {artist.name}
            </h2>

            <p className="text-sm text-gray-300">
              {artist.genre}
            </p>

            <p className="mt-2">
              📅 {artist.day}
            </p>

            <p>
              🎤 {artist.stage}
            </p>

            <p>
              ⏰ {artist.hour}
            </p>

          </div>
        ))}

      </div>

    </div>
  );
};