import React, { useState } from "react";
import type { Recipe, RecipeDetails } from '../typesRecipe'
import { recipeFields } from '../recipeFieldsConfig'
import { useLanguage } from "../../i18n/LanguageContext";

interface RecipeDetailsPanelProps {
    recipe: Recipe;
    details: RecipeDetails | null;
    onFieldChange: (key: keyof RecipeDetails, value: string) => void;
    onSave: () => void;
    onDuplicate: (name: string) => void;
    onDisable: () => void;
    onClose: () => void;
}

const RecipeDetailsPanel: React.FC<RecipeDetailsPanelProps> = ({
    recipe,
    details,
    onFieldChange,
    onSave,
    onDuplicate,
    onDisable,
    onClose
}) => {

    const { t } = useLanguage();

    const [newRecipeName, setNewRecipeName] = useState<string>("");

    return (
        <div className='recipeDetails'>
            <div className='detailsHeader'>
                <label>ID: {recipe.id}</label>
                <label>{recipe.machine_code}</label>
                <label>{recipe.name}</label>
                {recipe.isActive && (
                    <button onClick={onSave} style={{backgroundColor: '#295338'}}>{t.recipes.recipeDetails.updateButton}</button>
                )}

                <div className="RecipeDuplicateArea">
                    <button onClick={() => onDuplicate(newRecipeName)} style={{backgroundColor: '#293f53'}}>{t.recipes.recipeDetails.duplicateButton}</button>
                    <input 
                        type="text" 
                        placeholder={t.recipes.recipeDetails.enterNameForNewRecipe} 
                        value={newRecipeName}
                        onChange={(e) => setNewRecipeName(e.target.value)}
                    />
                </div>

                {recipe.isActive && (
                    <button onClick={onDisable} style={{backgroundColor: '#5c2727'}}>{t.recipes.recipeDetails.deleteButton}</button>
                )}
                <button onClick={onClose}>{t.recipes.recipeDetails.closeButton}</button>
            </div>
            <div className='detailsContent'>
                {!details ? (
                    <p>{t.recipes.recipeDetails.loadingDetails}</p>
                ) : (recipeFields.map((field) => (
                    <div key={field.key} className='formFieldBox'>
                    <label>{field.label}</label>
                    <input type={field.type} step={field.step} value={details[field.key] ?? ''} onChange={(e) => onFieldChange(field.key, e.target.value)}/>
                    </div>)))}
            </div>
            <div className='detailsLastMod'>
                <label>{t.recipes.recipeDetails.modifiedBy}: {recipe.fname} {recipe.sname}</label>
                <label>{new Date(recipe.timestart).toLocaleString('pl-PL')}</label>
            </div>
        </div>
    )
}

export default RecipeDetailsPanel;
