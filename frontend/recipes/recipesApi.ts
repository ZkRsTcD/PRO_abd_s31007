import axios from 'axios';
import type { Recipe, RecipeDetails, FilterParameters, FilterListsData } from './types'

const httpClient = axios.create({
    baseURL: 'http://localhost:8080',
    headers: { 'Content-Type': 'application/json' }
})

export const recipesApi = {
    // getAll: async (): Promise<Recipe[]> => {
    //     const { data } = await httpClient.get<Recipe[]>('/recipes');
    //     return data;
    // },

    getDetails: async (recipeId: number): Promise<RecipeDetails> => {
        const { data } = await httpClient.get<RecipeDetails>(`/recipe/details/${recipeId}`);
        return data;
    },

    update: async (recipeId: number, data: RecipeDetails): Promise<void> => {
        await httpClient.put(`/recipe/details/${recipeId}`, data);
    },

    remove: async (recipeId: number): Promise<void> => {
        await httpClient.delete(`/recipe/${recipeId}`);
    },

    create: async (data: RecipeDetails): Promise<void> => {
        await httpClient.post('/recipes', data);
    },

    getFilteredRecipes: async (filters: FilterParameters): Promise<Recipe[]> => {
        const { data } = await httpClient.get<Recipe[]>('/recipes', {
            params: {
                from_date: filters.fromDate,
                to_date: filters.toDate,
                search: filters.search,
                machine: filters.machine,
                offset: filters.offset,
                limit: filters.limit
            }
        });
        return data;
    },

    getFilterListsData: async (): Promise<FilterListsData> => {
            const { data } = await httpClient.get<FilterListsData>('/recipes/filter-data');
            return data;
        }
};
