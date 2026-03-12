import Card from "../common/Card";

const KpiCard = ({ label, value, hint, accent = "from-slate-500 to-slate-700" }) => (
  <Card className="relative overflow-hidden">
    <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${accent}`} />
    <p className="muted uppercase tracking-wide">{label}</p>
    <p className="mt-2 font-display text-3xl font-semibold text-slate-900 dark:text-slate-50">{value}</p>
    {hint ? <p className="muted mt-2">{hint}</p> : null}
  </Card>
);

export default KpiCard;
