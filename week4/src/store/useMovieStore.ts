import { create } from "zustand";

interface Movie {
  id: number;
  title: string;
  watched: boolean;
}

interface MovieStore {
  movies: Movie[];
  toggleWatched: (id: number) => void;
}

export const useMovieStore = create<MovieStore>((set) => ({
  // Alustetaan store muutamalla elokuvalla
  movies: [
    { id: 1, title: "Inception", watched: false },
    { id: 2, title: "The Matrix", watched: true },
    { id: 3, title: "Interstellar", watched: false },
    { id: 4, title: "The Dark Knight", watched: false },
  ],
  // toggleWatched etsii oikean elokuvan id:n perusteella
  toggleWatched: (id) =>
    set((state) => ({
      // .map() käy läpi koko listan ja luo siitä uuden version
      movies: state.movies.map((m) =>
        // Jos id täsmää, luodaan kopio elokuvasta ({...m})
        // ja käännetään watched-arvo vastakkaiseksi (!m.watched)
        m.id === id ? { ...m, watched: !m.watched } : m,
      ),
    })),
}));
