from typing import Optional
from decimal import Decimal
from sqlmodel import SQLModel, Field
from pydantic import constr, condecimal


class DishBase(SQLModel):
    name: constr(min_length=1, max_length=100)
    description: Optional[str] = None
    category: constr(min_length=1, max_length=50)
    price: condecimal(max_digits=8, decimal_places=2, gt=0)


class Dish(DishBase, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)


class DishCreate(DishBase):
    pass


class DishUpdate(SQLModel):
    name: Optional[str] = None
    description: Optional[str] = None
    category: Optional[str] = None
    price: Optional[Decimal] = None
