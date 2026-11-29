from auth.repository import AuthRepository
from auth.models import LoginRequest, LoginResponse, UserResponse, UserRecord
from auth.security import verify_password, create_access_token, decode_access_token

from fastapi import HTTPException

class AuthService:

    def __init__(self, repository: AuthRepository):
        self.repository = repository

    def login(self, payload: LoginRequest) -> LoginResponse:
        raw_user = self.repository.get_user_by_login(payload.login)
        if not raw_user:
            raise HTTPException(status_code=401, detail="Nieprawidłowe hasło lub login")
        
        user = UserRecord(**raw_user)
        if not verify_password(payload.password, user.password_hash):
            raise HTTPException(status_code=401, detail="Nieprawidłowe hasło lub login")

        token = create_access_token(data={"sub": str(user.id), "login": user.login})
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
