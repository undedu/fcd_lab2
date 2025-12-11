from fastapi import Header, HTTPException, status
from sqlmodel import Session
from .db import engine

ADMIN_API_KEY = "fcd_lab2"


def get_session():
    with Session(engine) as session:
        yield session


def require_api_key(x_api_key: str = Header(None)):
    if x_api_key != ADMIN_API_KEY:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="отсуствует или невалидный ключ"
        )
