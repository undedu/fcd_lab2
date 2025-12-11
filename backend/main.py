from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager
from sqlmodel import Session, select, func
from decimal import Decimal

from .db import engine, create_db_and_tables
from .models import Dish
from .routers import dishes


@asynccontextmanager
async def lifespan(app: FastAPI):
    create_db_and_tables()

    # авто-заполнение, если БД пустая
    with Session(engine) as session:
        count = session.exec(select(func.count()).select_from(Dish)).one()
        if count == 0:
            session.add_all([
    Dish(name="Цезарь с курицей", category="Салаты",
         description="Салат с курицей, пармезаном и сухариками.", price=Decimal("525.99")),
    Dish(name="Греческий салат", category="Салаты",
         description="Салат с оливками, фетой и овощами.", price=Decimal("455.99")),
    Dish(name="Маргарита", category="Пицца",
         description="Пицца с томатами и сыром.", price=Decimal("560.99")),
    Dish(name="Пепперони", category="Пицца",
         description="Пицца с пепперони и сыром.", price=Decimal("665.99")),
    Dish(name="4 сыра", category="Пицца",
         description="Пицца с четырьмя видами сыра.", price=Decimal("700.99")),
    Dish(name="Американо", category="Напитки",
         description="Чёрный кофе, 250 мл.", price=Decimal("140.99")),
    Dish(name="Латте", category="Напитки",
         description="Кофе с молоком, 300 мл.", price=Decimal("175.99")),
    Dish(name="Апельсиновый сок", category="Напитки",
         description="Свежевыжатый апельсиновый сок.", price=Decimal("210.99")),
    Dish(name="Суп дня", category="Супы",
         description="Горячий суп с хлебом.", price=Decimal("315.99")),
    Dish(name="Борщ", category="Супы",
         description="Классический свекольный борщ.", price=Decimal("350.99")),
    Dish(name="Крем-суп грибной", category="Супы",
         description="Грибной суп-пюре.", price=Decimal("385.99")),
    Dish(name="Чизкейк", category="Десерты",
         description="Классический чизкейк с ягодами.", price=Decimal("315.99")),
    Dish(name="Тирамису", category="Десерты",
         description="Итальянский десерт с кофе и маскарпоне.", price=Decimal("350.99")),
    Dish(name="Мороженое", category="Десерты",
         description="Порция ванильного мороженого.", price=Decimal("245.99")),
            ])
            session.commit()

    yield


app = FastAPI(title="Cafe API", version="2.0", lifespan=lifespan)

# CORS для React
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Роуты
app.include_router(dishes.router)


@app.get("/")
def root():
    return {"service": "Cafe API", "docs": "/docs"}
