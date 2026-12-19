import React from "react";
import type { Recipe } from '../typesRecipe'
import { useLanguage } from "../../i18n/LanguageContext";

interface RecipeTableProps {
    recipes: Recipe[];
    onSelect: (recipeId: number) => void
}

const RecipeTable: React.FC<RecipeTableProps> = ({ recipes, onSelect }) => {

    const { t } = useLanguage();

    return (
        <table>
            <thead>
                <tr>
                    <th>{t.recipes.machine}</th>
                    <th>{t.recipes.date}</th>
                    <th>Operator</th>
                    <th>{t.recipes.name}</th>
                    {/* <th>Szczegóły</th> */}
                </tr>
            </thead>
            <tbody>
                {recipes.length === 0 ? (
                    <tr>
                        <td>{t.common.noResults}</td>
                    </tr>
                ) : (
                    recipes.map(recipe => (
                    <tr key={recipe.id}>
                        <td>{recipe.machine_code}</td>
                        <td>{new Date(recipe.timestart).toLocaleString('pl-PL')}</td>
                        <td>{recipe.fname} {recipe.sname}</td>
                        <td>{recipe.name}</td>
                        <td><button onClick={() => onSelect(recipe.id)}>{t.recipes.details}</button></td>
                    </tr>
                    ))
                )}
            </tbody>
        </table>
    )
}

export default RecipeTable;
