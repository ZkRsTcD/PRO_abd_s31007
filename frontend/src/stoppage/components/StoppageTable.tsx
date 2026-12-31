import React from "react";
import type { StoppageListItem } from "../typesStoppage";
import { useLanguage } from "../../i18n/LanguageContext";
import { formatSecondsToTime } from "../../shared/formatters";

interface StoppageTableProps {
    stoppages: StoppageListItem[];
}

const StoppageTable: React.FC<StoppageTableProps> = ({ stoppages }) => {
    const { t } = useLanguage();

    return (
        <table>
            <thead>
                <tr>
                    <th>{t.stoppage.machine}</th>
                    <th>{t.stoppage.date}</th>
                    <th>WORKS NO</th>
                    <th>PART NO</th>
                    <th>Operator</th>
                    <th>{t.stoppage.breakTime}</th>
                    <th>{t.stoppage.stopReason}</th>
                </tr>
            </thead>
            <tbody>
                {stoppages.length === 0 ? (
                    <tr>
                        <td>{t.common.noResults}</td>
                    </tr>
                ) : (
                    stoppages.map(stoppage => (
                        <tr key={stoppage.id}>
                            <td>{stoppage.machine_code}</td>
                            <td>{new Date(stoppage.timestart).toLocaleString('pl-PL')}</td>
                            <td>{stoppage.worksorder}</td>
                            <td>{stoppage.partnum}</td>
                            <td>{stoppage.fname} {stoppage.sname}</td>
                            <td>{formatSecondsToTime(stoppage.timewait)}</td>
                            <td>{stoppage.reason}</td>
                        </tr>
                    ))
                )}
            </tbody>
        </table>
    )
}

export default StoppageTable;