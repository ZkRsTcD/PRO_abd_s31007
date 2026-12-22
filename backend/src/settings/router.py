from fastapi import APIRouter, HTTPException, Depends

from settings.service import SettingsService
from settings.repository import SettingsRepository
from settings.models import RoleUsersUpdate, UserListItem, ChangeRoleDscPayload, RoleListItem, MenuListItem, RoleMenuCreate, RoleMenuDelete, SuccessResponse, CreatedUserResponse, CreateUserRequest, ChangeSelectedDataRequest
from auth.dependencies import require_page_access

router = APIRouter(dependencies=[Depends(require_page_access("/settings"))])

service = SettingsService(SettingsRepository())


@router.get("/settings/users", response_model=list[UserListItem])
def get_users() -> list[UserListItem]:
    return service.get_all_users()

@router.get("/settings/roles", response_model=list[RoleListItem])
def get_roles() -> list[RoleListItem]:
    return service.get_all_roles()

@router.get("/settings/menu/{role_id}")
def get_permitted_menu(role_id: int):
    return service.get_permitted_menu(role_id)

@router.get("/settings/menu", response_model=list[MenuListItem])
def get_menu() -> list[MenuListItem]:
    return service.get_whole_menu()

@router.get("/settings/assignedusers/{role_id}")
def get_assigned_users(role_id: int):
    return service.get_assigned_users(role_id)

@router.put("/settings/role/updateusers")
def update_users_permissions(details: RoleUsersUpdate):
    try:
        service.update_users_permissions(details)
        return SuccessResponse(message="Uprawnienia użytkownika zostały zaktualizowane")
    except ValueError as err:
        raise HTTPException(status_code=400, detail=str(err))
    except Exception:
        raise HTTPException(status_code=500, detail="Błąd zapisu w bazie danych")

@router.post("/settings/role/createmenupermissions")
def create_menu_permissions(details: RoleMenuCreate):
    try:
        service.create_menu_permissions(details)
        return SuccessResponse(message="Uprawnienia w menu dla roli zostały dodane")
    except Exception:
        raise HTTPException(status_code=500, detail="Błąd dodawania rekordu do bazy")

@router.delete("/settings/role/deletemenupermissions")
def delete_menu_permissions(details: RoleMenuDelete):
    try:
        service.delete_menu_permissions(details)
        return SuccessResponse(message="Uprawnienia w menu dla roli zostały usunięte")
    except ValueError as err:
        raise HTTPException(status_code=404, detail=str(err))
    except Exception:
        raise HTTPException(status_code=500, detail="Błąd usuwania rekordu w bazie danych")

@router.post("/settings/create-new-user", response_model=CreatedUserResponse)
def create_user(payload: CreateUserRequest):
    print(payload)
    return service.create_user(payload)

@router.put("/settings/change-selected-data", response_model=SuccessResponse)
def update_users_data(payload: ChangeSelectedDataRequest):
    try:
        service.update_users_data(payload)
        return SuccessResponse(message="Dane użytkownika zostały zaktualizowane")
    except ValueError as err:
        raise HTTPException(status_code=400, detail=str(err))
    except Exception:
        raise HTTPException(status_code=500, detail="Błąd zapisu w bazie danych")

@router.put("/settings/edit-role-dsc", response_model=SuccessResponse)
def update_role_description(payload: ChangeRoleDscPayload):
    try:
        service.update_role_dsc(payload)
        return SuccessResponse(message="Opis roli został zaktualizowany")
    except ValueError as err:
        raise HTTPException(status_code=400, detail=str(err))
    except Exception:
        raise HTTPException(status_code=500, detail="Błąd zapisu w bazie danych")

@router.post("/settings/new-role", response_model=SuccessResponse)
def create_new_role():
    try:
        service.create_role()
        return SuccessResponse(message="Nowa rola została utworzona")
    except ValueError as err:
        raise HTTPException(status_code=400, detail=str(err))
    except Exception:
        raise HTTPException(status_code=500, detail="Błąd zapisu w bazie danych")
