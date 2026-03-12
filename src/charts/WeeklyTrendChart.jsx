import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";

const WeeklyTrendChart = ({ data }) => (
  <ResponsiveContainer width="100%" height={280}>
    <LineChart data={data}>
      <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />
      <XAxis dataKey="date" tick={{ fontSize: 12 }} />
      <YAxis tick={{ fontSize: 12 }} />
      <Tooltip />
      <Line type="monotone" dataKey="productivity" stroke="#0ea5e9" strokeWidth={2.5} />
      <Line type="monotone" dataKey="completed" stroke="#16a34a" strokeWidth={2.5} />
    </LineChart>
  </ResponsiveContainer>
);

export default WeeklyTrendChart;
