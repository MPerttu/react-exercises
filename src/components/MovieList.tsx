import { useState } from "react";
import { useMovieStore } from "../store/useMovieStore";

export function MovieList() {
  // 1. Haetaan elokuvat ja muokkausfunktio globaalista storesta
  const { movies, toggleWatched } = useMovieStore();

  // 2. Paikallinen tila sille, mikä suodatin on valittuna ('all', 'watched' tai 'unwatched')
  const [filterType, setFilterType] = useState<"all" | "watched" | "unwatched">(
    "all",
  );

  // 3. LOGIIKKA: Suodatetaan elokuvat näytettäväksi valitun suodattimen mukaan
  const filteredMovies = movies.filter((m) => {
    if (filterType === "watched") return m.watched; // Jos suodatin on 'watched', näytä vain katsotut
    if (filterType === "unwatched") return !m.watched; // Jos 'unwatched', näytä vain ne joita ei ole katsottu
    return true; // Muuten näytä kaikki
  });

  /**
   * 4. TYYLIFUNKTIOP: Tämä funktio päättelee, miltä nappi näyttää.
   * Se vertaa napin tyyppiä (type) aktiiviseen suodattimeen (filterType).
   */
  const getButtonClass = (type: "all" | "watched" | "unwatched") => {
    // Perustyylit, jotka ovat samat kaikille napeille (koko, pyöristys, fontti)
    const baseClass =
      "px-8 py-3 rounded-2xl text-lg font-medium transition-all border-2";

    // Jos tämä nappi on se, jota on klikattu (aktiivinen):
    if (filterType === type) {
      // Lisätään musta reunus (border-black) ja kova varjo (shadow-[...])
      return `${baseClass} bg-white border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] text-black`;
    } else {
      // Jos nappi EI ole aktiivinen:
      // Käytetään näkymätöntä reunusta (border-transparent), jotta nappi ei "hyppää" kun se aktivoituu
      return `${baseClass} bg-gray-50 border-transparent text-gray-500 hover:bg-gray-100`;
    }
  };

  return (
    <div className="mt-12 font-mono">
      {/* Pääotsikko */}
      <h1 className="text-5xl font-bold mb-8 tracking-tight">Movie library</h1>

      {/* Suodatinpainikkeet */}
      <div className="flex gap-4 mb-10">
        {/* Kun nappia klikataan, setFilterType päivittää tilan, mikä laukaisee getButtonClass-ajon uudelleen */}
        <button
          onClick={() => setFilterType("all")}
          className={getButtonClass("all")}
        >
          All movies
        </button>

        <button
          onClick={() => setFilterType("watched")}
          className={getButtonClass("watched")}
        >
          Watched movies
        </button>

        <button
          onClick={() => setFilterType("unwatched")}
          className={getButtonClass("unwatched")}
        >
          Kesken
        </button>
      </div>

      {/* Elokuvalistaus */}
      <div className="space-y-6">
        {filteredMovies.map((movie) => (
          // 'group' luokka mahdollistaa lapsielementtien (kuten napin) tyylittämisen kun hiiri on tämän divin päällä
          <div key={movie.id} className="flex items-center gap-6 group">
            <span className="text-2xl text-gray-800">
              {movie.title}
              {/* Näytetään status ja emoji sen mukaan onko watched true vai false */}
              <span className="ml-2">
                {movie.watched ? "✅ Wathced" : "⌛ Unwatched"}
              </span>
            </span>

            {/* 'Change state' nappi on oletuksena näkymätön (opacity-0) ja ilmestyy kun hiiri on rivin päällä */}
            <button
              onClick={() => toggleWatched(movie.id)}
              className="group-hover:opacity-100 transition-opacity bg-gray-100 px-4 py-2 rounded-xl font-bold text-sm hover:bg-gray-200"
            >
              Change state
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
