from fastapi import Depends, HTTPException, Request
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer
from loguru import logger

from auth.models import UserResponse
from auth.repository import AuthRepository
from auth.service import AuthService

bearer_scheme = HTTPBearer(auto_error=False)

service = AuthService(AuthRepository())


def get_current_user(request: Request, credentials: HTTPAuthorizationCredentials | None = Depends(bearer_scheme)) -> UserResponse:
    if credentials is None or credentials.scheme.lower() != "bearer":
        raise HTTPException(status_code=401, detail="Brak tokena uwierzytelniającego")
    user = service.get_current_user(credentials.credentials)
    request.state.user_id = user.id
    return user


def require_page_access(page_address: str):

    def checker(current_user: UserResponse = Depends(get_current_user)) -> UserResponse:
        if not service.has_page_access(current_user.id, page_address):
            logger.warning("Odmowa dostępu: user_id={} page={}", current_user.id, page_address)
            raise HTTPException(status_code=403, detail="Brak uprawnień do tego modułu")
        return current_user
    
    return checker