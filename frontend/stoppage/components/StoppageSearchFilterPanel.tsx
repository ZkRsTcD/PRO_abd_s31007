import React from "react";
import type { FilterListsData } from "../typesStoppage";
import { useLanguage } from "../../i18n/LanguageContext";
import { formatDateToString } from "../../shared/formatters";

interface StoppageSearchFilterPanelProps {
    fromDate: Date|null;
    toDate: Date|null;
    filteredWorksNo: string;
    filteredPartNo: string;
    filteredMachine: string;
    searchedTerm: string;
    filterLists: FilterListsData;
    isReportOn: boolean;
    setFromDate: (date: Date|null) => void;
    setToDate: (date: Date|null) => void;
    setFilteredWorksNo: (option: string) => void;
    setFilteredPartNo: (option: string) => void;
    setFilteredMachine: (option: string) => void;
    setSearchedTerm: (term: string) => void;
    loadStoppages: () => void;
    loadReport: () => void;
}

const StoppageSearchFilterPanel: React.FC<StoppageSearchFilterPanelProps> = ({
    fromDate,
    toDate,
    filteredWorksNo,
    filteredPartNo,
    filteredMachine,
    searchedTerm,
    filterLists,
    isReportOn,
    setFromDate,
    setToDate,
    setFilteredWorksNo,
    setFilteredPartNo,
    setFilteredMachine,
    setSearchedTerm,
    loadStoppages,
    loadReport
}) => {

    const { t } = useLanguage();

    return (
        <div className="topPanel">
            <div className="datePanel">
                <input type="date" value={formatDateToString(fromDate)} onChange={(e) => setFromDate(e.target.valueAsDate)}/>
                <input type="date" value={formatDateToString(toDate)} onChange={(e) => setToDate(e.target.valueAsDate)}/>
            </div>
            <div className="FilterSelects">
                <select value={filteredWorksNo} onChange={(e) => setFilteredWorksNo(e.target.value)}>
                    <option value="">{t.common.allWorksNo}</option>
                    {filterLists.worksNos.map((wo) => (
                        <option key={wo} value={wo}>
                            {wo}
                        </option>
                    ))}
                </select>
                <select value={filteredPartNo} onChange={(e) => setFilteredPartNo(e.target.value)}>
                    <option value="">{t.common.allPartNo}</option>
                    {filterLists.partNos.map((pn) => (
                        <option key={pn} value={pn}>
                            {pn}
                        </option>
                    ))}
                </select>
                <select value={filteredMachine} onChange={(e) => setFilteredMachine(e.target.value)}>
                    <option value="">{t.common.allMachines}</option>
                    {filterLists.machines.map((m) => (
                        <option key={m} value={m}>
                            {m}
                        </option>
                    ))}
                </select>
            </div>
            <div className="searchFilterPanel">
                <input type="text" placeholder={t.common.enterText} value={searchedTerm ?? ''} onChange={(e) => setSearchedTerm(e.target.value)}/>
            </div>
            <div className="confirmFilterButton">
                <button onClick={() => {
                    if(!isReportOn){
                        loadStoppages();
                    } else {
                        loadReport();
                    }
                }}>{t.common.search}</button>
            </div>
        </div>
    )

}

export default StoppageSearchFilterPanel;