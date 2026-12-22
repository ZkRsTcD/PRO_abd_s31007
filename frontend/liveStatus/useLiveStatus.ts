import { useCallback, useEffect, useState } from "react";
import { liveStatusApi } from "./liveStatusApi";
import type { LiveStatusPanelData, MachineStatus } from "./typesLiveStatus";

const OFFLINE_THRESHOLD_MS = 60000 * 10; //10 minutes

export function getMachineStatus(data: LiveStatusPanelData): {
    status: MachineStatus;
    howLongAgo: number;
} {
    if (!data.UpdatedAt) {
        return { status: 'OFFLINE', howLongAgo: Infinity };
    }

    const lastUpdateMs = new Date(data.UpdatedAt).getTime();
    const diffMs = Date.now() - lastUpdateMs;
    const minutesAgo = Math.floor(diffMs/60000);

    if (diffMs > OFFLINE_THRESHOLD_MS) {
        return {
            status: 'OFFLINE',
            howLongAgo: minutesAgo
        };
    }

    return {
        status: 'RUNNING',
        howLongAgo: minutesAgo
    }
    
}

export function useLiveStatus(enabled: boolean = true) {
    const [liveStatusData, setLiveStatusData] = useState<LiveStatusPanelData[]>([]);
    const [initialLoading, setInitialLoading] = useState<boolean>(true);
    const [error, setError] = useState<string|null>(null);

    const [lastSync, setLastSync] = useState<Date|null>(null);

    const [refreshIntervalMs] = useState<number>(5000);
    

    const loadData = useCallback(async (isBackground = false) => {

        if (isBackground && document.hidden) return;
        if (!isBackground) setInitialLoading(true);

        try {
            const data = await liveStatusApi.getLiveStatus();
            setLiveStatusData(data);
            setLastSync(new Date());
            setError(null);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Błąd połączenia');
        } finally {
            if (!isBackground) setInitialLoading(false);
        }
    }, [])


    useEffect(() => {
        if(!enabled) return;
        
        loadData();

        const intervalLoad = setInterval(() => {
            loadData(true);
        }, refreshIntervalMs)

        const handleVisibilityChange = () => {
            if (!document.hidden) {
                loadData(true);
            }
        }
        document.addEventListener('visibilitychange', handleVisibilityChange);

        return () => {
            clearInterval(intervalLoad);
            document.removeEventListener('visibilitychange', handleVisibilityChange);
        }
    }, [enabled, loadData, refreshIntervalMs])



    return {
        liveStatusData,
        initialLoading,
        error,
        lastSync
    }

}

