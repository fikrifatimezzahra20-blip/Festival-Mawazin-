import Festival from "../assets/home.png.png";

export const Home = () => {
  return (
    <div className="min-h-screen bg-purple-950 text-white p-6">

      <div className="flex justify-center">
        <img
          src={Festival}
          alt="Mawazin Festival"
          className="rounded-2xl w-full max-w-5xl h-125 object-cover shadow-2xl"
        />
      </div>

      <div className="mt-10 text-center max-w-3xl mx-auto">

       <h1 className="text-5xl font-serif text-yellow-400 mb-6 [text-shadow:0_0_20px_rgba(168,85,247,0.8)]">
          Beat Mawazin 2026
        </h1>

        <p className="text-lg leading-8 font-serif text-gray-200">
          Mawazin — Rythmes du Monde is one of the biggest music festivals
          in the world. The festival takes place in Rabat, Morocco and
          welcomes artists from different countries and musical genres.
          Beat Mawazin helps festival visitors discover concerts,
          organize their planning and save their favorite memories.
        </p>

      </div>

    </div>
  );
};