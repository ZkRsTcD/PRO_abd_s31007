import React from "react";
import type { LiveStatusPanelData } from '../typesLiveStatus';
import { getMachineStatus } from "../useLiveStatus";

interface LiveStatusPanelProps {
    panelData: LiveStatusPanelData;
}

const LiveStatusPanel: React.FC<LiveStatusPanelProps> = ({
    panelData,
}) => {

    const { status, howLongAgo } = getMachineStatus(panelData);

    return (
        <div className={`LiveStatusPanel-${status}`}>
            <div className="TopArea">
                <div className="MachineLabel">
                    <strong>{panelData.machine_code}</strong>
                </div>
                <div className="NotificationTopPanel">
                    <div className={panelData.iAlarm ? "AlarmDiv" : ""}>{panelData.iAlarm && <label>!</label>}</div>
                    <div className={panelData.iTemp ? "TempDiv" : ""}>{panelData.iTemp && <label>Temp</label>}</div>
                    <div className={panelData.iData ? "DataDiv" : ""}>{panelData.iData && <label>Data</label>}</div>
                    <div className={panelData.iQi ? "QiDiv" : ""}>{panelData.iQi && <label>Qi</label>}</div>
                    <div className={panelData.iWork ? "WorkDiv" : ""}>{panelData.iWork && <label>Work</label>}</div>
                    
                </div>
            </div>
            <div className="BottomArea">
                <div className="StopTimeArea">
                    {panelData.stopTime}
                </div>
                <div className="FiltersLeftArea">
                    <label>Filters left: {panelData.qtyLeft}</label>
                </div>
                <div className="TimeArea">
                    <table>
                        <thead><tr><td><label>Cycle time:</label></td></tr></thead>
                        <tbody><tr><td><label>{panelData.cycleTime}</label></td></tr></tbody>
                    </table>
                    <table>
                        <thead><tr><td><label>Time left:</label></td></tr></thead>
                        <tbody><tr><td><label>{panelData.timeLeft}</label></td></tr></tbody>
                    </table>
                </div>
                <div className="WorksPartRecipeArea">
                    <table>
                        <tbody><tr><td><label>Works order:</label></td></tr></tbody>
                        <tbody><tr><td><label>{panelData.worksOrder}</label></td></tr></tbody>
                    </table>
                    <table>
                        <tbody><tr><td><label>Part number:</label></td></tr></tbody>
                        <tbody><tr><td><label>{panelData.partNumber}</label></td></tr></tbody>
                    </table>
                    <table>
                        <tbody><tr><td><label>Recipe:</label></td></tr></tbody>
                        <tbody><tr><td><label>{panelData.recipe}</label></td></tr></tbody>
                    </table>
                </div>
                <div className="OperatorArea">
                    <label>Operator:</label>
                    <label>{panelData.operator}</label>
                </div>
                <div className="EfficiencyArea">
                    <label>Eff. {panelData.efficiency}</label>
                </div>
            </div>
            <label>Minutes from last update: {howLongAgo}</label>
        </div>
    )
}

export default LiveStatusPanel;

