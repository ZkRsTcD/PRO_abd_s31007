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
            <label>TEST</label>

            <button onClick={() => setOpenedDetailsId(null)}>{t.quality.closeButton}</button>
        </div>
    )

}

export default QualityDetailsPanel;