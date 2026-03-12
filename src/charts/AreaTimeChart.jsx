import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";

const AreaTimeChart = ({ data }) => (
  <ResponsiveContainer width="100%" height={280}>
    <BarChart data={data}>
      <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />
      <XAxis dataKey="areaName" tick={{ fontSize: 12 }} />
      <YAxis tick={{ fontSize: 12 }} />
      <Tooltip />
      <Bar dataKey="hours" radius={[8, 8, 0, 0]} fill="#0ea5e9" />
    </BarChart>
  </ResponsiveContainer>
);

export default AreaTimeChart;
