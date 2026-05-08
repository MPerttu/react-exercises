import React, { useState, useEffect } from "react";

// Määritellään kissan tyyppi TypeScriptille
interface Cat {
  id: string;
  url: string;
}

export function CatGallery() {
  const [cats, setCats] = useState<Cat[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Haetaan 10 kuvaa kerralla limit-parametrilla
    fetch("https://api.thecatapi.com/v1/images/search?limit=10")
      .then((response) => response.json())
      .then((data) => {
        setCats(data);
        setIsLoading(false);
      })
      .catch((error) => console.error("Virhe kissojen haussa:", error));
  }, []);

  return (
    <div className="p-8">
      <h2 className="text-3xl font-black mb-6 text-gray-800">Cat Gallery 🐱</h2>

      {isLoading ? (
        <p className="text-orange-500 animate-pulse font-bold">
          Loading cats...
        </p>
      ) : (
        /* Grid-säiliö: 1 sarake mobiilissa, 3 saraketta isommalla näytöllä */
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {cats.map((cat) => (
            <div
              key={cat.id}
              className="overflow-hidden rounded-2xl shadow-lg bg-white border border-gray-100 transition-transform hover:scale-105"
            >
              <img
                src={cat.url}
                alt="A cute cat"
                className="w-full h-64 object-cover"
              />
              <p className="p-2 text-xs text-gray-400 text-center uppercase font-semibold">
                ID: {cat.id}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
