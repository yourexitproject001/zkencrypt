import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Web3Provider } from "@/contexts/Web3Context";
import { ThreeBackground } from "@/components/ThreeBackground";
import Home from "@/pages/home";
import DApp from "@/pages/dapp";
import Docs from "@/pages/docs";
import FHEEndpoints from "@/pages/fhe";
import PrivacyMixer from "@/pages/mixer";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home}/>
      <Route path="/dapp" component={DApp}/>
      <Route path="/docs" component={Docs}/>
      <Route path="/fhe" component={FHEEndpoints}/>
      <Route path="/mixer" component={PrivacyMixer}/>
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Web3Provider>
          <ThreeBackground />
          <Toaster />
          <Router />
        </Web3Provider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
