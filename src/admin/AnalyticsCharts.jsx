import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Legend,
  LabelList,
} from "recharts";
import { CHART_COLORS } from "../data/analytics";
import { PALETTE } from "../data/palette";

const tooltipStyle = {
  background: "var(--color-surface)",
  border: "1px solid var(--color-ocean-border)",
  fontSize: 12,
  color: PALETTE.deepOcean,
  boxShadow: "0 8px 24px rgba(8,47,73,0.12)",
};

export function ChartCard({ title, sub, action, children, className = "" }) {
  return (
    <div className={`content-card analytics-chart-card ${className}`}>
      <div className="card-heading analytics-chart-heading">
        <div>
          <h3>{title}</h3>
          {sub ? <p>{sub}</p> : null}
        </div>
        {action || null}
      </div>
      {children}
    </div>
  );
}

export function EmptyChart({ label }) {
  return <div className="chart-empty">{label}</div>;
}

function DonutTooltip({ active, payload }) {
  if (!active || !payload?.length) return null;
  const item = payload[0];
  return (
    <div className="chart-tooltip">
      <strong>{item.name}</strong>
      <span>{item.value}</span>
    </div>
  );
}

export function DonutChart({ data, centerValue, centerLabel, emptyLabel, height = 230 }) {
  const total = data.reduce((s, d) => s + d.value, 0);
  if (!total) return <EmptyChart label={emptyLabel} />;
  return (
    <div>
      <div className="donut-wrap" style={{ height }}>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Tooltip content={<DonutTooltip />} contentStyle={tooltipStyle} />
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              innerRadius="62%"
              outerRadius="88%"
              paddingAngle={2}
              stroke={PALETTE.cloud}
              strokeWidth={2}
            >
              {data.map((entry, i) => (
                <Cell key={entry.name} fill={entry.color || CHART_COLORS[i % CHART_COLORS.length]} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        <div className="donut-center">
          <strong>{centerValue ?? total}</strong>
          {centerLabel ? <span>{centerLabel}</span> : null}
        </div>
      </div>
      <ul className="chart-legend">
        {data.map((entry, i) => (
          <li key={entry.name}>
            <span className="legend-dot" style={{ background: entry.color || CHART_COLORS[i % CHART_COLORS.length] }} />
            <span className="legend-name">{entry.name}</span>
            <strong>{entry.value}</strong>
            <span className="legend-pct">{Math.round((entry.value / total) * 100)}%</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function CategoryItemsBar({ data, labelOf, emptyLabel, height = 260 }) {
  if (!data.length) return <EmptyChart label={emptyLabel} />;
  const rows = data.map((d) => ({
    name: labelOf ? labelOf(d.category) : d.category,
    items: d.items,
    products: d.products,
    fill: d.color,
  }));
  return (
    <div style={{ height }}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={rows} layout="vertical" margin={{ top: 4, right: 36, bottom: 4, left: 8 }} barCategoryGap="22%">
          <CartesianGrid horizontal={false} stroke="var(--color-ocean-border)" />
          <XAxis type="number" allowDecimals={false} tick={{ fill: "var(--color-ocean-muted)", fontSize: 11 }} axisLine={false} tickLine={false} />
          <YAxis type="category" dataKey="name" width={118} tick={{ fill: PALETTE.deepOcean, fontSize: 11 }} axisLine={false} tickLine={false} />
          <Tooltip contentStyle={tooltipStyle} cursor={{ fill: "var(--color-ocean-soft)" }} formatter={(value, name) => [value, name]} />
          <Bar dataKey="items" radius={[0, 6, 6, 0]} maxBarSize={26}>
            {rows.map((r) => (
              <Cell key={r.name} fill={r.fill} />
            ))}
            <LabelList dataKey="items" position="right" fill="var(--color-ocean-muted)" fontSize={11} fontWeight={600} />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function TimelineBarChart({ data, labels, emptyLabel, height = 260 }) {
  const hasData = data.some((d) => d.artisans + d.products + d.items + d.requests > 0);
  if (!hasData) return <EmptyChart label={emptyLabel} />;
  return (
    <div style={{ height }}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 12, right: 10, bottom: 4, left: -12 }} barCategoryGap="28%">
          <CartesianGrid vertical={false} stroke="var(--color-ocean-border)" />
          <XAxis dataKey="label" tick={{ fill: "var(--color-ocean-muted)", fontSize: 11 }} axisLine={false} tickLine={false} />
          <YAxis allowDecimals={false} tick={{ fill: "var(--color-ocean-muted)", fontSize: 11 }} axisLine={false} tickLine={false} />
          <Tooltip contentStyle={tooltipStyle} cursor={{ fill: "var(--color-ocean-soft)" }} />
          <Legend wrapperStyle={{ fontSize: 12, paddingTop: 8 }} iconType="circle" iconSize={9} />
          <Bar dataKey="artisans" name={labels.artisans} fill={PALETTE.deepOcean} radius={[5, 5, 0, 0]} maxBarSize={22} />
          <Bar dataKey="products" name={labels.products} fill={PALETTE.teal} radius={[5, 5, 0, 0]} maxBarSize={22} />
          <Bar dataKey="items" name={labels.items} fill={PALETTE.aqua} radius={[5, 5, 0, 0]} maxBarSize={22} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function HorizontalBar({
  data,
  dataKey = "items",
  height = 260,
  emptyLabel,
  color = PALETTE.teal,
  nameOf = (d) => d.name,
  subOf = null,
}) {
  if (!data.length) return <EmptyChart label={emptyLabel} />;
  const rows = data.map((d, i) => ({
    name: nameOf(d),
    sub: subOf ? subOf(d) : "",
    value: d[dataKey],
    fill: d.color || CHART_COLORS[i % CHART_COLORS.length] || color,
  }));
  return (
    <div style={{ height }}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={rows} layout="vertical" margin={{ top: 4, right: 36, bottom: 4, left: 8 }} barCategoryGap="22%">
          <CartesianGrid horizontal={false} stroke="var(--color-ocean-border)" />
          <XAxis type="number" allowDecimals={false} tick={{ fill: "var(--color-ocean-muted)", fontSize: 11 }} axisLine={false} tickLine={false} />
          <YAxis type="category" dataKey="name" width={150} tick={{ fill: PALETTE.deepOcean, fontSize: 11 }} axisLine={false} tickLine={false} />
          <Tooltip contentStyle={tooltipStyle} cursor={{ fill: "var(--color-ocean-soft)" }} />
          <Bar dataKey="value" radius={[0, 6, 6, 0]} maxBarSize={24}>
            {rows.map((r) => (
              <Cell key={r.name} fill={r.fill} />
            ))}
            <LabelList dataKey="value" position="right" fill="var(--color-ocean-muted)" fontSize={11} fontWeight={600} />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function RequestStackedBar({ data, labels, emptyLabel, height = 260 }) {
  if (!data.length) return <EmptyChart label={emptyLabel} />;
  return (
    <div style={{ height }}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 12, right: 10, bottom: 4, left: -12 }} barCategoryGap="30%">
          <CartesianGrid vertical={false} stroke="var(--color-ocean-border)" />
          <XAxis dataKey="type" tick={{ fill: PALETTE.deepOcean, fontSize: 11 }} axisLine={false} tickLine={false} interval={0} />
          <YAxis allowDecimals={false} tick={{ fill: "var(--color-ocean-muted)", fontSize: 11 }} axisLine={false} tickLine={false} />
          <Tooltip contentStyle={tooltipStyle} cursor={{ fill: "var(--color-ocean-soft)" }} />
          <Legend wrapperStyle={{ fontSize: 12, paddingTop: 8 }} iconType="circle" iconSize={9} />
          <Bar dataKey="Approved" name={labels.Approved} stackId="req" fill={PALETTE.deepOcean} maxBarSize={44} />
          <Bar dataKey="Pending" name={labels.Pending} stackId="req" fill={PALETTE.sky} maxBarSize={44} />
          <Bar dataKey="Rejected" name={labels.Rejected} stackId="req" fill={PALETTE.danger} radius={[5, 5, 0, 0]} maxBarSize={44} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function SingleBar({ data, emptyLabel, height = 240 }) {
  if (!data.length) return <EmptyChart label={emptyLabel} />;
  return (
    <div style={{ height }}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 12, right: 10, bottom: 4, left: -12 }} barCategoryGap="30%">
          <CartesianGrid vertical={false} stroke="var(--color-ocean-border)" />
          <XAxis dataKey="name" tick={{ fill: PALETTE.deepOcean, fontSize: 11 }} axisLine={false} tickLine={false} interval={0} />
          <YAxis allowDecimals={false} tick={{ fill: "var(--color-ocean-muted)", fontSize: 11 }} axisLine={false} tickLine={false} />
          <Tooltip contentStyle={tooltipStyle} cursor={{ fill: "var(--color-ocean-soft)" }} />
          <Bar dataKey="value" radius={[6, 6, 0, 0]} maxBarSize={52}>
            {data.map((d) => (
              <Cell key={d.name} fill={d.color || PALETTE.teal} />
            ))}
            <LabelList dataKey="value" position="top" fill="var(--color-ocean-muted)" fontSize={11} fontWeight={700} />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
