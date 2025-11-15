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
import BlogListing from "@/pages/blog-listing";
import BlogZKPaySphere from "@/pages/blog-zkpaysphere";
import BlogFHE from "@/pages/blog-fhe";
import BlogZKEncryptZama from "@/pages/blog-zkencrypt-zama";
import BrandAssets from "@/pages/brand-assets";
import IQ from "@/pages/iq";
import Countdown from "@/pages/countdown";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home}/>
      <Route path="/app" component={Countdown}/>
      <Route path="/dapp" component={DApp}/>
      <Route path="/docs" component={Docs}/>
      <Route path="/blog/zkencrypt-vs-zama" component={BlogZKEncryptZama}/>
      <Route path="/blog/zkpaysphere" component={BlogZKPaySphere}/>
      <Route path="/blog/fhe-production-solana" component={BlogFHE}/>
      <Route path="/blog" component={BlogListing}/>
      <Route path="/brand" component={BrandAssets}/>
      <Route path="/iq" component={IQ}/>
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
