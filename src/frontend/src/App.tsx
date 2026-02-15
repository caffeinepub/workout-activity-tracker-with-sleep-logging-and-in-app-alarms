import { createRouter, createRoute, createRootRoute, RouterProvider, Outlet } from '@tanstack/react-router';
import { useInternetIdentity } from './hooks/useInternetIdentity';
import { AppShell } from './components/AppShell';
import { AuthGate } from './components/auth/AuthGate';
import { ProfileSetupDialog } from './components/auth/ProfileSetupDialog';
import { DashboardPage } from './pages/DashboardPage';
import { ActivitiesPage } from './pages/ActivitiesPage';
import { SleepPage } from './pages/SleepPage';
import { AlarmsPage } from './pages/AlarmsPage';
import { AlarmScheduler } from './features/alarms/AlarmScheduler';
import { ThemeProvider } from 'next-themes';
import { Toaster } from '@/components/ui/sonner';

function Layout() {
  return (
    <>
      <AlarmScheduler />
      <AppShell>
        <Outlet />
      </AppShell>
    </>
  );
}

const rootRoute = createRootRoute({
  component: Layout,
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: DashboardPage,
});

const activitiesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/activities',
  component: ActivitiesPage,
});

const sleepRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/sleep',
  component: SleepPage,
});

const alarmsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/alarms',
  component: AlarmsPage,
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  activitiesRoute,
  sleepRoute,
  alarmsRoute,
]);

const router = createRouter({ routeTree });

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  const { identity } = useInternetIdentity();
  const isAuthenticated = !!identity;

  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      {isAuthenticated ? (
        <>
          <ProfileSetupDialog />
          <RouterProvider router={router} />
        </>
      ) : (
        <AuthGate />
      )}
      <Toaster />
    </ThemeProvider>
  );
}
