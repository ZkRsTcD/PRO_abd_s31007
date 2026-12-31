import React from "react";
import type { ScrapListItem } from "../typesScrap";
import { useLanguage } from "../../i18n/LanguageContext";

interface ScrapTableProps {
    scrap: ScrapListItem[];
}

const ScrapTable: React.FC<ScrapTableProps> = ({ scrap }) => {
    const { t } = useLanguage();
    
    return (
        <table>
            <thead>
                <tr>
                    <th>{t.scrap.machine}</th>
                    <th>{t.scrap.date}</th>
                    <th>WORKS NO</th>
                    <th>PART NO</th>
                    <th>Operator</th>
                    <th>{t.scrap.numberOfProduced}</th>
                    <th>{t.scrap.numberOfScrap}</th>
                    <th>{t.scrap.scrapReason}</th>
                </tr>
            </thead>
            <tbody>
                {scrap.length === 0 ? (
                    <tr>
                        <td>{t.common.noResults}</td>
                    </tr>
                ) : (
                    scrap.map(scrapRow => (
                        <tr key={scrapRow.id}>
                            <td>{scrapRow.machine_code}</td>
                            <td>{new Date(scrapRow.timestart).toLocaleString('pl-PL')}</td>
                            <td>{scrapRow.worksorder}</td>
                            <td>{scrapRow.partnum}</td>
                            <td>{scrapRow.fname} {scrapRow.sname}</td>
                            <td>{scrapRow.numberOfProduced}</td>
                            <td>{scrapRow.numberOfScrap}</td>
                            <td>{scrapRow.reason}</td>
                        </tr>
                    ))
                )}
            </tbody>
        </table>
    )
}

export default ScrapTable;