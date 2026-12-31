import React from "react";
import type { ProductionBatch } from "../typesProduction";
import { useLanguage } from "../../i18n/LanguageContext";

interface ProductionTableProps {
    batches: ProductionBatch[];
    formatSecondsToTime: (totalSeconds: number | null | undefined) => string;
}


const ProductionTable: React.FC<ProductionTableProps> = ({ batches, formatSecondsToTime }) => {
    
    const { t } = useLanguage()
    
    return (
        <table>
            <thead>
                <tr>
                    <th>{t.production.machine}</th>
                    <th>{t.production.date}</th>
                    <th>WORKS NO</th>
                    <th>PART NO</th>
                    <th>{t.production.recipe}</th>
                    <th>{t.production.qty}</th>
                    <th>Operator</th>
                    <th>{t.production.workTime}</th>
                    <th>{t.production.breakTime}</th>
                    {/* <th>STOP</th> */}
                </tr>
            </thead>
            <tbody>
                {batches.length === 0 ? (
                    <tr>
                        <td>{t.common.noResults}</td>
                    </tr>
                ) : (
                    batches.map(batch => (
                        <tr key={batch.id}>
                            <td>{batch.machine_code}</td>
                            <td>{new Date(batch.timestart).toLocaleString('pl-PL')}</td>
                            <td>{batch.worksorder}</td>
                            <td>{batch.partnum}</td>
                            <td>{batch.name}</td>
                            <td>{batch.quantity}</td>
                            <td>{batch.fname} {batch.sname}</td>
                            <td>{formatSecondsToTime(batch.timework)}</td>
                            <td>{formatSecondsToTime(batch.timewait)}</td>
                            {/* <td>{batch.reason}</td> */}
                        </tr>
                    ))
                )}
            </tbody>
        </table>
    )

}

export default ProductionTable;
