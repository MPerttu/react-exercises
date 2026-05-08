import { create } from "zustand";

// Määritellään, miltä yksi omena näyttää (id ja väri)
interface Apple {
  id: number;
  color: "red" | "green";
}

// Määritellään, mitä kaikkea Storessa on (data ja funktiot)
interface StoreState {
  apples: Apple[]; // Lista omenoista
  addApple: (color: "red" | "green") => void; // Funktio omenan lisäämiseen
}

// Luodaan itse Store
export const useStore = create<StoreState>((set) => ({
  apples: [], // Aluksi kori on tyhjä

  // addApple-funktio päivittää tilan (set)
  addApple: (color) =>
    set((state) => {
      // Luodaan uusi omena-olio. id saadaan aikaleimasta (aina uniikki)
      const newApple = { id: Date.now(), color };

      // Palautetaan uusi tila:
      // ...state.apples kopioi kaikki vanhat omenat listaan
      // newApple lisätään listan loppuun
      return { apples: [...state.apples, newApple] };
    }),
}));
