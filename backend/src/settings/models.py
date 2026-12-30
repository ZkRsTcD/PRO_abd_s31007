from pydantic import BaseModel, Field
from typing import List

class UserListItem(BaseModel):
    id: int
    fname: str
    sname: str
    login: str | None = None
    role_id: int
    hasSettingsAccess: bool

class RoleListItem(BaseModel):
    id: int
    name: str
    number_of_users: int

class MenuListItem(BaseModel):
    id: int
    title: str

class RoleUsersUpdate(BaseModel):
    roleId: int
    toAdd: List[int]
    toRemove: List[int]

class RoleMenuCreate(BaseModel):
    roleId: int
    toAdd: List[int]

class RoleMenuDelete(BaseModel):
    roleId: int
    toRemove: List[int]

class SuccessResponse(BaseModel):
    status: str = "success"
    message: str

class CreateUserRequest(BaseModel):
    fname: str = Field(min_length=1, max_length=100)
    sname: str = Field(min_length=1, max_length=100)
    login: str = Field(min_length=2, max_length=100)
    password: str = Field(min_length=6, max_length=72)

class CreatedUserResponse(BaseModel):
    id: int
    fname: str
    sname: str
    login: str

class ChangeSelectedDataRequest(BaseModel):
    id: int
    newFname: str
    newSname: str
    newLogin: str | None

class ChangeRoleDscPayload(BaseModel):
    id: int
    newName: str


