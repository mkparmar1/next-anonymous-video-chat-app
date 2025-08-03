import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import { AuthProvider } from "./contexts/AuthContext";
import NotFound from "pages/NotFound";
import LandingPage from './pages/landing-page';
import VideoChatInterface from './pages/video-chat-interface';
import ReportDialog from './pages/report-dialog';
import InterestSelectionScreen from './pages/interest-selection-screen';
import AboutUs from './pages/about-us';
import PricingPlans from './pages/pricing-plans';
import UsageDashboard from './pages/usage-dashboard';
import PaymentCheckout from './pages/payment-checkout';

const Routes = () => {
  return (
    <BrowserRouter>
      <AuthProvider>
        <ErrorBoundary>
          <ScrollToTop />
          <RouterRoutes>
            {/* Define your routes here */}
            <Route path="/" element={<InterestSelectionScreen />} />
            <Route path="/landing-page" element={<LandingPage />} />
            <Route path="/video-chat-interface" element={<VideoChatInterface />} />
            <Route path="/report-dialog" element={<ReportDialog />} />
            <Route path="/interest-selection-screen" element={<InterestSelectionScreen />} />
            <Route path="/about-us" element={<AboutUs />} />
            <Route path="/pricing-plans" element={<PricingPlans />} />
            <Route path="/usage-dashboard" element={<UsageDashboard />} />
            <Route path="/payment-checkout" element={<PaymentCheckout />} />
            <Route path="*" element={<NotFound />} />
          </RouterRoutes>
        </ErrorBoundary>
      </AuthProvider>
    </BrowserRouter>
  );
};

export default Routes;