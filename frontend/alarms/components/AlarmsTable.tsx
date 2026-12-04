import React from "react";
import type { AlarmRaport } from "../typesAlarms";
import { useLanguage } from "../../i18n/LanguageContext";
//useLanguage

interface AlarmsTableProps {
    alarmReports: AlarmRaport[];
}

const AlarmsTable: React.FC<AlarmsTableProps> = ({ alarmReports }) => {

    const { t } = useLanguage()

    return (
        <table>
            <thead>
                <tr>
                    <th>{t.alarms.machine}</th>
                    <th>{t.alarms.date}</th>
                    <th>Operator</th>
                    <th>{t.alarms.description}</th>
                </tr>
            </thead>
            <tbody>
                {alarmReports.length === 0 ? (
                    <tr>
                        <td>{t.common.noResults}</td>
                    </tr>
                ) : (
                    alarmReports.map(alarmReport => (
                        <tr key={alarmReport.id}>
                            <td>{alarmReport.machine_code}</td>
                            <td>{new Date(alarmReport.timestart).toLocaleString('pl-PL')}</td>
                            <td>{alarmReport.fname} {alarmReport.sname}</td>
                            <td>{alarmReport.reason}</td>
                        </tr>
                    ))
                )}
            </tbody>
        </table>
    )

}

export default AlarmsTable;
