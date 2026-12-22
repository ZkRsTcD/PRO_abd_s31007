from auth.repository import AuthRepository
from auth.models import LoginRequest, LoginResponse, UserResponse, UserRecord, MenuResponse
from auth.security import verify_password, create_access_token, decode_access_token, hash_password

from fastapi import HTTPException
from loguru import logger

class AuthService:

    def __init__(self, repository: AuthRepository):
        self.repository = repository

    def login(self, payload: LoginRequest) -> LoginResponse:
        raw_user = self.repository.get_user_by_login(payload.login)
        if not raw_user:
            logger.warning("Nieudane logowanie: login={!r} powód=nieznany_login", payload.login)
            raise HTTPException(status_code=401, detail="Nieprawidłowe hasło lub login")
        
        user = UserRecord(**raw_user)
        if not verify_password(payload.password, user.password_hash):
            logger.warning("Nieudane logowanie: login={!r} powód=złe_hasło", payload.login)
            raise HTTPException(status_code=401, detail="Nieprawidłowe hasło lub login")

        token = create_access_token(data={"sub": str(user.id), "login": user.login})
        logger.info("Zalogowano: user_id={}", user.id)
        return LoginResponse(token=token, user=UserResponse(id=user.id, fname=user.fname, sname=user.sname, login=user.login))

    def get_current_user(self, token:str | None) -> UserResponse:
        if not token:
            raise HTTPException(status_code=401, detail="Brak tokena uwierzytelniającego")

        payload = decode_access_token(token)
        if not payload or "sub" not in payload:
            raise HTTPException(status_code=401, detail="Token nieprawidłowy lub wygasł")

        try:
            user_id = int(payload["sub"])
        except (TypeError, ValueError):
            raise HTTPException(status_code=401, detail="Nieprawidłowy identyfikator użytkownika w tokenie")

        raw_user = self.repository.get_user_by_id(user_id)
        if not raw_user:
            raise HTTPException(status_code=401, detail="Użytkownik nie istnieje")
        user = UserRecord(**raw_user)
        return UserResponse(id=user.id, fname=user.fname, sname=user.sname, login=user.login)

    def update_password(self, user_id: int, current_password: str, new_password: str) -> None:
        raw_user = self.repository.get_user_by_id(user_id)
        if not raw_user:
            raise HTTPException(status_code=404, detail="Użytkownik nie istnieje")
        user = UserRecord(**raw_user)
        if not verify_password(current_password, user.password_hash):
            logger.warning("Zmiana hasła odrzucona (złe obecne hasło): user_id={}", user.id)
            raise HTTPException(status_code=401, detail="Obecne hasło jest nieprawdziwe")
        if current_password == new_password:
            logger.warning("Użytkownik spróbował zmienić hasło na swoje obecne: user_id={}", user.id)
            raise HTTPException(status_code=400, detail="Nowe hasło musi różnić się od obecnego hasła")
        new_password_hash = hash_password(new_password)
        self.repository.update_password_hash(user_id=user.id, password_hash=new_password_hash)
        logger.info("Użytkownik zmienił własne hasło: user_id={}", user.id)

    def update_selected_password(self, user_id: int, new_password: str) -> None:
        raw_user = self.repository.get_user_by_id(user_id)
        if not raw_user:
            raise HTTPException(status_code=404, detail="Użytkownik nie istnieje")
        user = UserRecord(**raw_user)
        new_password_hash = hash_password(new_password)
        self.repository.update_password_hash(user_id=user.id, password_hash=new_password_hash)
        logger.info("Administrator ustawił nowe hasło: target_user_id={}", user.id)

    def get_users_menu(self, user_id: int) -> list[MenuResponse]:
        raw_user = self.repository.get_user_by_id(user_id)
        if not raw_user:
            raise HTTPException(status_code=404, detail="Użytkownik nie istnieje")
        return self.repository.get_users_menu(user_id)

    def has_page_access(self, user_id: int, page_address: str) -> bool:
        return self.repository.has_page_access(user_id, page_address)
        
