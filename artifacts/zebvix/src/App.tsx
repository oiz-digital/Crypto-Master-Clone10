import { Route, Switch, Router as WouterRouter } from 'wouter';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import { ThemeProvider } from 'next-themes';
import { ProtectedRoute } from '@/components/ProtectedRoute';

import LandingPage from '@/pages/landing';
import MarketsPage from '@/pages/markets';
import TradePage from '@/pages/trade';
import LoginPage from '@/pages/auth/login';
import RegisterPage from '@/pages/auth/register';
import ForgotPasswordPage from '@/pages/auth/forgot-password';
import ResetPasswordPage from '@/pages/auth/reset-password';
import VerifyEmailPage from '@/pages/auth/verify-email';
import DashboardPage from '@/pages/dashboard';
import WalletPage from '@/pages/wallet';
import PortfolioPage from '@/pages/portfolio';
import OrdersPage from '@/pages/orders';
import ProfilePage from '@/pages/profile';
import SecurityPage from '@/pages/security';
import ApiKeysPage from '@/pages/api-keys';
import NotificationsPage from '@/pages/notifications';
import ReferralPage from '@/pages/referral';
import DepositPage from '@/pages/deposit';
import WithdrawPage from '@/pages/withdraw';
import AddressBookPage from '@/pages/address-book';
import ListingPage from '@/pages/listing';

import AdminDashboard from '@/pages/admin/dashboard';
import AdminUsers from '@/pages/admin/users';
import AdminUserDetail from '@/pages/admin/user-detail';
import AdminOrders from '@/pages/admin/orders';
import AdminTrades from '@/pages/admin/trades';
import AdminMarkets from '@/pages/admin/markets';
import AdminAnalytics from '@/pages/admin/analytics';
import AdminSettings from '@/pages/admin/settings';
import AdminAuditLogs from '@/pages/admin/audit-logs';
import AdminEnginePage from '@/pages/admin/engine';
import AdminFeatureFlagsPage from '@/pages/admin/feature-flags';
import AdminSettingsHistoryPage from '@/pages/admin/settings-history';
import AdminFinancePage from '@/pages/admin/finance';
import AdminTreasuryPage from '@/pages/admin/treasury';
import AdminDepositsPage from '@/pages/admin/deposits';
import AdminWithdrawalsPage from '@/pages/admin/withdrawals';
import AdminVipPage from '@/pages/admin/vip';
import AdminNotificationsPage from '@/pages/admin/notifications';
import AdminRiskPage from '@/pages/admin/risk';
import AdminSurveillancePage from '@/pages/admin/surveillance';
import AdminCompliancePage from '@/pages/admin/compliance';
import AdminHealthPage from '@/pages/admin/health';
import AdminSystemPage from '@/pages/admin/system';

import AdminRoles from '@/pages/admin/roles';
import AdminKYC from '@/pages/admin/kyc';
import AdminCoins from '@/pages/admin/coins';
import AdminFees from '@/pages/admin/fees';
import AdminReferrals from '@/pages/admin/referrals';
import AdminWallets from '@/pages/admin/wallets';
import AdminSupport from '@/pages/admin/support';
import AdminReports from '@/pages/admin/reports';
import AdminMedia from '@/pages/admin/media';
import AdminSecurityCenter from '@/pages/admin/security-center';
import AdminDeveloper from '@/pages/admin/developer';
import AdminBackups from '@/pages/admin/backups';
import AdminMonitoring from '@/pages/admin/monitoring';
import AdminCms from '@/pages/admin/cms';

// Blockchain admin pages
import AdminBlockchainPage from '@/pages/admin/blockchain';
import AdminBlockchainNetworksPage from '@/pages/admin/blockchain-networks';
import AdminBlockchainNodesPage from '@/pages/admin/blockchain-nodes';
import AdminBlockchainDepositsPage from '@/pages/admin/blockchain-deposits';
import AdminBlockchainWithdrawalsPage from '@/pages/admin/blockchain-withdrawals';
import AdminBlockchainTreasuryPage from '@/pages/admin/blockchain-treasury';
import AdminBlockchainListingsPage from '@/pages/admin/blockchain-listings';
import AdminBlockchainGasPage from '@/pages/admin/blockchain-gas';
import AdminBlockchainLogsPage from '@/pages/admin/blockchain-logs';

import SupportPage from '@/pages/support';
import SettingsPage from '@/pages/settings';
import DownloadPage from '@/pages/download';
import KycPage from '@/pages/kyc';

import NotFound from '@/pages/not-found';

const queryClient = new QueryClient();

