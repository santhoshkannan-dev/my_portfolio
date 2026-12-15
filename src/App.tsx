import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "next-themes";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import ScrollGif from "./components/ScrollGif";
import TargetCursor from "./components/TargetCursor";
import { WinterThemeProvider } from "./context/WinterThemeContext";
import WinterThemeOverlay from "./components/WinterThemeOverlay";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
      <WinterThemeProvider>
        <TooltipProvider>
          <TargetCursor
            targetSelector="a, button, [role='button'], .cursor-target"
            spinDuration={2.5}
            hideDefaultCursor={true}
            parallaxOn={true}
          />
          <WinterThemeOverlay />
          <ScrollGif />
          <Toaster />
          <Sonner />
          <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
            <Routes>
              <Route path="/" element={<Index />} />
              {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </TooltipProvider>
      </WinterThemeProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
