import { PolarAngleAxis, PolarGrid, PolarRadiusAxis, Radar, RadarChart, ResponsiveContainer } from "recharts";

const BalanceRadarChart = ({ data }) => (
  <ResponsiveContainer width="100%" height={320}>
    <RadarChart data={data}>
      <PolarGrid />
      <PolarAngleAxis dataKey="areaName" tick={{ fontSize: 12 }} />
      <PolarRadiusAxis domain={[0, 100]} tick={{ fontSize: 11 }} />
      <Radar dataKey="score" stroke="#6366f1" fill="#6366f1" fillOpacity={0.3} />
    </RadarChart>
  </ResponsiveContainer>
);

export default BalanceRadarChart;
