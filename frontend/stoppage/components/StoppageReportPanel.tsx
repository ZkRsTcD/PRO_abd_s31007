import React from "react";
import { useLanguage } from "../../i18n/LanguageContext";
import { PieChart, Pie, Tooltip, Legend, BarChart, Bar, CartesianGrid, XAxis, YAxis } from "recharts";
import type { ReasonRaportItem } from "../typesStoppage";
import { formatSecondsToTime } from "../../shared/formatters";

interface StoppageReportPanelProps {
    reportData: ReasonRaportItem[];
}

const StoppageReportPanel: React.FC<StoppageReportPanelProps> = ({ 
    reportData, 
}) => {

    const { t } = useLanguage();

    console.log(reportData);

    const totalCount = reportData.reduce((acc, row) => acc + (Number(row.cnt) || 0), 0);
    const totalWaitSum = reportData.reduce((acc, row) => acc + (Number(row.totalWait) || 0), 0);

    const chartData = reportData.map((row, index) => {
        const COLORS = [
            "#2563eb",
            "#16a34a",
            "#d97706",
            "#dc2626",
            "#7c3aed",
            "#0891b2",
            "#db2777",
            "#4b5563",
            "#ad527d",
            "#65e485",
            "#f677ff",
            "#d9ff68",
        ];
        return {
            ...row, fill: COLORS[index % COLORS.length]
        };
    })

    return (
        <div className="StoppageReportPanel">
            {reportData.length === 0 || totalCount === 0 ? (
                <h2>{t.stoppage.reportPanel.noData}</h2>
            ) : (
                <div>
                    <div className="ReportTable">
                        <table>
                            <thead>
                                <tr>
                                    <th>{t.stoppage.stopReason}</th>
                                    <th>{t.stoppage.reportPanel.quantity}</th>
                                    <th>{t.stoppage.reportPanel.totalTime}</th>
                                </tr>
                            </thead>
                            <tbody>
                                {reportData.map(groupBy => {
                                    const cntPercent = ((groupBy.cnt/totalCount)*100).toFixed(1);
                                    const waitPercent = ((groupBy.totalWait/totalWaitSum)*100).toFixed(1);
                                    return (
                                        <tr key={groupBy.groupBy}>
                                            <td>{groupBy.groupBy}</td>
                                            <td>{groupBy.cnt} ({cntPercent}%)</td>
                                            <td>{groupBy.totalWait} ({waitPercent}%)</td>
                                        </tr>
                                    )
                                })}
                            </tbody>
                        </table>
                    </div>
                    <div className="Charts">
                        <table>
                            <thead>
                                <tr><td>{t.stoppage.reportPanel.quantity}</td></tr>
                            </thead>
                            <tbody>
                                <tr><td>
                                    <div className="PieQuantityChart">
                                        <PieChart 
                                            width={450} 
                                            height={440}
                                        >
                                            <Pie
                                                data={chartData}
                                                dataKey="cnt"
                                                nameKey="groupBy"
                                                cx="50%"
                                                cy="50%"
                                                innerRadius={60}
                                                outerRadius={155}
                                                paddingAngle={2}
                                            />
                                            <Tooltip
                                                wrapperStyle={{ maxHeight: 50, whiteSpace: "normal", zIndex: 20 }}
                                                contentStyle={{ maxHeight: 50, whiteSpace: "normal", fontSize: 13 }}
                                                formatter={(value, _name, props) => {
                                                    const reason = props?.payload?.groupBy ?? "Brak nazwy";
                                                    const num = Number(value) || 0;
                                                    const percent = totalCount > 0 ? ((num / totalCount) * 100).toFixed(1) : "0.0";
                                                    const wait = formatSecondsToTime(props?.payload?.totalWait ?? 0);
                                                    return [`${reason} — ${num} (${percent}%) | ${t.stoppage.reportPanel.totalTime}: ${wait}`];
                                                }} 
                                            />
                                            <Legend position="bottom" height={36} />
                                        </PieChart>
                                    </div>

                                    <div className="BarQuantityChart">
                                        <BarChart
                                            width={600}
                                            height={440}
                                            data={chartData}
                                            margin={{ top: 16, right: 24, left: 8, bottom: 24 }}
                                        >
                                            <CartesianGrid strokeDasharray="3 3"/>
                                            <XAxis 
                                                dataKey="groupBy"
                                                interval={0}
                                                angle={-15}
                                                textAnchor="end"
                                                height={60}
                                            />
                                            <YAxis allowDecimals={false}/>
                                            <Tooltip 
                                                wrapperStyle={{ maxHeight: 60, whiteSpace: "normal", zIndex: 20 }}
                                                contentStyle={{ maxHeight: 60, whiteSpace: "normal", fontSize: 13 }}
                                                formatter={(value, _name, props) => {
                                                    const reason = props?.payload?.groupBy ?? "Brak nazwy";
                                                    const num = Number(value) || 0;
                                                    const percent = totalCount > 0 ? ((num / totalCount) * 100).toFixed(1) : "0.0";
                                                    const wait = formatSecondsToTime(props?.payload?.totalWait ?? 0);
                                                    return [`${reason} — ${num} (${percent}%) | ${t.stoppage.reportPanel.totalTime}: ${wait}`];
                                                }} 
                                            />
                                            <Bar dataKey="cnt" name={t.stoppage.reportPanel.quantity} fill="#3b82f6" radius={[4, 4, 0, 0]}/>
                                        </BarChart>
                                    </div>
                                </td></tr>
                            </tbody>
                        </table>
                        <table>
                            <thead>
                                <tr><td>{t.stoppage.reportPanel.totalTime}</td></tr>
                            </thead>
                            <tbody>
                                <tr><td>
                                    <div className="PieTimeChart">
                                        <PieChart 
                                            width={450} 
                                            height={440}
                                        >
                                            <Pie
                                                data={chartData}
                                                dataKey="totalWait"
                                                nameKey="groupBy"
                                                cx="50%"
                                                cy="50%"
                                                innerRadius={60}
                                                outerRadius={155}
                                                paddingAngle={2}
                                            />
                                            <Tooltip
                                                wrapperStyle={{ maxHeight: 50, whiteSpace: "normal", zIndex: 20 }}
                                                contentStyle={{ maxHeight: 50, whiteSpace: "normal", fontSize: 13 }}
                                                formatter={(value, _name, props) => {
                                                    const reason = props?.payload?.groupBy ?? "Brak nazwy";
                                                    const num = Number(value) || 0;
                                                    const percent = totalCount > 0 ? ((num / totalCount) * 100).toFixed(1) : "0.0";
                                                    const wait = formatSecondsToTime(props?.payload?.totalWait ?? 0);
                                                    return [`${reason} — ${num} (${percent}%) | ${t.stoppage.reportPanel.totalTime}: ${wait}`];
                                                }} 
                                            />
                                            <Legend position="bottom" height={36} />
                                        </PieChart>
                                    </div>
                                    <div className="BarTimeChart">
                                        <BarChart
                                            width={600}
                                            height={440}
                                            data={chartData}
                                            margin={{ top: 16, right: 24, left: 8, bottom: 24 }}
                                        >
                                            <CartesianGrid strokeDasharray="3 3"/>
                                            <XAxis 
                                                dataKey="groupBy"
                                                interval={0}
                                                angle={-15}
                                                textAnchor="end"
                                                height={60}
                                            />
                                            <YAxis allowDecimals={false}/>
                                            <Tooltip 
                                                wrapperStyle={{ maxHeight: 60, whiteSpace: "normal", zIndex: 20 }}
                                                contentStyle={{ maxHeight: 60, whiteSpace: "normal", fontSize: 13 }}
                                                formatter={(value, _name, props) => {
                                                    const reason = props?.payload?.groupBy ?? "Brak nazwy";
                                                    const num = Number(value) || 0;
                                                    const percent = totalCount > 0 ? ((num / totalCount) * 100).toFixed(1) : "0.0";
                                                    const wait = formatSecondsToTime(props?.payload?.totalWait ?? 0);
                                                    return [`${reason} — ${num} (${percent}%) | ${t.stoppage.reportPanel.totalTime}: ${wait}`];
                                                }} 
                                            />
                                            <Bar dataKey="totalWait" name={t.stoppage.reportPanel.quantity} fill="#3b82f6" radius={[4, 4, 0, 0]}/>
                                        </BarChart>
                                    </div>
                                </td></tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            )}
        </div>
    )

}

export default StoppageReportPanel;