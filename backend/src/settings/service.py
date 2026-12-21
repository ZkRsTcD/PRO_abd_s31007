from fastapi import HTTPException

from settings.repository import SettingsRepository
from settings.models import RoleUsersUpdate, ChangeRoleDscPayload, UserListItem, RoleListItem, MenuListItem, RoleMenuCreate, RoleMenuDelete, CreateUserRequest, CreatedUserResponse, ChangeSelectedDataRequest
from auth.security import hash_password


class SettingsService:
    def __init__(self, repository: SettingsRepository):
        self.repository = repository

    def get_all_users(self) -> list[UserListItem]:
        return self.repository.get_all_users()

    def get_all_roles(self) -> list[RoleListItem]:
        return self.repository.get_all_roles()

    def get_whole_menu(self) -> list[MenuListItem]:
        return self.repository.get_whole_menu()

    def get_permitted_menu(self, role_id: int) -> list[dict] | None:
        return self.repository.get_permitted_menu(role_id)

    def get_assigned_users(self, role_id: int) -> list[dict] | None:
        return self.repository.get_assigned_users(role_id)

    def update_users_permissions(self, details: RoleUsersUpdate) -> None:
        self.repository.update_users_permissions(details.roleId, details.toAdd, details.toRemove)

    def create_menu_permissions(self, details: RoleMenuCreate) -> None:
        self.repository.create_menu_permissions(details.roleId, details.toAdd)

    def delete_menu_permissions(self, details: RoleMenuDelete) -> None:
        deleted = self.repository.delete_menu_permissions(details.roleId, details.toRemove)
        if not deleted:
            raise ValueError("Dostęp do menu dla roli nie może zostać usunięty, ponieważ taki dostęp nie istnieje")

    def create_user(self, payload: CreateUserRequest) -> CreatedUserResponse:
        if not payload.login or not payload.fname or not payload.sname or not payload.password:
            raise HTTPException(status_code=400, detail="Żadna dana nowego konta użytkownika nie mogą być puste")
        if self.repository.login_exists(payload.login):
            raise HTTPException(status_code=409, detail="Konto użytkownika o takim loginie już istnieje")
        hashed_password = hash_password(payload.password)
        created = self.repository.create_user(fname=payload.fname, sname=payload.sname, login=payload.login, password_hash=hashed_password)
        return CreatedUserResponse(**created)

    def update_users_data(self, payload: ChangeSelectedDataRequest) -> None:
        self.repository.update_users_data(payload.id, payload.newLogin, payload.newFname, payload.newSname)

    def update_role_dsc(self, payload: ChangeRoleDscPayload) -> None:
        self.repository.update_role_dsc(role_id=payload.id, new_dsc=payload.newName)

    def create_role(self) -> None:
        self.repository.insert_new_role()


