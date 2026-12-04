import { useCallback, useEffect, useState } from "react";
import { qualityApi } from "./qualityApi";
import { type QualityListItem, type FilterListsData, type QualityDetails } from "./typesQuality";
import { formatDateToString } from "../shared/formatters";

export function useQuality() {
    const [qualityInspections, setQualityInspections] = useState<QualityListItem[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string|null>(null);

    const [filterLists, setFilterLists] = useState<FilterListsData>({
        worksNos: [],
        partNos: [],
        machines: []
    });

    const [fromDate, setFromDate] = useState<Date|null>(new Date(2000, 0, 1));
    const [toDate, setToDate] = useState<Date|null>(new Date());
    const [filteredWorksNo, setFilteredWorksNo] = useState<string>("");
    const [filteredPartNo, setFilteredPartNo] = useState<string>("");
    const [filteredMachine, setFilteredMachine] = useState<string>("");
    const [searchedTerm, setSearchedTerm] = useState<string>("");

    const [pageSize, setPageSize] = useState<number>(50);
    const [page, setPage] = useState<number>(1);
    const [hasMore, setHasMore] = useState<boolean>(true);

    const [openedDetailsId, setOpenedDetailsId] = useState<number|null>(null);
    const [qualityDetails, setQualityDetails] = useState<QualityDetails|null>(null);
    const selectedInspection = qualityInspections.find(q => q.id === openedDetailsId) ?? null;


    const loadQualityInspections = useCallback(async (customOffset?: number, customLimit?: number) => {
        setLoading(true);
        try{
            const currentOffset = customOffset !== undefined ? customOffset : (page - 1) * pageSize;
            
            const limitToUse = customLimit !== undefined ? customLimit : pageSize;

            const data = await qualityApi.getFilteredQuality({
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
                setQualityInspections(data.slice(0, limitToUse));
            }else {
                setHasMore(false);
                setQualityInspections(data)
            }
            setError(null);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Błąd pobierania danych');
        } finally {
            setLoading(false);
        }
    }, [fromDate, toDate, searchedTerm, filteredWorksNo, filteredPartNo, filteredMachine, page, pageSize]);

    const getDataForFilters = useCallback(async () => {
        try {
            const data = await qualityApi.getFilterListsData();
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
        await loadQualityInspections(offset);
    };

    useEffect(() => {
        loadQualityInspections();
        getDataForFilters();
    }, []);
    
    useEffect(() => {
        if (openedDetailsId === null) {
            setQualityDetails(null);
            return;
        } else {
            qualityApi.getDetails(openedDetailsId).then(setQualityDetails).catch((err) => console.error("Nie udało się pobrać danych", err));
        }
    }, [openedDetailsId])

    return {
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
    }

}