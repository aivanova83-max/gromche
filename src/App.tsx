import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Index from "./pages/Index";
import Legal from "./pages/Legal";
import LegalAnnexAuthors from "./pages/LegalAnnexAuthors";
import LegalArchiveOffer20260227 from "./pages/LegalArchiveOffer20260227";
import Events from "./pages/Events";
import EventsLanding from "./pages/EventsLanding";
import EventFolk from "./pages/EventFolk";
import EventKudaleto from "./pages/EventKudaleto";
import RamenkiOpen from "./pages/RamenkiOpen";
import Zapis from "./pages/Zapis";
import Loyalty from "./pages/Loyalty";
import Faq from "./pages/Faq";
import Songs from "./pages/Songs";
import SongsRunit26 from "./pages/SongsRunit26";
import SongsEvents from "./pages/SongsEvents";
import SongsFilms26 from "./pages/SongsFilms26";
import Songs75days from "./pages/Songs75days";
import SongsAuthors from "./pages/SongsAuthors";
import SongsTarusa from "./pages/SongsTarusa";
import Songs1912 from "./pages/Songs1912";
import Songs2312 from "./pages/Songs2312";
import SongsNewyear from "./pages/SongsNewyear";
import DesignSystem from "./pages/DesignSystem";
import NotFound from "./pages/NotFound";
import { useYandexMetrika } from "@/hooks/useYandexMetrika";

const MetrikaTracker = () => { useYandexMetrika(); return null; };

const ScrollToHash = () => {
  const { hash } = useLocation();
  useEffect(() => {
    if (!hash) return;
    const timer = setTimeout(() => {
      const el = document.querySelector(hash);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }, 100);
    return () => clearTimeout(timer);
  }, [hash]);
  return null;
};

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <MetrikaTracker />
        <ScrollToHash />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/events" element={<EventsLanding />} />
          <Route path="/events/mother" element={<Events />} />
          <Route path="/events/folk" element={<EventFolk />} />
          <Route path="/events/kudaleto" element={<EventKudaleto />} />
          <Route path="/ramenkiopen" element={<RamenkiOpen />} />
          <Route path="/zapis" element={<Zapis />} />
          <Route path="/loyalty" element={<Loyalty />} />
          <Route path="/faq" element={<Faq />} />
          <Route path="/legal" element={<Legal />} />
          <Route path="/legal/annex_authors" element={<LegalAnnexAuthors />} />
          <Route path="/legal/archive/offer-2026-02-27" element={<LegalArchiveOffer20260227 />} />
          <Route path="/songs/folk" element={<Songs />} />
          <Route path="/songs/runit26" element={<SongsRunit26 />} />
          <Route path="/songs/1" element={<SongsEvents />} />
          <Route path="/songs/films26" element={<SongsFilms26 />} />
          <Route path="/songs/75days" element={<Songs75days />} />
          <Route path="/songs/authors" element={<SongsAuthors />} />
          <Route path="/songs/tarusa" element={<SongsTarusa />} />
          <Route path="/songs/23.12" element={<Songs2312 />} />
          <Route path="/19.12" element={<Songs1912 />} />
          <Route path="/newyear" element={<SongsNewyear />} />
          <Route path="/design-system" element={<DesignSystem />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
