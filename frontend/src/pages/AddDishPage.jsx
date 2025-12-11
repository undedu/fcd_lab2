// frontend/src/pages/AddDishPage.jsx
import DishForm from "../components/DishForm";
import { api } from "../api/api";
import { useNavigate } from "react-router-dom";
import React from "react";

export default function AddDishPage() {
    const navigate = useNavigate();

    async function handleAdd(data) {
        await api.post("/dishes", data);
        navigate("/");
    }

    return (
        <div>
            <h2>Добавить блюдо</h2>

            <DishForm
                initialData={{ name: "", category: "", price: "", description: "" }}
                onSubmit={handleAdd}
            />
        </div>
    );
}
