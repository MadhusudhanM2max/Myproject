// src/router/AppRouter.tsx
import { Routes, Route, Navigate } from "react-router-dom";

import ProtectedRoute from "../routes/ProtectedRoute";
import DashboardLayout from "../layouts/DashboardLayout";

import LoginPage from "../pages/LoginPage";

// Advertiser
import AdvertiserDashboard from "../pages/advertiser/AdvertiserDashboard";
import CreateCampaign from "../pages/advertiser/CreateCampaign";
import ViewCampaigns from "../pages/advertiser/ViewCampaigns";
import CreateAd from "../pages/advertiser/CreateAd";

// Publisher
import PublisherDashboard from "../pages/publisher/PublisherDashboard";
import AddApp from "../pages/publisher/AddApp";
import ViewApps from "../pages/publisher/ViewApps";
import ViewEarnings from "../pages/publisher/ViewEarnings";
import FetchAds from "../pages/publisher/FetchAds";

// Slots
import AddAdSlot from "../pages/publisher/AddAdSlot";
import ViewAdSlots from "../pages/publisher/ViewAdSlots";

export default function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<LoginPage />} />

      {/* Dashboard wrapper */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <DashboardLayout />
          </ProtectedRoute>
        }
      >
        {/* Advertiser */}
        <Route path="advertiser" element={<AdvertiserDashboard />} />
        <Route path="advertiser/create" element={<CreateCampaign />} />
        <Route path="advertiser/campaigns" element={<ViewCampaigns />} />
        <Route path="advertiser/ad/create" element={<CreateAd />} />

        {/* Publisher */}
        <Route path="publisher" element={<PublisherDashboard />} />
        <Route path="publisher/apps" element={<ViewApps />} />
        <Route path="publisher/apps/add" element={<AddApp />} />
        <Route path="publisher/apps/:appId/slots" element={<ViewAdSlots />} />
        <Route path="publisher/apps/:appId/slots/add" element={<AddAdSlot />} />
        <Route path="publisher/earnings" element={<ViewEarnings />} />
        <Route path="publisher/fetch-ads" element={<FetchAds />} />
      </Route>

      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}
