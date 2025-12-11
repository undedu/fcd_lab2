// frontend/src/pages/EditDishPage.jsx
import React, { useEffect, useState } from "react";
import DishForm from "../components/DishForm";
import { api } from "../api/api";
import { useNavigate, useParams } from "react-router-dom";

export default function EditDishPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [dish, setDish] = useState(null);

  useEffect(() => {
    api.get(`/dishes/${id}`).then(res => setDish(res.data));
  }, [id]);

  async function handleSave(data) {
    await api.put(`/dishes/${id}`, data);
    navigate("/");
  }

  if (!dish) return <p>Загрузка...</p>;

  return (
    <div>
      <h2>Редактировать блюдо</h2>
      <DishForm initialData={dish} onSubmit={handleSave} />
    </div>
  );
}
