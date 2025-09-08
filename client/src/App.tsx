import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "./pages/not-found";
import Home from "./pages/Home";
import AdminPanel from "./pages/admin/AdminPanel";
import PuzzleMirrors from "./pages/products/PuzzleMirrors";
import BigLightMirrors from "./pages/products/BigLightMirrors";
import ConsoleFframes from "./pages/products/ConsoleFframes";
import DeformedMirrors from "./pages/products/DeformedMirrors";
import DoubleGlass from "./pages/products/DoubleGlass";
import SecurityGlass from "./pages/products/SecurityGlass";
import TexturedGlass from "./pages/products/TexturedGlass";
import GlassHinges from "./pages/products/GlassHinges";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/admin" component={AdminPanel} />
      <Route path="/products/puzzle-mirrors" component={PuzzleMirrors} />
      <Route path="/products/big-light-mirrors" component={BigLightMirrors} />
      <Route path="/products/console-frames" component={ConsoleFframes} />
      <Route path="/products/deformed-mirrors" component={DeformedMirrors} />
      <Route path="/products/double-glass" component={DoubleGlass} />
      <Route path="/products/security-glass" component={SecurityGlass} />
      <Route path="/products/textured-glass" component={TexturedGlass} />
      <Route path="/products/glass-hinges" component={GlassHinges} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
