import { type ReactNode } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ErrorBoundary } from '@/components/error-boundary';
import { SiteShell } from '@/components/site-shell';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';

import Home from '@/pages/home';
import About from '@/pages/about';
import Symptoms from '@/pages/symptoms';
import Diagnosis from '@/pages/diagnosis';
import Treatment from '@/pages/treatment';
import Preparation from '@/pages/preparation';
import Quiz from '@/pages/quiz';
import Sources from '@/pages/sources';
import Author from '@/pages/author';
import Project from '@/pages/project';
import NotFound from '@/pages/not-found';

import {
  Route,
  Switch,
  useLocation,
  Router as WouterRouter,
} from 'wouter';

const queryClient = new QueryClient();

function Router() {
  return (
    <RoutedErrorBoundary>
      <SiteShell>
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/about" component={About} />
          <Route path="/symptoms" component={Symptoms} />
          <Route path="/diagnosis" component={Diagnosis} />
          <Route path="/treatment" component={Treatment} />
          <Route path="/preparation" component={Preparation} />
          <Route path="/quiz" component={Quiz} />
          <Route path="/sources" component={Sources} />
          <Route path="/author" component={Author} />
          <Route path="/project" component={Project} />
          <Route component={NotFound} />
        </Switch>
      </SiteShell>
    </RoutedErrorBoundary>
  );
}

function RoutedErrorBoundary({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  return <ErrorBoundary resetKey={location}>{children}</ErrorBoundary>;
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