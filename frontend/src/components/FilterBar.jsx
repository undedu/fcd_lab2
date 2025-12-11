// frontend/src/components/FilterBar.jsx
import React, { useState } from "react";

export default function FilterBar({ onFilter }) {
  const [q, setQ] = useState("");
  const [category, setCategory] = useState("");
  const [priceMin, setPriceMin] = useState("");
  const [priceMax, setPriceMax] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onFilter({
      q: q.trim() || undefined,
      category: category.trim() || undefined,
      price_min: priceMin ? parseFloat(priceMin) : undefined,
      price_max: priceMax ? parseFloat(priceMax) : undefined,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="filter-bar">
      <input
        type="text"
        placeholder="Поиск..."
        value={q}
        onChange={(e) => setQ(e.target.value)}
      />
      <input
        type="text"
        placeholder="Категория"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      />
      <input
        type="number"
        placeholder="Мин. цена"
        value={priceMin}
        onChange={(e) => setPriceMin(e.target.value)}
        step="0.01"
      />
      <input
        type="number"
        placeholder="Макс. цена"
        value={priceMax}
        onChange={(e) => setPriceMax(e.target.value)}
        step="0.01"
      />
      <button type="submit">Применить</button>
    </form>
  );
}
