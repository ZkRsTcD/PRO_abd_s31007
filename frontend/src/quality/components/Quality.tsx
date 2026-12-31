import React from "react";
import { useQuality } from "../useQuality";
import QualityTable from "./QualityTable";
import QualitySearchFilterPanel from "./QualitySearchFilterPanel";
import QualityDetailsPanel from "./QualityDetailsPanel"
import { useLanguage } from "../../i18n/LanguageContext";

const Quality: React.FC = () => {
    const {
        qualityInspections,
        loading,
        error,
        fromDate,
        toDate,
        filteredWorksNo,
        filteredPartNo,
        searchedTerm,
        filteredMachine,
        filterLists,
        pageSize,
        page,
        hasMore,
        openedDetailsId,
        qualityDetails,
        selectedInspection,
        setFromDate,
        setToDate,
        setFilteredWorksNo,
        setFilteredPartNo,
        setFilteredMachine,
        setSearchedTerm,
        loadQualityInspections,
        handlePagination,
        setPage,
        setPageSize,
        setOpenedDetailsId
    } = useQuality();

    const { t } = useLanguage();

    return (
        <div className="QualityInspections">
            <h1>
                {t.quality.header}
            </h1>
            <div className="SearchFilterQualityPanel">
                <QualitySearchFilterPanel 
                    fromDate={fromDate} 
                    toDate={toDate}
                    filteredWorksNo={filteredWorksNo} 
                    filteredPartNo={filteredPartNo}
                    filteredMachine={filteredMachine}
                    searchedTerm={searchedTerm}
                    filterLists={filterLists}
                    setFromDate={setFromDate}
                    setToDate={setToDate}
                    setFilteredWorksNo={setFilteredWorksNo}
                    setFilteredPartNo={setFilteredPartNo}
                    setFilteredMachine={setFilteredMachine}
                    setSearchedTerm={setSearchedTerm}
                    loadQualityInspections={() => {setPage(1); loadQualityInspections(0, pageSize)}}
                    />
            </div>
            <div className="PaginationPanel">
                <button name="GoBack" onClick={() => handlePagination(false)} disabled={page === 1 || loading}>{'<<'}</button>
                <select value={pageSize} onChange={(e) => { setPageSize(Number(e.target.value)); setPage(1); loadQualityInspections(0, Number(e.target.value))}}>
                    <option value={25}>25</option>
                    <option value={50}>50</option>
                    <option value={100}>100</option>
                    <option value={200}>200</option>
                    <option value={500}>500</option>
                </select>
                <button name="GoForward" onClick={() => handlePagination(true)} disabled={!hasMore || loading}>{'>>'}</button>
            </div>
            <div className="QualityList">
                {loading && <p>{t.common.loadingDataBase}</p>}
                {error && <p>{t.common.conError}: {error}</p>}
                {!loading && !error && (
                    <QualityTable qualityInspections={qualityInspections} setOpenedDetailsId={setOpenedDetailsId}/>
                )}
            </div>
            <div className="QualityDetailsContainer">
                {openedDetailsId !== null && qualityDetails && (
                    <QualityDetailsPanel inspection={selectedInspection} details={qualityDetails} setOpenedDetailsId={setOpenedDetailsId}/>
                )}
            </div>
        </div>
    )
}

export default Quality;