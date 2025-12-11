// frontend/src/components/DishList.jsx
import { Link } from "react-router-dom";

export default function DishList({ dishes, onDelete }) {
  return (
    <div className="dish-list">
      {dishes.map(dish => (
        <div key={dish.id} className="dish-card">
          <h3>{dish.name}</h3>
          <p>Категория: {dish.category}</p>
          <p>Цена: {dish.price} ₽</p>

          {dish.description && (
            <p>Описание: {dish.description}</p>
          )}

          <Link to={`/edit/${dish.id}`} className="btn btn-edit">
            Редактировать
          </Link>

          <button className="btn btn-delete" onClick={() => onDelete(dish.id)}>
            Удалить
          </button>
        </div>
      ))}
    </div>
  );
}