import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import { CMSProvider } from "@/contexts/CMSContext";
import { ThemeProvider } from "@/hooks/use-theme";

// Layouts
import { MobileLayout } from "@/layouts/MobileLayout";
import { AdminLayout } from "@/layouts/AdminLayout";

// Pages - Mobile
import Index from "./pages/Index";
import LoginPage from "./pages/mobile/LoginPage";
import HomePage from "./pages/mobile/HomePage";
import ServicesPage from "./pages/mobile/ServicesPage";
import NewsPage from "./pages/mobile/NewsPage";
import NewsDetailPage from "./pages/mobile/NewsDetailPage";
import ProfilePage from "./pages/mobile/ProfilePage";
import FeaturePage from "./pages/mobile/FeaturePage";
import WebViewPage from "./pages/mobile/WebViewPage";
import SearchPage from "./pages/mobile/SearchPage";
import NotificationsPage from "./pages/mobile/NotificationsPage";
import InstallPage from "./pages/mobile/InstallPage";

// Pages - Admin
import AdminLoginPage from "./pages/admin/AdminLoginPage";
import AdminDashboard from "./pages/admin/AdminDashboard";
import BannersPage from "./pages/admin/BannersPage";
import FeaturesPage from "./pages/admin/FeaturesPage";
import NewsAdminPage from "./pages/admin/NewsAdminPage";
import NavigationPage from "./pages/admin/NavigationPage";
import NotificationsAdminPage from "./pages/admin/NotificationsAdminPage";
import UsersPage from "./pages/admin/UsersPage";
import BRDPage from "./pages/admin/docs/BRDPage";
import PRDPage from "./pages/admin/docs/PRDPage";
import UserManualAppPage from "./pages/admin/docs/UserManualAppPage";
import UserManualCMSPage from "./pages/admin/docs/UserManualCMSPage";
import FDDPage from "./pages/admin/docs/FDDPage";
import TDDPage from "./pages/admin/docs/TDDPage";
import APIDocsPage from "./pages/admin/docs/APIDocsPage";

import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider>
      <AuthProvider>
        <CMSProvider>
          <TooltipProvider>
            <Toaster />
            <Sonner />
          <BrowserRouter>
            <Routes>
              {/* Entry point */}
              <Route path="/" element={<Index />} />
              
              {/* Mobile App Routes */}
              <Route path="/login" element={<LoginPage />} />
              <Route element={<MobileLayout />}>
                <Route path="/home" element={<HomePage />} />
                <Route path="/services" element={<ServicesPage />} />
                <Route path="/news" element={<NewsPage />} />
                <Route path="/news/:id" element={<NewsDetailPage />} />
                <Route path="/profile" element={<ProfilePage />} />
                <Route path="/profile/:section" element={<ProfilePage />} />
                <Route path="/feature/:id" element={<FeaturePage />} />
                <Route path="/search" element={<SearchPage />} />
                <Route path="/notifications" element={<NotificationsPage />} />
              </Route>
              <Route path="/install" element={<InstallPage />} />
              <Route path="/webview" element={<WebViewPage />} />

              {/* Admin CMS Routes */}
              <Route path="/admin/login" element={<AdminLoginPage />} />
              <Route path="/admin" element={<AdminLayout />}>
                <Route index element={<AdminDashboard />} />
                <Route path="banners" element={<BannersPage />} />
                <Route path="features" element={<FeaturesPage />} />
                <Route path="news" element={<NewsAdminPage />} />
                <Route path="notifications" element={<NotificationsAdminPage />} />
                <Route path="navigation" element={<NavigationPage />} />
                <Route path="users" element={<UsersPage />} />
                <Route path="docs/brd" element={<BRDPage />} />
                <Route path="docs/prd" element={<PRDPage />} />
                <Route path="docs/user-manual-app" element={<UserManualAppPage />} />
                <Route path="docs/user-manual-cms" element={<UserManualCMSPage />} />
                <Route path="docs/fdd" element={<FDDPage />} />
                <Route path="docs/tdd" element={<TDDPage />} />
                <Route path="docs/api" element={<APIDocsPage />} />
              </Route>

              {/* Catch-all */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
          </TooltipProvider>
        </CMSProvider>
      </AuthProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
