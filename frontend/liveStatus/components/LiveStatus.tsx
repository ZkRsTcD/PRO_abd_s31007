import React from "react";
import { useLiveStatus } from '../useLiveStatus'
import LiveStatusPanel from './LiveStatusPanel'
import { useLanguage } from "../../i18n/LanguageContext";
import { formatDateToString } from "../../shared/formatters";

const LiveStatus: React.FC = () => {
    const {
        liveStatusData,
        initialLoading,
        error,
        lastSync
    } = useLiveStatus();

    const { t } = useLanguage();

    return (
        <div className="LiveStatusList">
            <h1>{t.liveStatus.header}</h1>
            <h2>{t.liveStatus.lastUpdate}: {lastSync?.toLocaleTimeString()}</h2>
            {initialLoading && <p>{t.common.loadingDataBase}</p>}
            {error && <p>{t.common.conError}: {error}</p>}
            {!initialLoading && !error && (
                <div className="LiveStatusGrid">
                    {liveStatusData.map((panel) => (
                        <LiveStatusPanel panelData={panel} />
                    ))}
                </div>
            )}
        </div>
    )
}

export default LiveStatus;

