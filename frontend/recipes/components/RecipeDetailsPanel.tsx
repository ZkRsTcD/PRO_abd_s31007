import React from "react";
import type { Recipe, RecipeDetails } from '../types'
import { recipeFields } from '../recipeFieldsConfig'
import { useLanguage } from "../../i18n/LanguageContext";

interface RecipeDetailsPanelProps {
    recipe: Recipe;
    details: RecipeDetails | null;
    onFieldChange: (key: keyof RecipeDetails, value: string) => void;
    onSave: () => void;
    onDuplicate: () => void;
    onDelete: () => void;
    onClose: () => void;
}

const RecipeDetailsPanel: React.FC<RecipeDetailsPanelProps> = ({
    recipe,
    details,
    onFieldChange,
    onSave,
    onDuplicate,
    onDelete,
    onClose
}) => {

    const { t } = useLanguage();

    return (
        <div className='recipeDetails'>
            <div className='detailsHeader'>
                <label>ID: {recipe.id}</label>
                <label>{recipe.machine_code}</label>
                <label>{recipe.name}</label>
                <button onClick={onSave} style={{backgroundColor: '#295338'}}>{t.recipes.recipeDetails.updateButton}</button>

                {/* WAY OF INSERTING NEW RECIPE PROBABLY TO BE CHANGED */}
                <button onClick={onDuplicate} style={{backgroundColor: '#293f53'}}>{t.recipes.recipeDetails.duplicateButton}</button>

                <button onClick={onDelete} style={{backgroundColor: '#5c2727'}}>{t.recipes.recipeDetails.deleteButton}</button>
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
