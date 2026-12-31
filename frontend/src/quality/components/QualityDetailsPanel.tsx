import React from "react";
import type { QualityDetails, QualityListItem } from '../typesQuality'
import { useLanguage } from "../../i18n/LanguageContext";

interface QualityDetailsPanelProps {
    inspection: QualityListItem|null;
    details: QualityDetails;
    setOpenedDetailsId: (recipeId: number | null) => void;
}

const QualityDetailsPanel: React.FC<QualityDetailsPanelProps> = ({
    inspection,
    details,
    setOpenedDetailsId
}) => {

    const { t } = useLanguage();
    
    return (
        <div className="QualityDetails">
            <div className="DetailsHeader">
                <label>{inspection?.worksorder}</label>
                <label>{inspection?.partnum}</label>
                <label>{details.fname} {details.sname}</label>
                <button onClick={() => setOpenedDetailsId(null)}>{t.quality.closeButton}</button>
            </div>
            <div className="DetailsContent">
                <table>
                    <thead>
                        <tr>
                            <th>c_length</th>
                            <th>c_diamet</th>
                            <th>n_brittle</th>
                            <th>n_fibrous</th>
                            <th>g_cut</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr >
                            <th className={details.c_length ? "StatusOk" : "StatusNotOk"}>{details.c_length ? "OK" : "NOT OK"}</th>
                            <th className={details.c_diamet ? "StatusOk" : "StatusNotOk"}>{details.c_diamet ? "OK" : "NOT OK"}</th>
                            <th className={details.n_brittle ? "StatusOk" : "StatusNotOk"}>{details.n_brittle ? "OK" : "NOT OK"}</th>
                            <th className={details.n_fibrous ? "StatusOk" : "StatusNotOk"}>{details.n_fibrous ? "OK" : "NOT OK"}</th>
                            <th className={details.g_cut ? "StatusOk" : "StatusNotOk"}>{details.g_cut ? "OK" : "NOT OK"}</th>
                        </tr>
                    </tbody>
                </table>
            </div>


        </div>
    )

}

export default QualityDetailsPanel;