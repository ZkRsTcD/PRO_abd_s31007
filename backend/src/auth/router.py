from fastapi import APIRouter, HTTPException, Depends

from auth.service import AuthService
from auth.repository import AuthRepository
from auth.models import LoginRequest, LoginResponse, SuccessResponse, UserResponse, MenuResponse, ChangePasswordRequest, ChangeSelectedPasswordRequest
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
    return service.login(payload)

@router.get("/auth/me", response_model=UserResponse)
def get_me(current_user: UserResponse = Depends(get_current_user)):
    return current_user

@router.put("/auth/change-password", response_model=SuccessResponse)
def update_password(payload: ChangePasswordRequest, current_user: UserResponse = Depends(get_current_user)):
    #print("TEST")
    service.update_password(user_id=current_user.id, current_password=payload.currentPassword, new_password=payload.newPassword)
    return {"message": "Hasło zostało zmienione"}

@router.put("/auth/change-selected-password", response_model=SuccessResponse)
def update_selected_password(payload: ChangeSelectedPasswordRequest):
    service.update_selected_password(user_id=payload.id, new_password=payload.newPassword)
    return {"message": "Hasło zostało zmienione"}

@router.get("/auth/menu", response_model=list[MenuResponse])
def get_allowed_menu(current_user: UserResponse = Depends(get_current_user)):
    return service.get_users_menu(current_user.id)

    