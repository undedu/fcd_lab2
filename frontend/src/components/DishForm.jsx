// frontend/src/components/DishForm.jsx
import React, { useState, useEffect } from "react";
import { api } from "../api/api";
import { useNavigate, useParams } from "react-router-dom";

export default function DishForm({ initialData, onSubmit }) {
  const [dish, setDish] = useState({
    name: "",
    category: "",
    price: "",
    description: ""
  });

  useEffect(() => {
    if (initialData) {
      setDish({
        ...initialData,
        price: Number(initialData.price).toFixed(2)
      });
    }
  }, [initialData]);

  const handleChange = (e) => {
    setDish({ ...dish, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const payload = { ...dish, price: parseFloat(dish.price) };
    onSubmit(payload);
  };

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label>Название:</label>
        <input name="name" value={dish.name} onChange={handleChange} required />
      </div>
      <div>
        <label>Описание:</label>
        <input name="description" value={dish.description} onChange={handleChange} />
      </div>
      <div>
        <label>Категория:</label>
        <input name="category" value={dish.category} onChange={handleChange} required />
      </div>
      <div>
        <label>Цена (₽):</label>
        <input type="number" step="0.01" name="price" value={dish.price} onChange={handleChange} required />
      </div>
      <button type="submit">Сохранить</button>
    </form>
  );
}

