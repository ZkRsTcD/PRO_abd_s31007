import React from "react";
import { useStoppage } from "../useStoppage";
import StoppageTable from "./StoppageTable";
import StoppageSearchFilterPanel from "./StoppageSearchFilterPanel";
import StoppageReportPanel from "./StoppageReportPanel"
import { useLanguage } from "../../i18n/LanguageContext";

const Stoppage: React.FC = () => {
    const {
        stoppages,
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
        loadStoppages,
        handlePagination,
        setPage,
        setPageSize,
        setIsReportOn,
        setReportMode,
        loadReport
    } = useStoppage();

    const { t } = useLanguage();

    return (
        <div className="Stoppages">
            <h1>{t.stoppage.header}</h1>
            <button onClick={() => {
                if(!isReportOn){
                    loadReport();
                } else {
                    setPage(1);
                    loadStoppages(0, pageSize);
                }
                setIsReportOn((prev) => !prev); }}>{t.common.showReport}
            </button>
            <div className="SearchFilterStoppagePanel">
                <StoppageSearchFilterPanel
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
                    loadStoppages={() => {setPage(1); loadStoppages(0, pageSize)}}
                    loadReport={loadReport}
                />
            </div>
            {!isReportOn && (
                <div className="PaginationPanel">
                    <button name="GoBack" onClick={() => handlePagination(false)} disabled={page === 1 || loading}>{'<<'}</button>
                    <select value={pageSize} onChange={(e) => { setPageSize(Number(e.target.value)); setPage(1); loadStoppages(0, Number(e.target.value)) }}>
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
                        <StoppageTable stoppages={stoppages}/>
                    )}
                </div>
            )}
            {isReportOn && (
                <div className="ReportPanel">
                    <div className="ReportDataTypeButtons">
                        <table>
                            <thead>
                                <tr><td>{t.stoppage.reportPanel.groupBy}:</td></tr>
                            </thead>
                            <tbody>
                                <tr><td>
                                    <button 
                                        className={reportMode === "Reason" ? "EnabledModeButton" : "DisabledModeButton"} 
                                        onClick={() => {setReportMode("Reason"); loadReport("Reason")}}
                                        >{t.stoppage.reportPanel.reason}</button>
                                    <button 
                                        className={reportMode === "Operator" ? "EnabledModeButton" : "DisabledModeButton"} 
                                        onClick={() => {setReportMode("Operator"); loadReport("Operator")}}
                                        >Operator</button>
                                    <button 
                                        className={reportMode === "Machine" ? "EnabledModeButton" : "DisabledModeButton"} 
                                        onClick={() => {setReportMode("Machine"); loadReport("Machine")}}
                                        >{t.stoppage.reportPanel.machine}</button>
                                </td></tr>  
                            </tbody>
                        </table>
                    </div>
                    {loading && <p>{t.common.loadingDataBase}</p>}
                    {error && <p>{t.common.conError}: {error}</p>}
                    {!loading && !error && (
                        <StoppageReportPanel reportData={reportData} reportMode={reportMode}/>
                    )}
                </div>
            )}
        </div>
    )

}

export default Stoppage;