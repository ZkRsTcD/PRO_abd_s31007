import React from "react";
import { useLanguage } from "../../i18n/LanguageContext";
import type { FilterListsData } from "../typesRecipe";

interface RecipeSearchFilterPanelProps {
    fromDate: Date|null;
    toDate: Date|null;
    searchedTerm: string;
    filteredMachine: string;
    filterLists: FilterListsData;
    setFromDate: (date: Date|null) => void;
    setToDate: (date: Date|null) => void;
    setFilteredMachine: (option: string) => void;
    setSearchedTerm: (term: string) => void;
    loadRecipes: () => void;
    formatDateToString: (date: Date|null) => string|undefined
}

const RecipeSearchFilterPanel: React.FC<RecipeSearchFilterPanelProps> = ({
    fromDate,
    toDate,
    searchedTerm,
    filteredMachine,
    filterLists,
    setFromDate,
    setToDate,
    setFilteredMachine,
    setSearchedTerm,
    loadRecipes,
    formatDateToString
}) => {

    const { t } = useLanguage();

    return (
        <div className="topPanel">
            <div className="datePanel">
                <input type="date" value={formatDateToString(fromDate)} onChange={(e) => setFromDate(e.target.valueAsDate)}/>
                <input type="date" value={formatDateToString(toDate)} onChange={(e) => setToDate(e.target.valueAsDate)}/>
            </div>
            <div className="FilterSelects">
                <select value={filteredMachine} onChange={(e) => setFilteredMachine(e.target.value)}>
                    <option value="">{t.common.allMachines}</option>
                    {filterLists.machines.map((m) => (
                        <option key={m} value={m}>
                            {m}
                        </option>
                    ))}
                </select>
            </div>
            <div className="searchPanel">
                <input type="text" placeholder={t.common.enterText} value={searchedTerm ?? ''} onChange={(e) => setSearchedTerm(e.target.value)}/>
            </div>
            <div className="confirmButton">
                <button onClick={loadRecipes}>{t.common.search}</button>
            </div>
        </div>
    )
}

export default RecipeSearchFilterPanel;
