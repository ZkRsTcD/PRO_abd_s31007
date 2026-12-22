import datetime
from loguru import logger

from recipes.repository import RecipeRepository
from recipes.models import RecipeDetails, FilterParameters, FilterListsData, RecipeListItem


#ignored_keys = {'id', 'Source', 'Machine_id', 'timestart', 'User_id', 'name'}


class RecipeService:

    def __init__(self, repository: RecipeRepository):
        self.repository = repository

    def get_recipes(self, filters: FilterParameters) -> list[RecipeListItem]:
        return self.repository.get_recipes(filters.from_date, filters.to_date, filters.search, filters.machine, filters.offset, filters.limit)
    
    def get_recipe_details(self, recipe_id: int) -> dict:
        recipe = self.repository.get_by_id(recipe_id)
        if recipe is None:
            raise ValueError(f"Receptura z id {recipe_id} nie istnieje")
        return recipe

    def update_recipe(self, recipe_id: int, data: RecipeDetails) -> None:
        original_data = self.get_recipe_details(recipe_id)
        fields_to_update = data.model_dump()
        fields_to_update['timestart'] = datetime.datetime.now()     #PO STRONIE BAZY?
        if not fields_to_update:
            raise ValueError("Brak danych do zaktualizowania")

        IGNORED_DIFF_KEYS = {"id", "Source", "User_id", "timestart", "isActive"}
        changes = []
        for key, new_val in fields_to_update.items():
            if key in IGNORED_DIFF_KEYS or key not in original_data:
                continue
            old_val = original_data[key]
            if old_val != new_val:
                changes.append(f"{key}: {old_val!r} -> {new_val!r}")
        for_logs = ", ".join(changes) if changes else "brak zmian"
        
        self.repository.update(recipe_id, fields_to_update)
        logger.info("Zaktualizowano recepturę o id={} | Lista zmian: {}" , recipe_id, for_logs)

    # def delete_recipe(self, recipe_id: int) -> None:
    #     deleted = self.repository.delete(recipe_id)
    #     if not deleted:
    #         raise ValueError(f"Receptura z id {recipe_id} nie istnieje")

    def disable_recipe(self, recipe_id: int) -> None:
        disabled = self.repository.disable(recipe_id)
        if not disabled:
            raise ValueError(f"Receptura z id {recipe_id} nie istnieje")
        logger.info("Deaktywowano recepturę o id={}", recipe_id)

    def create_recipe(self, data: RecipeDetails) -> int:
        #fields_to_insert = {k: v for k, v in data.items() if k not in ignored_keys}
        logger.info("Utworzono recepturę z danymi: {}", data)
        fields_to_insert = data.model_dump()

        fields_to_insert['timestart'] = datetime.datetime.now()     #PO STRONIE BAZY?
        fields_to_insert['Source'] = 2                              #TEMPORARY
        #fields_to_insert['Machine_id'] = 1                          #TEMPORARY
        fields_to_insert['User_id'] = 1                             #TEMPORARY
        fields_to_insert['isActive'] = 1

        return self.repository.create(fields_to_insert)

    def get_filters_data(self) -> FilterListsData:
            return FilterListsData(machines=self.repository.get_filters_machine())
    
    