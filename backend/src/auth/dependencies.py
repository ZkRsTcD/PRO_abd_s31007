from fastapi import Depends, HTTPException
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer

from auth.models import UserResponse
from auth.repository import AuthRepository
from auth.service import AuthService

bearer_scheme = HTTPBearer(auto_error=False)

service = AuthService(AuthRepository())


def get_current_user(credentials: HTTPAuthorizationCredentials | None = Depends(bearer_scheme)) -> UserResponse:
    if credentials is None or credentials.scheme.lower() != "bearer":
        raise HTTPException(status_code=401, detail="Brak tokena uwierzytelniającego")
    return service.get_current_user(credentials.credentials)


def require_page_access(page_address: str):

    def checker(current_user: UserResponse = Depends(get_current_user)) -> UserResponse:
        if not service.has_page_access(current_user.id, page_address):
            raise HTTPException(status_code=403, detail="Brak uprawnień do tego modułu")
        return current_user
    
    return checker