from pydantic import BaseModel, Field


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

class ChangePasswordRequest(BaseModel):
    currentPassword: str = Field(min_length=6)
    newPassword: str = Field(min_length=6)

class ChangeSelectedPasswordRequest(BaseModel):
    id: int
    newPassword: str = Field(min_length=6)

class MenuResponse(BaseModel):
    id: int
    title: str
    page_address: str

    
