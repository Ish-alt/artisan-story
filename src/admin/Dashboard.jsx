import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Users,
  Package,
  QrCode,
  ClipboardCheck,
  Plus,
  ArrowUpRight,
  Clock3,
  BarChart3,
  UserRound,
} from "lucide-react";
import AdminLayout from "./AdminLayout";
import { ChartCard, DonutChart, TimelineBarChart } from "./AnalyticsCharts";
import { computeAnalytics } from "../data/analytics";
import { CRAFT_CATEGORIES, getStore } from "../data/artisanStore";
import { useLanguage } from "../i18n/LanguageContext";
import { en } from "../i18n/locales/en";
import {
  formatLocalizedDate,
  formatLocalizedDateTime,
} from "../i18n/translations";

const SPECIALTY_DETAILS = {
  Basketry: {
    role: { en: "Basket makers", am: "ቅርጫት ሰሪዎች" },
    en: "Handwoven baskets made with traditional fibers and patterns.",
    am: "በባህላዊ ቃጫዎችና ንድፎች የሚሰሩ በእጅ የተሸመኑ ቅርጫቶች።",
  },
  Pottery: {
    role: { en: "Potters", am: "ሸክላ ሰሪ" },
    en: "Hand-shaped clay vessels, coffee pots, and fired ceramics.",
    am: "በእጅ የሚቀረጹ የሸክላ ዕቃዎች፣ ጀበናዎችና የተተኮሱ ሴራሚክ ስራዎች።",
  },
  Textiles: {
    role: { en: "Weavers", am: "ሸማኔ" },
    en: "Traditional handwoven cotton, garments, and decorative patterns.",
    am: "ባህላዊ በእጅ የተሸመኑ የጥጥ ጨርቆች፣ ልብሶችና ጌጣጌጥ ንድፎች።",
  },
  Woodcarving: {
    role: { en: "Woodcarving", am: "የእንጨት ቅርጻ ቅርጽ" },
    en: "Carved wooden household pieces and objects of cultural meaning.",
  },
  "Jewelry & Metalwork": {
    role: { en: "Jewelry & Metalwork", am: "ጌጣጌጥና ብረት ስራ" },
    en: "Handcrafted jewelry and useful objects shaped from metal.",
  },
  "Leather Goods": {
    role: { en: "Leatherwork", am: "የቆዳ ስራ" },
    en: "Practical and decorative goods crafted from leather.",
  },
  Other: {
    role: { en: "Other crafts", am: "ሌሎች የእጅ ጥበቦች" },
    en: "Distinctive handmade crafts rooted in local skills and traditions.",
  },
};

const SPECIALTY_MATCH_TERMS = {
  Basketry: ["basket"],
  Pottery: ["potter", "clay", "ceramic"],
  Textiles: ["textile", "weav", "loom", "cloth", "fabric"],
  Woodcarving: ["wood", "carv"],
  "Jewelry & Metalwork": ["jewel", "metal", "goldsmith", "silversmith"],
  "Leather Goods": ["leather", "hide"],
};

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
  const statusDonut = analytics.artisanStatus.map((d) => ({
    ...d,
    name: statusLabel(d.name),
  }));

  const approvedArtisans = artisans.filter((a) => a.status === "Approved").length;
  const pendingRequests = requests.filter((r) => r.status === "Pending").length;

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

  const specialtyGroups = CRAFT_CATEGORIES.map((category) => {
    const terms = SPECIALTY_MATCH_TERMS[category] || [];
    const members = artisans.filter((artisan) => {
      const artisanSpecialty = (artisan.craftSpecialization || "").toLowerCase();
      const hasMatchingProduct = products.some(
        (product) =>
          product.artisanId === artisan.id && product.category === category
      );
      if (hasMatchingProduct || artisanSpecialty === category.toLowerCase()) {
        return true;
      }
      return terms.some((term) => artisanSpecialty.includes(term));
    });

    return { category, members };
  }).filter((group) => group.members.length > 0);

  const unclassifiedArtisans = artisans.filter((artisan) => {
    const hasKnownSpecialty = specialtyGroups.some((group) =>
      group.members.some((member) => member.id === artisan.id)
    );
    return !hasKnownSpecialty;
  });
  if (unclassifiedArtisans.length > 0) {
    const otherGroup = specialtyGroups.find((group) => group.category === "Other");
    if (otherGroup) {
      otherGroup.members.push(...unclassifiedArtisans);
    } else {
      specialtyGroups.push({
        category: "Other",
        members: unclassifiedArtisans,
      });
    }
  }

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

      <div className="dashboard-overview-grid">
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

        <div className="dashboard-primary">
          <section className="dashboard-trend-section">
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
          </section>

          <section className="artisan-specialty-section">
            <div className="card-heading">
              <div>
                <h3>{ad.featuredArtisansTitle}</h3>
                <p>{ad.featuredArtisansSub}</p>
              </div>
              <Link to="/admin/artisans" className="text-button">
                {ad.allArtisans} <ArrowUpRight size={16} />
              </Link>
            </div>

            <div className="artisan-specialty-grid">
              {specialtyGroups.map((group) => {
                const specialtyDetails = SPECIALTY_DETAILS[group.category];
                const specialtyLabel =
                  specialtyDetails?.role?.[lang] || cat(group.category);
                const specialtyDescription =
                  specialtyDetails?.[lang] || specialtyDetails?.en || "";
                const visibleArtisans = group.members.slice(0, 4);

                return (
                  <article
                    key={group.category}
                    className="artisan-specialty-card"
                  >
                    <h4 className="artisan-specialty-role">
                      {specialtyLabel}
                    </h4>
                    <p className="artisan-specialty-description">
                      {specialtyDescription}
                    </p>
                    <div
                      className="artisan-specialty-avatars"
                      aria-hidden="true"
                    >
                      {visibleArtisans.map((artisan) => (
                        <span
                          key={artisan.id}
                          className="artisan-specialty-avatar"
                        >
                          {artisan.profilePhoto ? (
                            <img src={artisan.profilePhoto} alt="" />
                          ) : (
                            <UserRound size={20} />
                          )}
                        </span>
                      ))}
                    </div>
                    <span className="artisan-specialty-count">
                      {group.members.length}{" "}
                      {group.members.length === 1
                        ? ad.artisanSingular
                        : ad.artisanPlural}
                    </span>
                  </article>
                );
              })}
            </div>
          </section>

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
                  analytics.categoryTable.find((d) => d.category === category)
                    ?.color || "var(--palette-deep-ocean)";
                const share = items.length
                  ? Math.round((stat.items / items.length) * 100)
                  : 0;
                return (
                  <div key={category} className="breakdown-row">
                    <div className="breakdown-label-row">
                      <strong>
                        <span
                          className="legend-dot inline-dot"
                          style={{ background: color }}
                        />
                        {cat(category)}
                      </strong>
                      <span>
                        {stat.products}{" "}
                        {stat.products === 1 ? c.product : c.products} ·{" "}
                        {stat.items} {stat.items === 1 ? c.item : c.items} ·{" "}
                        {share}%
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

            <Link
              to="/admin/analytics"
              className="text-button analytics-more-link"
            >
              {ad.viewFullReport} <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>

        <aside className="dashboard-rail">
          <ChartCard title={ad.statusTitle} sub={ad.statusSub}>
            <DonutChart
              data={statusDonut}
              centerValue={artisans.length}
              centerLabel={ad.totalLabel || an.totalLabel}
              emptyLabel={an.emptyChart}
              height={160}
            />
          </ChartCard>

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
        </aside>
      </div>

    </AdminLayout>
  );
}

export default Dashboard;
