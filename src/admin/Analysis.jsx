import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Users,
  Package,
  QrCode,
  ClipboardCheck,
  TrendingUp,
  Sparkles,
  Printer,
  Download,
  Award,
  Target,
  FileText,
} from "lucide-react";
import AdminLayout from "./AdminLayout";
import {
  ChartCard,
  DonutChart,
  CategoryItemsBar,
  TimelineBarChart,
  HorizontalBar,
  RequestStackedBar,
  SingleBar,
} from "./AnalyticsCharts";
import { getStore, CRAFT_CATEGORIES } from "../data/artisanStore";
import { computeAnalytics, toCsv, downloadTextFile } from "../data/analytics";
import { useLanguage } from "../i18n/LanguageContext";
import { en } from "../i18n/locales/en";
import { formatLocalizedDate } from "../i18n/translations";

function tpl(template, vars = {}) {
  return String(template || "").replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? "");
}

function shortName(name, max = 26) {
  const s = String(name || "");
  return s.length > max ? `${s.slice(0, max - 1)}…` : s;
}

function Analysis() {
  const { lang, t, cat, statusLabel, field } = useLanguage();
  const an = t.adminAnalytics || en.adminAnalytics;
  const al = t.adminLayout || en.adminLayout;

  const [store, setStore] = useState(() => getStore());
  const [range, setRange] = useState("all");

  useEffect(() => {
    const refresh = () => setStore(getStore());
    window.addEventListener("artisan-story-store-updated", refresh);
    return () => window.removeEventListener("artisan-story-store-updated", refresh);
  }, []);

  const a = useMemo(() => computeAnalytics(store, range), [store, range]);

  const rangeOptions = [
    { value: "all", label: an.rangeAll },
    { value: "30d", label: an.range30 },
    { value: "90d", label: an.range90 },
    { value: "12m", label: an.range12m },
  ];

  const categoryDonut = a.categoryStats.map((d) => ({
    name: cat(d.category),
    value: d.items,
    color: d.color,
  }));
  const statusDonut = a.artisanStatus.map((d) => ({
    ...d,
    name: statusLabel(d.name),
  }));
  const sourceDonut = a.sourceStats.map((d) => ({
    ...d,
    name: statusLabel(d.name),
  }));
  const itemStatusBar = a.itemStatus.map((d) => ({
    ...d,
    name: statusLabel(d.name),
  }));
  const requestLabels = {
    Approved: statusLabel("Approved"),
    Pending: statusLabel("Pending"),
    Rejected: statusLabel("Rejected"),
  };
  const requestTypeRows = a.requestByType.map((r) => ({
    ...r,
    type: shortName(statusLabel(r.type), 22),
  }));

  const topCategory = a.categoryStats[0];
  const topArtisan = a.topArtisans[0];
  const portalCount = a.sourceStats.find((s) => s.name === "Artisan Portal")?.value || 0;
  const portalShare = a.artisanShare(portalCount);
  const approvedRequests = a.requests.filter((r) => r.status === "Approved").length;
  const emptyCategories = CRAFT_CATEGORIES.filter(
    (c) => !a.allProducts.some((p) => p.category === c)
  );

  const insights = [];
  if (topCategory && a.items.length) {
    insights.push(
      tpl(an.insightTopCategory, {
        category: cat(topCategory.category),
        share: Math.round(topCategory.share),
        items: topCategory.items,
      })
    );
  }
  if (topArtisan) {
    insights.push(
      tpl(an.insightTopArtisan, {
        name: field(topArtisan.artisan, "fullName"),
        items: topArtisan.items,
      })
    );
  }
  if (a.artisans.length && portalCount > 0) {
    insights.push(tpl(an.insightPortalShare, { share: portalShare }));
  }
  if (a.decidedCount > 0) {
    insights.push(
      tpl(an.insightApproval, {
        share: Math.round(a.approvalRate),
        approved: approvedRequests,
        decided: a.decidedCount,
      })
    );
  }
  if (emptyCategories.length) {
    insights.push(
      tpl(an.insightGapCategory, {
        categories: emptyCategories.map((c) => cat(c)).join(", "),
      })
    );
  }
  if (a.artisansWithNoProducts.length) {
    insights.push(tpl(an.insightNoProducts, { count: a.artisansWithNoProducts.length }));
  }
  if (a.pendingRequests > 0) {
    insights.push(tpl(an.insightPending, { count: a.pendingRequests }));
  }

  const sortedCategoryTable = [...a.categoryTable].sort(
    (x, y) => y.items - x.items || y.products - x.products
  );

  const handleDownloadCsv = () => {
    const rows = [
      [`Artisan Story — ${an.title}`],
      [`${an.generatedLabel}`, new Date().toISOString()],
      [`${an.rangeLabel}`, rangeOptions.find((r) => r.value === range)?.label || range],
      [],
      [an.catTableTitle],
      [an.colCategory, an.colArtisans, an.colProducts, an.colItems, an.colShare, an.colAvgItems],
      ...sortedCategoryTable.map((d) => [
        d.category,
        d.artisans,
        d.products,
        d.items,
        `${d.share.toFixed(1)}%`,
        d.avgItemsPerProduct.toFixed(1),
      ]),
      [],
      [an.topArtisanTableTitle],
      [an.colArtisan, an.colCraftLocation, an.colStatus, an.colProducts, an.colItems],
      ...a.topArtisans.map((r) => [
        r.artisan.fullName,
        r.artisan.location,
        r.artisan.status,
        r.products,
        r.items,
      ]),
      [],
      [an.requestsTitle],
      ["Type", "Approved", "Pending", "Rejected"],
      ...a.requestByType.map((r) => [r.type, r.Approved, r.Pending, r.Rejected]),
    ];
    downloadTextFile(
      `artisan-story-analysis-${range}.csv`,
      toCsv(rows)
    );
  };

  const generatedOn = formatLocalizedDate(new Date().toISOString(), lang, {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  return (
    <AdminLayout
      breadcrumb={al.analysis || en.adminLayout.analysis}
      onDataReset={() => setStore(getStore())}
    >
      <section className="welcome-section analytics-head">
        <div>
          <p className="eyebrow">{an.eyebrow}</p>
          <h1>
            {an.title} <span>✦</span>
          </h1>
          <p className="welcome-description">{an.subtitle}</p>
          <p className="analytics-generated">
            {an.generatedLabel}: {generatedOn}
          </p>
        </div>

        <div className="welcome-actions">
          <button type="button" className="secondary-button" onClick={handleDownloadCsv}>
            <Download size={16} />
            <span>{an.downloadCsv}</span>
          </button>
          <button type="button" className="primary-button" onClick={() => window.print()}>
            <Printer size={16} />
            <span>{an.printReport}</span>
          </button>
        </div>
      </section>

      <section className="analytics-toolbar no-print">
        <span className="analytics-toolbar-label">
          <TrendingUp size={15} /> {an.rangeLabel}
        </span>
        <div className="chip-row">
          {rangeOptions.map((opt) => (
            <button
              key={opt.value}
              type="button"
              className={`chip-btn ${range === opt.value ? "active" : ""}`}
              onClick={() => setRange(opt.value)}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </section>

      <section className="stats-grid-four analytics-kpis">
        <div className="stat-card">
          <div className="stat-top">
            <span>{an.kpiArtisans}</span>
            <div className="stat-icon brown-icon"><Users size={20} /></div>
          </div>
          <h2>{a.artisans.length}</h2>
          <p>{a.approvedArtisans} {an.kpiArtisansSub} · {a.artisanShare(a.approvedArtisans)}%</p>
          <div className="progress-track mini-track">
            <div className="progress-fill olive-fill" style={{ width: `${a.artisanShare(a.approvedArtisans)}%` }} />
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-top">
            <span>{an.kpiProducts}</span>
            <div className="stat-icon terracotta-icon"><Package size={20} /></div>
          </div>
          <h2>{a.products.length}</h2>
          <p>{a.avgProductsPerArtisan.toFixed(1)} {an.kpiAvgProductsSub}</p>
          <div className="progress-track mini-track">
            <div className="progress-fill" style={{ width: `${Math.min(100, a.avgProductsPerArtisan * 25)}%` }} />
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-top">
            <span>{an.kpiItems}</span>
            <div className="stat-icon olive-icon"><QrCode size={20} /></div>
          </div>
          <h2>{a.items.length}</h2>
          <p>{a.avgItemsPerProduct.toFixed(1)} {an.kpiAvgItemsSub}</p>
          <div className="progress-track mini-track">
            <div className="progress-fill olive-fill" style={{ width: `${Math.min(100, a.avgItemsPerProduct * 20)}%` }} />
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-top">
            <span>{an.kpiApprovalRate}</span>
            <div className="stat-icon terracotta-icon"><ClipboardCheck size={20} /></div>
          </div>
          <h2>{a.decidedCount ? `${Math.round(a.approvalRate)}%` : "—"}</h2>
          <p>{a.pendingRequests} {an.kpiApprovalSub}</p>
          <div className="progress-track mini-track">
            <div className="progress-fill gold-fill" style={{ width: `${Math.round(a.approvalRate)}%` }} />
          </div>
        </div>
      </section>

      <ChartCard title={an.insightsTitle} sub={an.insightsSub} className="analytics-insights">
        {insights.length ? (
          <ul className="insights-list">
            {insights.map((text) => (
              <li key={text}>
                <Sparkles size={15} className="insight-icon" />
                <span>{text}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="chart-empty inline">{an.insightEmpty}</p>
        )}
      </ChartCard>

      <section className="analytics-grid-three">
        <ChartCard title={an.catDonutTitle} sub={an.catDonutSub}>
          <DonutChart
            data={categoryDonut}
            centerValue={a.items.length}
            centerLabel={an.totalLabel}
            emptyLabel={an.emptyChart}
          />
        </ChartCard>
        <ChartCard title={an.statusDonutTitle} sub={an.statusDonutSub}>
          <DonutChart
            data={statusDonut}
            centerValue={a.artisans.length}
            centerLabel={an.totalLabel}
            emptyLabel={an.emptyChart}
          />
        </ChartCard>
        <ChartCard title={an.sourceDonutTitle} sub={an.sourceDonutSub}>
          <DonutChart
            data={sourceDonut}
            centerValue={a.artisans.length}
            centerLabel={an.totalLabel}
            emptyLabel={an.emptyChart}
          />
        </ChartCard>
      </section>

      <section className="analytics-grid-wide">
        <ChartCard title={an.timelineTitle} sub={an.timelineSub}>
          <TimelineBarChart
            data={a.timeline}
            labels={{
              artisans: an.seriesArtisans,
              products: an.seriesProducts,
              items: an.seriesItems,
            }}
            emptyLabel={an.emptyChart}
          />
        </ChartCard>
        <ChartCard title={an.itemStatusTitle} sub={an.itemStatusSub}>
          <SingleBar data={itemStatusBar} emptyLabel={an.emptyChart} />
        </ChartCard>
      </section>

      <section className="analytics-grid-two">
        <ChartCard title={an.catBarTitle} sub={an.catBarSub}>
          <CategoryItemsBar
            data={a.categoryStats}
            labelOf={(c) => cat(c)}
            emptyLabel={an.emptyChart}
          />
        </ChartCard>
        <ChartCard title={an.locationTitle} sub={an.locationSub}>
          <HorizontalBar
            data={a.locationStats}
            dataKey="artisans"
            emptyLabel={an.emptyChart}
            nameOf={(d) => shortName(d.name, 24)}
          />
        </ChartCard>
      </section>

      <section className="analytics-grid-two">
        <ChartCard title={an.topArtisansTitle} sub={an.topArtisansSub}>
          <HorizontalBar
            data={a.topArtisans}
            dataKey="items"
            emptyLabel={an.emptyChart}
            nameOf={(d) => shortName(field(d.artisan, "fullName"), 24)}
          />
        </ChartCard>
        <ChartCard title={an.topProductsTitle} sub={an.topProductsSub}>
          <HorizontalBar
            data={a.topProducts}
            dataKey="items"
            emptyLabel={an.emptyChart}
            nameOf={(d) => shortName(field(d.product, "name"), 24)}
          />
        </ChartCard>
      </section>

      <section className="analytics-grid-two">
        <ChartCard title={an.requestsTitle} sub={an.requestsSub}>
          <RequestStackedBar
            data={requestTypeRows}
            labels={requestLabels}
            emptyLabel={an.emptyChart}
          />
        </ChartCard>

        <div className="content-card analytics-chart-card">
          <div className="card-heading analytics-chart-heading">
            <div>
              <h3>{an.checksTitle}</h3>
              <p>{an.checksSub}</p>
            </div>
            <FileText size={18} className="muted-icon" />
          </div>
          <div className="checks-list">
            <div className="check-row">
              <span>{an.checkNoProductsArtisans}</span>
              <strong>{a.artisansWithNoProducts.length}</strong>
            </div>
            <div className="progress-track mini-track">
              <div className="progress-fill gold-fill" style={{ width: `${a.allArtisans.length ? (a.artisansWithNoProducts.length / a.allArtisans.length) * 100 : 0}%` }} />
            </div>
            <div className="check-row">
              <span>{an.checkNoItemsProducts}</span>
              <strong>{a.productsWithNoItems.length}</strong>
            </div>
            <div className="progress-track mini-track">
              <div className="progress-fill gold-fill" style={{ width: `${a.allProducts.length ? (a.productsWithNoItems.length / a.allProducts.length) * 100 : 0}%` }} />
            </div>
            <div className="check-row">
              <span>{an.checkCategoriesEmpty}</span>
              <strong>{emptyCategories.length}</strong>
            </div>
            <div className="progress-track mini-track">
              <div className="progress-fill" style={{ width: `${(emptyCategories.length / CRAFT_CATEGORIES.length) * 100}%` }} />
            </div>
            {!a.artisansWithNoProducts.length && !a.productsWithNoItems.length && !emptyCategories.length ? (
              <p className="check-ok">{an.checkOk}</p>
            ) : null}
          </div>
        </div>
      </section>

      <section className="dashboard-grid analytics-tables">
        <div className="content-card">
          <div className="card-heading">
            <div>
              <h3>{an.catTableTitle}</h3>
              <p>{an.catTableSub}</p>
            </div>
            <Target size={18} className="muted-icon" />
          </div>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>{an.colCategory}</th>
                  <th>{an.colArtisans}</th>
                  <th>{an.colProducts}</th>
                  <th>{an.colItems}</th>
                  <th>{an.colShare}</th>
                  <th>{an.colAvgItems}</th>
                </tr>
              </thead>
              <tbody>
                {sortedCategoryTable.map((d) => (
                  <tr key={d.category}>
                    <td>
                      <span className="legend-dot inline-dot" style={{ background: d.color }} />
                      <strong className="table-primary-text">{cat(d.category)}</strong>
                    </td>
                    <td>{d.artisans}</td>
                    <td>{d.products}</td>
                    <td>{d.items}</td>
                    <td>
                      <div className="share-cell">
                        <span>{d.share.toFixed(1)}%</span>
                        <div className="progress-track share-track">
                          <div
                            className="progress-fill"
                            style={{ width: `${Math.max(d.items ? 4 : 0, d.share)}%`, background: d.color }}
                          />
                        </div>
                      </div>
                    </td>
                    <td>{d.avgItemsPerProduct.toFixed(1)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="content-card">
          <div className="card-heading">
            <div>
              <h3>{an.topArtisanTableTitle}</h3>
              <p>{an.topArtisanTableSub}</p>
            </div>
            <Award size={18} className="muted-icon" />
          </div>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>{an.colRank}</th>
                  <th>{an.colArtisan}</th>
                  <th>{an.colProducts}</th>
                  <th>{an.colItems}</th>
                  <th>{an.colStatus}</th>
                </tr>
              </thead>
              <tbody>
                {a.topArtisans.map((row, idx) => (
                  <tr key={row.artisan.id}>
                    <td><strong className="table-primary-text">{idx + 1}</strong></td>
                    <td>
                      <Link to={`/admin/artisans/${row.artisan.id}`} className="artisan-cell link-cell">
                        <strong>{field(row.artisan, "fullName")}</strong>
                        <span>{field(row.artisan, "location")}</span>
                      </Link>
                    </td>
                    <td>{row.products}</td>
                    <td><span className="status registered">{row.items}</span></td>
                    <td>{statusLabel(row.artisan.status)}</td>
                  </tr>
                ))}
                {!a.topArtisans.length ? (
                  <tr><td colSpan="5">{an.emptyChart}</td></tr>
                ) : null}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </AdminLayout>
  );
}

export default Analysis;
