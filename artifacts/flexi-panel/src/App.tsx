import { Switch, Route, Router as WouterRouter } from 'wouter';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import { ProtectedRoute } from '@/components/protected-route';
import NotFound from '@/pages/not-found';

import Home from '@/pages/home';
import Login from '@/pages/login';
import Register from '@/pages/register';
import Themes from '@/pages/themes';
import Checkout from '@/pages/checkout';
import Builder from '@/pages/builder';

import DashboardHome from '@/pages/dashboard/index';
import DashboardPages from '@/pages/dashboard/pages';
import DashboardTemplates from '@/pages/dashboard/templates';
import DashboardUpgrade from '@/pages/dashboard/upgrade';
import DashboardSettings from '@/pages/dashboard/settings';

import AdminHome from '@/pages/admin/index';
import AdminUsers from '@/pages/admin/users';
import AdminPayments from '@/pages/admin/payments';
import AdminTemplates from '@/pages/admin/templates';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: { retry: false, refetchOnWindowFocus: false },
  },
});

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/themes" component={Themes} />
      <Route path="/login" component={Login} />
      <Route path="/register" component={Register} />
      <Route path="/checkout" component={Checkout} />

      <Route path="/dashboard"><ProtectedRoute><DashboardHome /></ProtectedRoute></Route>
      <Route path="/dashboard/pages"><ProtectedRoute><DashboardPages /></ProtectedRoute></Route>
      <Route path="/dashboard/templates"><ProtectedRoute><DashboardTemplates /></ProtectedRoute></Route>
      <Route path="/dashboard/upgrade"><ProtectedRoute><DashboardUpgrade /></ProtectedRoute></Route>
      <Route path="/dashboard/settings"><ProtectedRoute><DashboardSettings /></ProtectedRoute></Route>

      <Route path="/builder/:id"><ProtectedRoute><Builder /></ProtectedRoute></Route>

      <Route path="/admin"><ProtectedRoute adminOnly><AdminHome /></ProtectedRoute></Route>
      <Route path="/admin/users"><ProtectedRoute adminOnly><AdminUsers /></ProtectedRoute></Route>
      <Route path="/admin/payments"><ProtectedRoute adminOnly><AdminPayments /></ProtectedRoute></Route>
      <Route path="/admin/templates"><ProtectedRoute adminOnly><AdminTemplates /></ProtectedRoute></Route>

      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