function Router() {
  return (
    <Switch>
      <Route path="/" component={LandingPage} />
      <Route path="/markets" component={MarketsPage} />
      <Route path="/trade/:symbol" component={TradePage} />
      <Route path="/auth/login" component={LoginPage} />
      <Route path="/auth/register" component={RegisterPage} />
      <Route path="/auth/forgot-password" component={ForgotPasswordPage} />
      <Route path="/auth/reset-password" component={ResetPasswordPage} />
      <Route path="/auth/verify-email" component={VerifyEmailPage} />

      {/* Protected Routes */}
      <Route path="/dashboard">
        <ProtectedRoute><DashboardPage /></ProtectedRoute>
      </Route>
      <Route path="/wallet">
        <ProtectedRoute><WalletPage /></ProtectedRoute>
      </Route>
      <Route path="/deposit">
        <ProtectedRoute><DepositPage /></ProtectedRoute>
      </Route>
      <Route path="/withdraw">
        <ProtectedRoute><WithdrawPage /></ProtectedRoute>
      </Route>
      <Route path="/address-book">
        <ProtectedRoute><AddressBookPage /></ProtectedRoute>
      </Route>
      <Route path="/listing">
        <ProtectedRoute><ListingPage /></ProtectedRoute>
      </Route>
      <Route path="/portfolio">
        <ProtectedRoute><PortfolioPage /></ProtectedRoute>
      </Route>
      <Route path="/orders">
        <ProtectedRoute><OrdersPage /></ProtectedRoute>
      </Route>
      <Route path="/profile">
        <ProtectedRoute><ProfilePage /></ProtectedRoute>
      </Route>
      <Route path="/security">
        <ProtectedRoute><SecurityPage /></ProtectedRoute>
      </Route>
      <Route path="/api-keys">
        <ProtectedRoute><ApiKeysPage /></ProtectedRoute>
      </Route>
      <Route path="/notifications">
        <ProtectedRoute><NotificationsPage /></ProtectedRoute>
      </Route>
      <Route path="/referral">
        <ProtectedRoute><ReferralPage /></ProtectedRoute>
      </Route>
      <Route path="/support">
        <ProtectedRoute><SupportPage /></ProtectedRoute>
      </Route>
      <Route path="/settings">
        <ProtectedRoute><SettingsPage /></ProtectedRoute>
      </Route>
      <Route path="/kyc">
        <ProtectedRoute><KycPage /></ProtectedRoute>
      </Route>

      {/* Public pages */}
      <Route path="/download" component={DownloadPage} />

      {/* Admin Routes */}
      <Route path="/admin">
        <ProtectedRoute adminOnly><AdminDashboard /></ProtectedRoute>
      </Route>
      <Route path="/admin/users">
        <ProtectedRoute adminOnly><AdminUsers /></ProtectedRoute>
      </Route>
      <Route path="/admin/users/:id">
        <ProtectedRoute adminOnly><AdminUserDetail /></ProtectedRoute>
      </Route>
      <Route path="/admin/roles">
        <ProtectedRoute adminOnly><AdminRoles /></ProtectedRoute>
      </Route>
      <Route path="/admin/kyc">
        <ProtectedRoute adminOnly><AdminKYC /></ProtectedRoute>
      </Route>
      <Route path="/admin/orders">
        <ProtectedRoute adminOnly><AdminOrders /></ProtectedRoute>
      </Route>
      <Route path="/admin/trades">
        <ProtectedRoute adminOnly><AdminTrades /></ProtectedRoute>
      </Route>
      <Route path="/admin/markets">
        <ProtectedRoute adminOnly><AdminMarkets /></ProtectedRoute>
      </Route>
      <Route path="/admin/coins">
        <ProtectedRoute adminOnly><AdminCoins /></ProtectedRoute>
      </Route>
      <Route path="/admin/analytics">
        <ProtectedRoute adminOnly><AdminAnalytics /></ProtectedRoute>
      </Route>
      <Route path="/admin/reports">
        <ProtectedRoute adminOnly><AdminReports /></ProtectedRoute>
      </Route>
      <Route path="/admin/finance">
        <ProtectedRoute adminOnly><AdminFinancePage /></ProtectedRoute>
      </Route>
      <Route path="/admin/treasury">
        <ProtectedRoute adminOnly><AdminTreasuryPage /></ProtectedRoute>
      </Route>
      <Route path="/admin/wallets">
        <ProtectedRoute adminOnly><AdminWallets /></ProtectedRoute>
      </Route>
      <Route path="/admin/deposits">
        <ProtectedRoute adminOnly><AdminDepositsPage /></ProtectedRoute>
      </Route>
      <Route path="/admin/withdrawals">
        <ProtectedRoute adminOnly><AdminWithdrawalsPage /></ProtectedRoute>
      </Route>
      <Route path="/admin/fees">
        <ProtectedRoute adminOnly><AdminFees /></ProtectedRoute>
      </Route>
      <Route path="/admin/vip">
        <ProtectedRoute adminOnly><AdminVipPage /></ProtectedRoute>
      </Route>
      <Route path="/admin/referrals">
        <ProtectedRoute adminOnly><AdminReferrals /></ProtectedRoute>
      </Route>
      <Route path="/admin/settings">
        <ProtectedRoute adminOnly><AdminSettings /></ProtectedRoute>
      </Route>
      <Route path="/admin/audit-logs">
        <ProtectedRoute adminOnly><AdminAuditLogs /></ProtectedRoute>
      </Route>
      <Route path="/admin/engine">
        <ProtectedRoute adminOnly><AdminEnginePage /></ProtectedRoute>
      </Route>
      <Route path="/admin/feature-flags">
        <ProtectedRoute adminOnly><AdminFeatureFlagsPage /></ProtectedRoute>
      </Route>
      <Route path="/admin/settings-history">
        <ProtectedRoute adminOnly><AdminSettingsHistoryPage /></ProtectedRoute>
      </Route>
      <Route path="/admin/notifications">
        <ProtectedRoute adminOnly><AdminNotificationsPage /></ProtectedRoute>
      </Route>
      <Route path="/admin/risk">
        <ProtectedRoute adminOnly><AdminRiskPage /></ProtectedRoute>
      </Route>
      <Route path="/admin/surveillance">
        <ProtectedRoute adminOnly><AdminSurveillancePage /></ProtectedRoute>
      </Route>
      <Route path="/admin/compliance">
        <ProtectedRoute adminOnly><AdminCompliancePage /></ProtectedRoute>
      </Route>
      <Route path="/admin/health">
        <ProtectedRoute adminOnly><AdminHealthPage /></ProtectedRoute>
      </Route>
      <Route path="/admin/system">
        <ProtectedRoute adminOnly><AdminSystemPage /></ProtectedRoute>
      </Route>
      <Route path="/admin/monitoring">
        <ProtectedRoute adminOnly><AdminMonitoring /></ProtectedRoute>
      </Route>
      <Route path="/admin/cms">
        <ProtectedRoute adminOnly><AdminCms /></ProtectedRoute>
      </Route>
      <Route path="/admin/support">
        <ProtectedRoute adminOnly><AdminSupport /></ProtectedRoute>
      </Route>
      <Route path="/admin/media">
        <ProtectedRoute adminOnly><AdminMedia /></ProtectedRoute>
      </Route>
      <Route path="/admin/security-center">
        <ProtectedRoute adminOnly><AdminSecurityCenter /></ProtectedRoute>
      </Route>
      <Route path="/admin/developer">
        <ProtectedRoute adminOnly><AdminDeveloper /></ProtectedRoute>
      </Route>
      <Route path="/admin/backups">
        <ProtectedRoute adminOnly><AdminBackups /></ProtectedRoute>
      </Route>

      {/* Admin Blockchain Routes */}
      <Route path="/admin/blockchain">
        <ProtectedRoute adminOnly><AdminBlockchainPage /></ProtectedRoute>
      </Route>
      <Route path="/admin/blockchain/networks">
        <ProtectedRoute adminOnly><AdminBlockchainNetworksPage /></ProtectedRoute>
      </Route>
      <Route path="/admin/blockchain/nodes">
        <ProtectedRoute adminOnly><AdminBlockchainNodesPage /></ProtectedRoute>
      </Route>
      <Route path="/admin/blockchain/deposits">
        <ProtectedRoute adminOnly><AdminBlockchainDepositsPage /></ProtectedRoute>
      </Route>
      <Route path="/admin/blockchain/withdrawals">
        <ProtectedRoute adminOnly><AdminBlockchainWithdrawalsPage /></ProtectedRoute>
      </Route>
      <Route path="/admin/blockchain/treasury">
        <ProtectedRoute adminOnly><AdminBlockchainTreasuryPage /></ProtectedRoute>
      </Route>
      <Route path="/admin/blockchain/listings">
        <ProtectedRoute adminOnly><AdminBlockchainListingsPage /></ProtectedRoute>
      </Route>
      <Route path="/admin/blockchain/gas">
        <ProtectedRoute adminOnly><AdminBlockchainGasPage /></ProtectedRoute>
      </Route>
      <Route path="/admin/blockchain/logs">
        <ProtectedRoute adminOnly><AdminBlockchainLogsPage /></ProtectedRoute>
      </Route>

      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
            <Router />
          </WouterRouter>
          <Toaster />
        </TooltipProvider>
      </QueryClientProvider>
    </ThemeProvider>
  );
}

export default App;
