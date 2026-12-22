import { httpClient } from "../shared/httpClient";
import { z } from "zod";
import type { Recipe, RecipeDetails, FilterParameters, FilterListsData } from './typesRecipe'
import { RecipeSchema, FilterListsDataSchema } from './typesRecipe';

export const recipesApi = {

    getDetails: async (recipeId: number): Promise<RecipeDetails> => {
        const { data } = await httpClient.get<RecipeDetails>(`/recipe/details/${recipeId}`);
        return data;
    },

    update: async (recipeId: number, data: RecipeDetails): Promise<void> => {
        await httpClient.put(`/recipe/details/${recipeId}`, data);
    },

    // remove: async (recipeId: number): Promise<void> => {
    //     await httpClient.delete(`/recipe/${recipeId}`);
    // },
    
    disable: async (recipeId: number): Promise<void> => {
        await httpClient.put(`/recipe/${recipeId}`);
    },

    create: async (data: RecipeDetails): Promise<void> => {
        await httpClient.post('/recipes', data);
    },

    getFilteredRecipes: async (filters: FilterParameters): Promise<Recipe[]> => {
        const { data } = await httpClient.get('/recipes', {
            params: {
                from_date: filters.fromDate,
                to_date: filters.toDate,
                search: filters.search,
                machine: filters.machine,
                offset: filters.offset,
                limit: filters.limit
            }
        });
        return z.array(RecipeSchema).parse(data);
    },

    getFilterListsData: async (): Promise<FilterListsData> => {
            const { data } = await httpClient.get('/recipes/filter-data');
            return FilterListsDataSchema.parse(data);
        }
};
