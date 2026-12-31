import React from "react";
import { useScrap } from "../useScrap";
import ScrapSearchFilterPanel from "./ScrapSearchFilterPanel"
import ScrapTable from "./ScrapTable"
import ScrapReportPanel from "./ScrapReportPanel"
import { useLanguage } from "../../i18n/LanguageContext"; 

const Scrap: React.FC = () => {
    const {
        scrap,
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
        isReportOn,
        reportData,
        reportMode,
        setFromDate,
        setToDate,
        setFilteredWorksNo,
        setFilteredPartNo,
        setFilteredMachine,
        setSearchedTerm,
        loadScrap,
        handlePagination,
        setPage,
        setPageSize,
        setIsReportOn,
        setReportMode,
        loadReport
    } = useScrap();

    const { t } = useLanguage();

    return (
        <div className="Scrap">
            <h1>{t.scrap.header}</h1>
            <button onClick={() => {
                if(!isReportOn){
                    loadReport();
                } else {
                    setPage(1);
                    loadScrap(0, pageSize);
                }
                setIsReportOn((prev) => !prev); }}>{t.common.showReport}
            </button>
            <div className="SearchFilterStoppagePanel">
                <ScrapSearchFilterPanel 
                    fromDate={fromDate} 
                    toDate={toDate}
                    filteredWorksNo={filteredWorksNo} 
                    filteredPartNo={filteredPartNo}
                    filteredMachine={filteredMachine}
                    searchedTerm={searchedTerm}
                    filterLists={filterLists}
                    isReportOn={isReportOn}
                    setFromDate={setFromDate}
                    setToDate={setToDate}
                    setFilteredWorksNo={setFilteredWorksNo}
                    setFilteredPartNo={setFilteredPartNo}
                    setFilteredMachine={setFilteredMachine}
                    setSearchedTerm={setSearchedTerm}
                    loadScrap={() => {setPage(1); loadScrap(0, pageSize)}}
                    loadReport={loadReport}
                />
            </div>
            {!isReportOn && (
                <div className="PaginationPanel">
                    <button name="GoBack" onClick={() => handlePagination(false)} disabled={page === 1 || loading}>{'<<'}</button>
                    <select value={pageSize} onChange={(e) => { setPageSize(Number(e.target.value)); setPage(1); loadScrap(0, Number(e.target.value)) }}>
                        <option value={25}>25</option>
                        <option value={50}>50</option>
                        <option value={100}>100</option>
                        <option value={200}>200</option>
                        <option value={500}>500</option>
                    </select>
                    <button name="GoForward" onClick={() => handlePagination(true)} disabled={!hasMore || loading}>{'>>'}</button>
                </div>
            )}
            {!isReportOn && (
                <div className="StoppageList">
                    {loading && <p>{t.common.loadingDataBase}</p>}
                    {error && <p>{t.common.conError}: {error}</p>}
                    {!loading && !error && (
                        <ScrapTable scrap={scrap}/>
                    )}
                </div>
            )}
            {isReportOn && (
                <div className="ReportPanel">
                    <div className="ReportDataTypeButtons">
                        <table>
                            <thead>
                                <tr><td>{t.scrap.reportPanel.groupBy}:</td></tr>
                            </thead>
                            <tbody>
                                <tr><td>
                                    <button 
                                        className={reportMode === "Reason" ? "EnabledModeButton" : "DisabledModeButton"} 
                                        onClick={() => {setReportMode("Reason"); loadReport("Reason")}}
                                        >{t.scrap.reportPanel.reason}</button>
                                    <button 
                                        className={reportMode === "Operator" ? "EnabledModeButton" : "DisabledModeButton"} 
                                        onClick={() => {setReportMode("Operator"); loadReport("Operator")}}
                                        >Operator</button>
                                    <button 
                                        className={reportMode === "Machine" ? "EnabledModeButton" : "DisabledModeButton"} 
                                        onClick={() => {setReportMode("Machine"); loadReport("Machine")}}
                                        >{t.scrap.reportPanel.machine}</button>
                                </td></tr>  
                            </tbody>
                        </table>
                    </div>
                    {loading && <p>{t.common.loadingDataBase}</p>}
                    {error && <p>{t.common.conError}: {error}</p>}
                    {!loading && !error && (
                        <ScrapReportPanel reportData={reportData} reportMode={reportMode}/>
                    )}
                </div>
            )}
        </div>
    )

}

export default Scrap;