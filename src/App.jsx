import { lazy, Suspense } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import "./App.css";
import { LanguageProvider } from "./i18n/LanguageContext";

// System 2: Artisan Portal
import PortalHome from "./portal/PortalHome";
import ArtisanRegister from "./portal/ArtisanRegister";
import PortalLogin from "./portal/PortalLogin";
import PortalDashboard from "./portal/PortalDashboard";
import PortalProducts from "./portal/PortalProducts";
import PortalProductDetail from "./portal/PortalProductDetail";
import PortalProfile from "./portal/PortalProfile";
import PortalCreateProduct from "./portal/PortalCreateProduct";

// System 1: ETTE Admin (lazy — keeps chart bundle out of the public portal)
const Dashboard = lazy(() => import("./admin/Dashboard"));
const Analysis = lazy(() => import("./admin/Analysis"));
import Artisans from "./admin/Artisans";
import ArtisanDetail from "./admin/ArtisanDetail";
import Registration from "./admin/Registration";
import AddArtisan from "./admin/AddArtisan";

// System 3: Customer QR View
import ProductStoryPage from "./public/ProductStoryPage";

function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <Suspense fallback={<div className="dashboard-content">Loading…</div>}>
        <Routes>
        {/* System 2: Artisan Portal */}
        <Route path="/portal" element={<PortalHome />} />
        <Route path="/portal/register" element={<ArtisanRegister />} />
        <Route path="/portal/login" element={<PortalLogin />} />
        <Route path="/portal/dashboard" element={<PortalDashboard />} />
        <Route path="/portal/products" element={<PortalProducts />} />
        <Route
          path="/portal/products/:productId"
          element={<PortalProductDetail />}
        />
        <Route path="/portal/create" element={<PortalCreateProduct />} />
        <Route path="/portal/profile" element={<PortalProfile />} />
        <Route
          path="/portal/status"
          element={<Navigate to="/portal/dashboard" replace />}
        />

        {/* System 1: ETTE Admin */}
        <Route path="/admin" element={<Dashboard />} />
        <Route path="/admin/analytics" element={<Analysis />} />
        <Route
          path="/admin/analysis"
          element={<Navigate to="/admin/analytics" replace />}
        />
        <Route path="/admin/artisans" element={<Artisans />} />
        <Route path="/admin/artisans/new" element={<AddArtisan />} />
        <Route path="/admin/artisans/:artisanId" element={<ArtisanDetail />} />
        <Route path="/admin/approvals" element={<Registration />} />
        <Route
          path="/admin/registrations"
          element={<Navigate to="/admin/approvals" replace />}
        />

        {/* System 3: Customer QR Product Story (No login required) */}
        <Route path="/story" element={<ProductStoryPage />} />
        <Route path="/story/:itemId" element={<ProductStoryPage />} />

        {/* Default & Fallback */}
        <Route path="/" element={<Navigate to="/portal" replace />} />
        <Route path="*" element={<Navigate to="/portal" replace />} />
      </Routes>
        </Suspense>
      </BrowserRouter>
    </LanguageProvider>
  );
}

export default App;
