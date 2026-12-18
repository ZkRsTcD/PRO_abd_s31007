import { useCallback, useEffect, useState } from "react";
import { stoppageApi } from "./stoppageApi";
import type { StoppageListItem, FilterListsData, ReasonRaportItem, ReportMode } from "./typesStoppage";
import { formatDateToString } from "../shared/formatters";

export function useStoppage() {
    const [stoppages, setStoppages] = useState<StoppageListItem[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string|null>(null);

    const [filterLists, setFilterLists] = useState<FilterListsData>({
        worksNos: [],
        partNos: [],
        machines: []
    });

    const [fromDate, setFromDate] = useState<Date|null>(() => {const yesterday = new Date(); yesterday.setDate(yesterday.getDate() - 7); return yesterday});
    const [toDate, setToDate] = useState<Date|null>(new Date());
    const [filteredWorksNo, setFilteredWorksNo] = useState<string>("");
    const [filteredPartNo, setFilteredPartNo] = useState<string>("");
    const [filteredMachine, setFilteredMachine] = useState<string>("");
    const [searchedTerm, setSearchedTerm] = useState<string>("");

    const [pageSize, setPageSize] = useState<number>(50);
    const [page, setPage] = useState<number>(1);
    const [hasMore, setHasMore] = useState<boolean>(true);

    const [isReportOn, setIsReportOn] = useState<boolean>(false);
    const [reportData, setReportData] = useState<ReasonRaportItem[]>([]);

    const [reportMode, setReportMode] = useState<ReportMode>("Reason");


    const loadStoppages = useCallback(async (customOffset?: number, customLimit?: number) => {
        setLoading(true);
        try{
            const currentOffset = customOffset !== undefined ? customOffset : (page - 1) * pageSize;
            
            const limitToUse = customLimit !== undefined ? customLimit : pageSize;

            const data = await stoppageApi.getFilteredStoppage({
                fromDate: formatDateToString(fromDate),
                toDate: formatDateToString(toDate),
                search: searchedTerm ? searchedTerm : undefined,
                worksNo: filteredWorksNo ? filteredWorksNo : undefined,
                partNo: filteredPartNo ? filteredPartNo : undefined,
                machine: filteredMachine ? filteredMachine : undefined,
                offset: currentOffset,
                limit: limitToUse + 1
            })
            if (data.length > limitToUse) {
                setHasMore(true);
                setStoppages(data.slice(0, limitToUse));
            }else {
                setHasMore(false);
                setStoppages(data)
            }
            setError(null);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Błąd pobierania danych');
        } finally {
            setLoading(false);
        }
    }, [fromDate, toDate, searchedTerm, filteredWorksNo, filteredPartNo, filteredMachine, page, pageSize]);

    const getDataForFilters = useCallback(async () => {
        try{
            const data = await stoppageApi.getFilterListsData();
            setFilterLists(data);
        } catch (err) {
            console.error("Nie udało się pobrać danych do pól filtrujących", err);
        }
    }, []);

    const handlePagination = async (forward: boolean) => {
        const newPage = forward ? page + 1 : Math.max(page - 1, 1);
        if (!forward && page === 1) return;
        setPage(newPage);
        const offset = (newPage - 1) * pageSize;
        await loadStoppages(offset);
    };

    const loadReport = useCallback(async (customMode?: ReportMode) => {

        const currentMode = customMode !== undefined ? customMode : reportMode;

        setLoading(true);
        try{
            const data = await stoppageApi.getReasonsReport({
                fromDate: formatDateToString(fromDate),
                toDate: formatDateToString(toDate),
                search: searchedTerm ? searchedTerm : undefined,
                worksNo: filteredWorksNo ? filteredWorksNo : undefined,
                partNo: filteredPartNo ? filteredPartNo : undefined,
                machine: filteredMachine ? filteredMachine : undefined,
                mode: currentMode
            })
            setReportData(data);
            setError(null);
            //console.log(data);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Błąd pobierania danych');
        } finally {
            setLoading(false);
        }
    }, [fromDate, toDate, searchedTerm, filteredWorksNo, filteredPartNo, filteredMachine, reportMode]);

    useEffect(() => {
        loadStoppages();
        getDataForFilters();
    }, []);

    return {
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
    }

}