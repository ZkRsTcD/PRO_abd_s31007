from fastapi import APIRouter, HTTPException, Depends

from auth.service import AuthService
from auth.repository import AuthRepository
from auth.models import LoginRequest, LoginResponse, SuccessResponse, UserResponse
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer

router = APIRouter()

service = AuthService(AuthRepository())

bearer_scheme = HTTPBearer(auto_error=False)


def get_current_user(credentials: HTTPAuthorizationCredentials | None = Depends(bearer_scheme)) -> UserResponse:
    if credentials is None or credentials.scheme.lower() != "bearer":
        raise HTTPException(status_code=401, detail="Brak tokena uwierzytelniającego")
    return service.get_current_user(credentials.credentials)


@router.post("/auth/login", response_model=LoginResponse)
def login(payload: LoginRequest):
    #try:
    return service.login(payload)
        #return SuccessResponse(message="login")
    #except Exception:
        #raise HTTPException(status_code=500, detail="Błąd logowania")

@router.get("/auth/me", response_model=UserResponse)
def get_me(current_user: UserResponse = Depends(service.get_current_user)):
    return current_user
    