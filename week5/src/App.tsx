import React from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { DogGallery } from "./pages/DogGallery";
import { CatGallery } from "./pages/CatGallery"; // Tuo uusi sivu

function Home() {
  return (
    <div className="p-8">
      <h1 className="text-4xl font-black text-blue-600 mb-4">
        Welcome to the Pet App!
      </h1>
      <p className="text-xl text-gray-600">
        Explore our random pet galleries using the navigation above.
      </p>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <nav className="p-6 bg-zinc-800 text-white flex gap-6 text-lg font-bold shadow-md">
        <Link to="/" className="hover:text-blue-400">
          Home
        </Link>
        <Link to="/dogs" className="hover:text-blue-400">
          Dog Gallery
        </Link>
        {/* Lisää linkki kissoihin */}
        <Link to="/cats" className="hover:text-orange-400">
          Cat Gallery
        </Link>
      </nav>

      <main className="min-h-screen bg-gray-50">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/dogs" element={<DogGallery />} />
          {/* Lisää reitti kissoihin */}
          <Route path="/cats" element={<CatGallery />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}
