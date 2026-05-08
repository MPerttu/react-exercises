import React from "react";
import { useStore } from "../store/useStore";

export function AppleButton() {
  // Poimitaan storesta VAIN addApple-funktio (ei koko listaa)
  const addApple = useStore((state) => state.addApple);

  return (
    <div className="flex gap-2 p-4 bg-gray-100 rounded-xl">
      {/* Klikkaus kutsuu storen funktiota ja antaa sille värin */}
      <button
        onClick={() => addApple("red")}
        className="bg-gray-400 text-white p-2 rounded hover:bg-red-600 transition-colors"
      >
        Pick Red 🍎
      </button>
      <button
        onClick={() => addApple("green")}
        className="bg-gray-400 text-white p-2 rounded hover:bg-green-600 transition-colors"
      >
        Pick Green 🍏
      </button>
    </div>
  );
}
