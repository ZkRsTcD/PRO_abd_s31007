import React from "react";
import type { QualityListItem } from "../typesQuality";
import { useLanguage } from "../../i18n/LanguageContext";

interface QualityTableProps {
    qualityInspections: QualityListItem[];
    setOpenedDetailsId: (qualityId: number) => void;
}

const QualityTable: React.FC<QualityTableProps> = ({ qualityInspections, setOpenedDetailsId }) => {

    const { t } = useLanguage()

    return (
        <table>
            <thead>
                <tr>
                    <th>{t.quality.machine}</th>
                    <th>{t.quality.date}</th>
                    <th>WORKS NO</th>
                    <th>PART NO</th>
                    <th>{t.quality.qty}</th>
                    <th>Operator</th>
                    <th>{t.quality.weight}</th>
                    <th>{t.quality.diameter}</th>
                    <th>IS OK?</th>
                    <th>SUPERVISOR</th>
                </tr>
            </thead>
            <tbody>
                {qualityInspections.length === 0 ? (
                    <tr>
                        <td>{t.common.noResults}</td>
                    </tr>
                ) : (
                    qualityInspections.map(inspection => (
                        <tr key={inspection.id}>
                            <td>{inspection.machine_code}</td>
                            <td>{new Date(inspection.timestart).toLocaleString('pl-PL')}</td>
                            <td>{inspection.worksorder}</td>
                            <td>{inspection.partnum}</td>
                            <td>{inspection.quantity}</td>
                            <td>{inspection.fname} {inspection.sname}</td>
                            <td>{inspection.weight}</td>
                            <td>{inspection.diameter}</td>
                            <td>{inspection.isOk ? "OK" : (<button onClick={() => setOpenedDetailsId(inspection.id)}>{t.quality.detailsButton}</button>)}</td>
                            <td>{inspection.supervisor_fname} {inspection.supervisor_sname}</td>
                        </tr>
                    ))
                )}
            </tbody>
        </table>
    )

}

export default QualityTable;