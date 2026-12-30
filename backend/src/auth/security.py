from datetime import datetime, timedelta, timezone
from jose import JWTError, jwt
from passlib.context import CryptContext
import os

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

#SECRET_KEY = os.getenv("JWT_SECRET_KEY", "devOnlyToBeChanged")
SECRET_KEY = os.environ["JWT_SECRET_KEY"]
if not SECRET_KEY:
    raise RuntimeError("Brak zmiennej środowiskowej JWT_SECRET_KEY")
ALGORITHM_TYPE = "HS256"
ACCESS_TOKEN_EXPIRE_MIN = 480 #8h

#SECRET_KEY: str = raw_secret


def hash_password(plain_password: str) -> str:
    return pwd_context.hash(plain_password)

def verify_password(plain_password: str, password_hash: str) -> bool:
    return pwd_context.verify(plain_password, password_hash)

def create_access_token(data: dict, expires_delta: timedelta | None = None) -> str:
    to_encode = data.copy()

    #
    expire = datetime.now(timezone.utc) + (expires_delta if expires_delta else timedelta(minutes=ACCESS_TOKEN_EXPIRE_MIN))
    #

    to_encode.update({"exp": expire})
    return jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM_TYPE)

def decode_access_token(token: str) -> dict | None:
    try:
        return jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM_TYPE])
    except JWTError:
        return None
