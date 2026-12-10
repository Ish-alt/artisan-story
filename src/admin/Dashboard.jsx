import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Users,
  Package,
  QrCode,
  ClipboardCheck,
  Plus,
  ArrowUpRight,
  MapPin,
  Clock3,
  ExternalLink,
  BarChart3,
} from "lucide-react";
import AdminLayout from "./AdminLayout";
import { ChartCard, DonutChart, TimelineBarChart } from "./AnalyticsCharts";
import { computeAnalytics } from "../data/analytics";
import { getStore } from "../data/artisanStore";
import { useLanguage } from "../i18n/LanguageContext";
import { en } from "../i18n/locales/en";
import {
  formatLocalizedDate,
  formatLocalizedDateTime,
} from "../i18n/translations";

function Dashboard() {
  const { lang, t, cat, field, statusLabel } = useLanguage();
  const ad = { ...en.adminDashboard, ...(t.adminDashboard || {}) };
  const an = { ...en.adminAnalytics, ...(t.adminAnalytics || {}) };
  const c = t.common;

  const [store, setStore] = useState(() => getStore());
  const { artisans, products, items, requests, activities } = store;

  useEffect(() => {
    const refresh = () => setStore(getStore());
    window.addEventListener("artisan-story-store-updated", refresh);
    return () => window.removeEventListener("artisan-story-store-updated", refresh);
  }, []);

  const analytics = useMemo(() => computeAnalytics(store, "all"), [store]);
  const categoryDonut = analytics.categoryStats.map((d) => ({
    name: cat(d.category),
    value: d.items,
    color: d.color,
  }));
  const statusDonut = analytics.artisanStatus.map((d) => ({
    ...d,
    name: statusLabel(d.name),
  }));
  const sourceDonut = analytics.sourceStats.map((d) => ({
    ...d,
    name: statusLabel(d.name),
  }));

  const approvedArtisans = artisans.filter((a) => a.status === "Approved").length;
  const pendingRequests = requests.filter((r) => r.status === "Pending").length;
  const portalRegistered = artisans.filter(
    (a) => a.registrationSource === "Artisan Portal"
  ).length;
  const adminRegistered = artisans.filter(
    (a) => a.registrationSource === "ETTE Admin"
  ).length;

  const categoryMap = {};
  for (const product of products) {
    if (!categoryMap[product.category]) {
      categoryMap[product.category] = { products: 0, items: 0 };
    }
    categoryMap[product.category].products += 1;
    categoryMap[product.category].items += items.filter(
      (i) => i.productId === product.id
    ).length;
  }
  const categoryStats = Object.entries(categoryMap).sort(
    (a, b) => b[1].items - a[1].items
  );
  const maxCategoryItems = Math.max(
    1,
    ...categoryStats.map(([, stat]) => stat.items)
  );

  const recentProducts = products.slice(0, 5).map((product) => {
    const artisan = artisans.find((a) => a.id === product.artisanId);
    const productItems = items.filter((i) => i.productId === product.id);
    return {
      ...product,
      artisanName: artisan ? field(artisan, "fullName") : "—",
      artisanId: artisan?.id || "",
      location: artisan ? field(artisan, "location") : c.ethiopia,
      itemCount: productItems.length,
      firstItemId: productItems[0]?.id || null,
    };
  });

  const todayLabel =
    lang === "am" || lang === "ti" || lang === "aa" || lang === "wal"
      ? ad.eyebrowFallback
      : formatLocalizedDate(new Date().toISOString(), lang, {
          weekday: "long",
          month: "long",
          day: "numeric",
          year: "numeric",
        }).toUpperCase();

  return (
    <AdminLayout
      breadcrumb={t.adminLayout.dashboard}
      onDataReset={() => setStore(getStore())}
    >
      <section className="welcome-section">
        <div>
          <p className="eyebrow">{todayLabel}</p>
          <h1>
            {ad.title} <span>✦</span>
          </h1>
          <p className="welcome-description">{ad.subtitle}</p>
        </div>

        <div className="welcome-actions">
          <Link to="/admin/analytics" className="secondary-button">
            <BarChart3 size={16} />
            <span>{ad.viewFullReport}</span>
          </Link>
          <Link to="/admin/approvals" className="secondary-button">
            <ClipboardCheck size={16} />
            <span>
              {ad.approvalsBtn} ({pendingRequests})
            </span>
          </Link>
          <Link to="/admin/artisans/new" className="primary-button">
            <Plus size={18} />
            <span>{ad.addArtisanBtn}</span>
          </Link>
        </div>
      </section>

      <section className="stats-grid-four">
        <div className="stat-card">
          <div className="stat-top">
            <span>{ad.statArtisans}</span>
            <div className="stat-icon brown-icon">
              <Users size={20} />
            </div>
          </div>
          <h2>{artisans.length}</h2>
          <p>
            {approvedArtisans} {ad.statApprovedSub}
          </p>
        </div>

        <div className="stat-card">
          <div className="stat-top">
            <span>{ad.statProducts}</span>
            <div className="stat-icon terracotta-icon">
              <Package size={20} />
            </div>
          </div>
          <h2>{products.length}</h2>
          <p>
            {categoryStats.length} {ad.statCategoriesSub}
          </p>
        </div>

        <div className="stat-card">
          <div className="stat-top">
            <span>{ad.statItems}</span>
            <div className="stat-icon olive-icon">
              <QrCode size={20} />
            </div>
          </div>
          <h2>{items.length}</h2>
          <p>{ad.statTaggedSub}</p>
        </div>

        <div className="stat-card">
          <div className="stat-top">
            <span>{ad.statPending}</span>
            <div className="stat-icon terracotta-icon">
              <ClipboardCheck size={20} />
            </div>
          </div>
          <h2>{pendingRequests}</h2>
          <p>{ad.statReviewSub}</p>
        </div>
      </section>

      <section className="analytics-grid-three">
        <ChartCard title={ad.categoryShareTitle} sub={ad.categoryShareSub}>
          <DonutChart
            data={categoryDonut}
            centerValue={items.length}
            centerLabel={ad.totalLabel || an.totalLabel}
            emptyLabel={an.emptyChart}
            height={210}
          />
        </ChartCard>
        <ChartCard title={ad.statusTitle} sub={ad.statusSub}>
          <DonutChart
            data={statusDonut}
            centerValue={artisans.length}
            centerLabel={ad.totalLabel || an.totalLabel}
            emptyLabel={an.emptyChart}
            height={210}
          />
        </ChartCard>
        <ChartCard title={ad.channelsTitle} sub={ad.channelsSub}>
          <DonutChart
            data={sourceDonut}
            centerValue={artisans.length}
            centerLabel={ad.totalLabel || an.totalLabel}
            emptyLabel={an.emptyChart}
            height={210}
          />
          <div className="channel-mini-row">
            <span>{ad.portalChannel}: <strong>{portalRegistered}</strong></span>
            <span>{ad.adminChannel}: <strong>{adminRegistered}</strong></span>
          </div>
        </ChartCard>
      </section>

      <section className="analytics-grid-wide">
        <ChartCard title={ad.trendTitle} sub={ad.trendSub}>
          <TimelineBarChart
            data={analytics.timeline}
            labels={{
              artisans: an.seriesArtisans,
              products: an.seriesProducts,
              items: an.seriesItems,
            }}
            emptyLabel={an.emptyChart}
          />
        </ChartCard>

        <div className="content-card">
          <div className="card-heading">
            <div>
              <h3>{ad.breakdownTitle}</h3>
              <p>{ad.breakdownSub}</p>
            </div>
          </div>

          <div className="breakdown-list">
            {categoryStats.map(([category, stat]) => {
              const color =
                analytics.categoryTable.find((d) => d.category === category)?.color ||
                "#b76545";
              const share = items.length
                ? Math.round((stat.items / items.length) * 100)
                : 0;
              return (
                <div key={category} className="breakdown-row">
                  <div className="breakdown-label-row">
                    <strong>
                      <span className="legend-dot inline-dot" style={{ background: color }} />
                      {cat(category)}
                    </strong>
                    <span>
                      {stat.products}{" "}
                      {stat.products === 1 ? c.product : c.products} ·{" "}
                      {stat.items} {stat.items === 1 ? c.item : c.items} · {share}%
                    </span>
                  </div>
                  <div className="progress-track">
                    <div
                      className="progress-fill"
                      style={{
                        width: `${Math.max(
                          10,
                          Math.round((stat.items / maxCategoryItems) * 100)
                        )}%`,
                        background: color,
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          <Link to="/admin/analytics" className="text-button analytics-more-link">
            {ad.viewFullReport} <ArrowUpRight size={16} />
          </Link>
        </div>
      </section>

      <section className="dashboard-grid">
        <div className="content-card products-card">
          <div className="card-heading">
            <div>
              <h3>{ad.recentProductsTitle}</h3>
              <p>{ad.recentProductsSub}</p>
            </div>

            <Link to="/admin/artisans" className="text-button">
              {ad.allArtisans} <ArrowUpRight size={16} />
            </Link>
          </div>

          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>{ad.colProduct}</th>
                  <th>{ad.colArtisan}</th>
                  <th>{ad.colCategory}</th>
                  <th>{ad.colItems}</th>
                  <th>{ad.colCustomerStory}</th>
                </tr>
              </thead>

              <tbody>
                {recentProducts.map((product) => {
                  const prodName = field(product, "name");
                  return (
                    <tr key={product.id}>
                      <td>
                        <div className="product-cell">
                          <div className="product-thumbnail">
                            {product.photos?.[0] ? (
                              <img src={product.photos[0]} alt={prodName} />
                            ) : (
                              product.id
                            )}
                          </div>
                          <div>
                            <strong>{prodName}</strong>
                            <span>{product.id}</span>
                          </div>
                        </div>
                      </td>

                      <td>
                        <Link
                          to={`/admin/artisans/${product.artisanId}`}
                          className="artisan-cell link-cell"
                        >
                          <strong>{product.artisanName}</strong>
                          <span>
                            <MapPin size={12} />
                            {product.location}
                          </span>
                        </Link>
                      </td>

                      <td>{cat(product.category)}</td>

                      <td>
                        <span className="status registered">
                          {product.itemCount}{" "}
                          {product.itemCount === 1 ? c.item : c.items}
                        </span>
                      </td>

                      <td>
                        {product.firstItemId ? (
                          <Link
                            to={`/story/${product.firstItemId}`}
                            className="text-button"
                          >
                            <span>{product.firstItemId}</span>
                            <ExternalLink size={13} />
                          </Link>
                        ) : (
                          <span>—</span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        <div className="content-card activity-card">
          <div className="card-heading">
            <div>
              <h3>{ad.recentActivityTitle}</h3>
              <p>{ad.recentActivitySub}</p>
            </div>

            <Clock3 size={18} className="muted-icon" />
          </div>

          <div className="activity-list">
            {activities.slice(0, 6).map((act) => {
              const styleMap = {
                artisan: { cls: "activity-brown", Icon: Users },
                product: { cls: "activity-orange", Icon: Package },
                item: { cls: "activity-green", Icon: QrCode },
              };
              const { cls, Icon } = styleMap[act.type] || styleMap.artisan;
              return (
                <div key={act.id} className="activity-item">
                  <div className={`activity-icon ${cls}`}>
                    <Icon size={17} />
                  </div>
                  <div>
                    <strong>{field(act, "title")}</strong>
                    <p>{field(act, "detail")}</p>
                    <span>{formatLocalizedDateTime(act.timestamp, lang)}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </AdminLayout>
  );
}

export default Dashboard;
