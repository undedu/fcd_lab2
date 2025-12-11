// frontend/src/pages/HomePage.jsx
import React, { useState, useEffect } from "react";
import { api } from "../api/api";
import DishList from "../components/DishList";
import FilterBar from "../components/FilterBar";
import { Link } from "react-router-dom";

export default function HomePage() {
  const [dishes, setDishes] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadDishes = async (filters = {}) => {
    setLoading(true);
    try {
      const params = {};
      if (filters.q) params.q = filters.q;
      if (filters.category) params.category = filters.category;
      if (filters.price_min) params.price_min = filters.price_min;
      if (filters.price_max) params.price_max = filters.price_max;

      const res = await api.get("/dishes/", { params });
      setDishes(res.data);
    } catch (err) {
      console.error("Ошибка загрузки блюд:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDishes();
  }, []);

  const handleFilter = (filters) => {
    loadDishes(filters);
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/dishes/${id}`);
      loadDishes(); // обновляем список
    } catch (err) {
      console.error("Ошибка удаления:", err);
    }
  };

  return (
    <div>
      <h1>Меню</h1>

      <Link
        to="/add"
        className="btn btn-add"
        style={{ marginBottom: "20px", display: "inline-block" }}
      >
        ➕ Добавить блюдо
      </Link>

      <FilterBar onFilter={handleFilter} />

      {loading ? (
        <p>Загрузка...</p>
      ) : (
        <DishList dishes={dishes} onDelete={handleDelete} />
      )}
    </div>
  );
}
