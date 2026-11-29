from pydantic import BaseModel


class LoginRequest(BaseModel):
    login: str
    password: str

class UserResponse(BaseModel):
    id: int
    fname: str
    sname: str
    login: str

class UserRecord(BaseModel):
    id: int
    fname: str
    sname: str
    login: str
    password_hash: str

class LoginResponse(BaseModel):
    token: str
    user: UserResponse

class SuccessResponse(BaseModel):
    status: str = "success"
    message: str

    
