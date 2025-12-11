#backend/routers/dishes.py
from fastapi import APIRouter, Depends, HTTPException, Query
from typing import List, Optional
from decimal import Decimal
from sqlmodel import Session, select, func, or_
from urllib.parse import quote

from ..models import Dish, DishCreate, DishUpdate
from ..deps import get_session, require_api_key

router = APIRouter(prefix="/dishes", tags=["Dishes"])


@router.post("/", response_model=Dish, status_code=201)
def create_dish(dish: DishCreate, session: Session = Depends(get_session),
                _=Depends(require_api_key)):
    new_dish = Dish.from_orm(dish)
    session.add(new_dish)
    session.commit()
    session.refresh(new_dish)
    return new_dish


@router.get("/{dish_id}", response_model=Dish)
def read_dish(dish_id: int, session: Session = Depends(get_session)):
    dish = session.get(Dish, dish_id)
    if not dish:
        raise HTTPException(404, "Блюдо не найдено")
    return dish


@router.get("/", response_model=List[Dish])
def list_dishes(
        session: Session = Depends(get_session),
        q: Optional[str] = None,
        category: Optional[str] = None,
        price_min: Optional[Decimal] = None,
        price_max: Optional[Decimal] = None
):
    stmt = select(Dish)

    if q:
        pattern = f"%{q}%"
        stmt = stmt.where(
            or_(
                func.lower(Dish.name).ilike(pattern),
                func.lower(Dish.description).ilike(pattern),
                func.lower(Dish.category).ilike(pattern)
            )
        )

    if category:
        stmt = stmt.where(Dish.category.ilike(f"%{category}%"))
    if price_min is not None:
        stmt = stmt.where(Dish.price >= price_min)

    if price_max is not None:
        stmt = stmt.where(Dish.price <= price_max)

    return session.exec(stmt).all()

@router.put("/{dish_id}", response_model=Dish)
def update_dish(dish_id: int, dish_in: DishCreate,
                session: Session = Depends(get_session),
                _=Depends(require_api_key)):
    dish = session.get(Dish, dish_id)
    if not dish:
        raise HTTPException(404, "Блюдо не найдено")

    for field, value in dish_in.dict().items():
        setattr(dish, field, value)

    session.commit()
    session.refresh(dish)
    return dish


@router.patch("/{dish_id}", response_model=Dish)
def patch_dish(dish_id: int, dish_in: DishUpdate,
               session: Session = Depends(get_session),
               _=Depends(require_api_key)):
    dish = session.get(Dish, dish_id)
    if not dish:
        raise HTTPException(404, "Блюдо не найдено")

    for field, value in dish_in.dict(exclude_unset=True).items():
        setattr(dish, field, value)

    session.commit()
    session.refresh(dish)
    return dish


@router.delete("/{dish_id}")
def delete_dish_route(dish_id: int,
                      session: Session = Depends(get_session),
                      _=Depends(require_api_key)):
    dish = session.get(Dish, dish_id)
    if not dish:
        raise HTTPException(404, "Блюдо не найдено")

    session.delete(dish)
    session.commit()
    return {
        "status": "success",
        "message": f'Блюдо "{dish.name}" с ID={dish.id} удалено'
    }
