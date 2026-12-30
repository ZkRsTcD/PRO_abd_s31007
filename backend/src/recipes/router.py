from fastapi import APIRouter, HTTPException, Body, Depends

from recipes.service import RecipeService
from recipes.repository import RecipeRepository
from recipes.models import RecipeDetails, SuccessResponse, FilterParameters, RecipeListItem
from auth.dependencies import require_page_access, get_current_user
from auth.models import UserResponse


router = APIRouter(dependencies=[Depends(require_page_access("/recipes"))])

service = RecipeService(RecipeRepository())


@router.get("/recipes/filter-data")
def get_filters_data():
    return service.get_filters_data()

@router.get("/recipes", response_model=list[RecipeListItem])
def get_recipes(filters: FilterParameters = Depends()) -> list[RecipeListItem]:
    return service.get_recipes(filters)

@router.get("/recipe/details/{recipe_id}")
def get_recipe_details(recipe_id: int):
    try:
        return service.get_recipe_details(recipe_id)
    except ValueError as err:
        raise HTTPException(status_code=404, detail=str(err))

@router.put("/recipe/details/{recipe_id}", response_model=SuccessResponse)
def update_recipe_details(recipe_id: int, details: RecipeDetails, current_user: UserResponse = Depends(get_current_user)):
    try:
        service.update_recipe(recipe_id, details, current_user.id)
        return SuccessResponse(message="Receptura została zaktualizowana")
    except ValueError as err:
        raise HTTPException(status_code=400, detail=str(err))
    except Exception:
        raise HTTPException(status_code=500, detail="Błąd zapisu w bazie danych")

# @router.delete("/recipe/{recipe_id}", response_model=SuccessResponse)
# def delete_recipe(recipe_id: int):
#     try:
#         service.delete_recipe(recipe_id)
#         return SuccessResponse(message="Receptura została usunięta")
#     except ValueError as err:
#         raise HTTPException(status_code=404, detail=str(err))
#     except Exception:
#         raise HTTPException(status_code=500, detail="Błąd usuwania rekordu w bazie danych")

@router.put("/recipe/{recipe_id}", response_model=SuccessResponse)
def disable_recipe(recipe_id: int, current_user: UserResponse = Depends(get_current_user)):
    try:
        service.disable_recipe(recipe_id, current_user.id)
        return SuccessResponse(message="Receptura została dezaktywowana")
    except ValueError as err:
        raise HTTPException(status_code=404, detail=str(err))
    except Exception:
        raise HTTPException(status_code=500, detail="Błąd dezaktywowania rekordu w bazie danych")

@router.post("/recipes", response_model=SuccessResponse)
def create_recipe(details: RecipeDetails, current_user: UserResponse = Depends(get_current_user)):
    try:
        service.create_recipe(details, current_user.id)
        return SuccessResponse(message="Receptura została dodana")
    except Exception:
        raise HTTPException(status_code=500, detail="Błąd dodawania rekordu do bazy")
