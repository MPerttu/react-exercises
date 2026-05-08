import { useState, useEffect } from "react";
import { type StoreItem } from "../types";
import Modal from "./Modal";

export default function ProductCatalog() {
  // Tila-asetukset
  const [items, setItems] = useState<StoreItem[]>([]); //)]
  const [isLoading, setIsLoading] = useState(true); //
  const [selectedItem, setSelectedItem] = useState<StoreItem | null>(null); //

  // Tiedon hakeminen]
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch(
          "https://fakestoreapi.com/products?limit=6",
        ); //
        const data = await response.json();
        setItems(data); //
      } catch (error) {
        console.error("Virhe:", error);
      } finally {
        setIsLoading(false); //
      }
    };
    fetchProducts();
  }, []);

  // Latausnäyttö
  if (isLoading) {
    return (
      <div className="text-center p-12 text-slate-500 italic">
        Tuotteita ladataan...
      </div>
    );
  }

  return (
    <section className="w-full max-w-6xl py-12">
      <h2 className="text-3xl font-bold text-center mb-10 text-slate-800">
        Tuotekuvasto
      </h2>

      {/* Tuoteruudukko */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {items.map((item) => (
          <div
            key={item.id}
            onClick={() => setSelectedItem(item)} //
            className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 cursor-pointer hover:shadow-xl transition-all"
          >
            <div className="h-48 flex items-center justify-center mb-4">
              <img
                src={item.image}
                alt={item.title}
                className="max-h-full object-contain"
              />
            </div>
            <h3 className="font-bold text-slate-800 line-clamp-1">
              {item.title}
            </h3>
            <p className="text-blue-600 font-bold mt-2">{item.price} €</p>
          </div>
        ))}
      </div>

      {/* Modaalin yhdistäminen */}
      {selectedItem && (
        <Modal onClose={() => setSelectedItem(null)}>
          {" "}
          {/* */}
          {/* Tuotteen yksityiskohdat */}
          <div className="flex flex-col md:flex-row gap-8 items-center">
            <img
              src={selectedItem.image}
              alt={selectedItem.title}
              className="w-full md:w-1/2 h-64 object-contain"
            />
            <div>
              <h2 className="text-2xl font-bold mb-2 text-slate-900">
                {selectedItem.title}
              </h2>
              <p className="text-2xl font-bold text-blue-600 mb-4">
                {selectedItem.price} €
              </p>
              <p className="text-slate-600 leading-relaxed">
                {selectedItem.description}
              </p>
            </div>
          </div>
        </Modal>
      )}
    </section>
  );
}
