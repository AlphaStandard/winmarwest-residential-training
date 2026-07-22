import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { useEffect } from "react";
import { Route, Switch, useLocation } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";

/** Scrolls the window to the top whenever the route path changes. */
function ScrollToTop() {
  const [location] = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [location]);
  return null;
}

// Module 01 — Foundation Knowledge
import FoundationModule from "./pages/FoundationModule";
import FoundationQuizPage from "./pages/FoundationQuizPage";
import FoundationTestPage from "./pages/FoundationTestPage";

// Module 02 — Basement & Slab Work
import BasementModule from "./pages/BasementModule";
import BasementQuizPage from "./pages/BasementQuizPage";
import BasementTestPage from "./pages/BasementTestPage";

// Module 03 — Crawlspace Systems
import CrawlspaceModule from "./pages/CrawlspaceModule";
import CrawlspaceQuizPage from "./pages/CrawlspaceQuizPage";
import CrawlspaceTestPage from "./pages/CrawlspaceTestPage";

// Module 04 — Basic Framing
import FramingModule from "./pages/FramingModule";
import FramingQuizPage from "./pages/FramingQuizPage";
import FramingTestPage from "./pages/FramingTestPage";

// Module 05 — Steel Stud Framing
import SteelStudModule from "./pages/SteelStudModule";
import SteelStudQuizPage from "./pages/SteelStudQuizPage";
import SteelStudTestPage from "./pages/SteelStudTestPage";

// Module 06 — Structural Identification
import StructuralModule from "./pages/StructuralModule";
import StructuralQuizPage from "./pages/StructuralQuizPage";
import StructuralTestPage from "./pages/StructuralTestPage";

// Module 07 — Rough-In Plumbing
import RoughPlumbingModule from "./pages/RoughPlumbingModule";
import RoughPlumbingQuizPage from "./pages/RoughPlumbingQuizPage";
import RoughPlumbingTestPage from "./pages/RoughPlumbingTestPage";

// Module 08 — Rough-In Electrical
import RoughElectricalModule from "./pages/RoughElectricalModule";
import RoughElectricalQuizPage from "./pages/RoughElectricalQuizPage";
import RoughElectricalTestPage from "./pages/RoughElectricalTestPage";

// Module 09 — Insulation Installation (original Module 1)
import TrainingModule from "./pages/TrainingModule";
import QuizPage from "./pages/QuizPage";
import TestPage from "./pages/TestPage";

// Module 10 — Vapour Barrier
import VapourBarrierModule from "./pages/VapourBarrierModule";
import VapourBarrierQuizPage from "./pages/VapourBarrierQuizPage";
import VapourBarrierTestPage from "./pages/VapourBarrierTestPage";

// Module 11 — Drywall Installation (original Module 2)
import DrywallModule from "./pages/DrywallModule";
import DrywallQuizPage from "./pages/DrywallQuizPage";
import DrywallTestPage from "./pages/DrywallTestPage";

// Module 12 — Fire-Rated Assemblies (original Module 3)
import FireRatedModule from "./pages/FireRatedModule";
import FireRatedQuizPage from "./pages/FireRatedQuizPage";
import FireRatedTestPage from "./pages/FireRatedTestPage";

// Module 13 — Drywall Finishing
import DrywallFinishModule from "./pages/DrywallFinishModule";
import DrywallFinishQuizPage from "./pages/DrywallFinishQuizPage";
import DrywallFinishTestPage from "./pages/DrywallFinishTestPage";

// Module 14 — Drywall Texture
import TextureModule from "./pages/TextureModule";
import TextureQuizPage from "./pages/TextureQuizPage";
import TextureTestPage from "./pages/TextureTestPage";

// Module 15 — Primer & Painting
import PaintingModule from "./pages/PaintingModule";
import PaintingQuizPage from "./pages/PaintingQuizPage";
import PaintingTestPage from "./pages/PaintingTestPage";

// Module 16 — Floor Sheathing & Underlay
import FloorSheathingModule from "./pages/FloorSheathingModule";
import FloorSheathingQuizPage from "./pages/FloorSheathingQuizPage";
import FloorSheathingTestPage from "./pages/FloorSheathingTestPage";

// Module 17 — Flooring Installation
import FlooringModule from "./pages/FlooringModule";
import FlooringQuizPage from "./pages/FlooringQuizPage";
import FlooringTestPage from "./pages/FlooringTestPage";

// Module 18 — Basic Carpentry
import CarpentryModule from "./pages/CarpentryModule";
import CarpentryQuizPage from "./pages/CarpentryQuizPage";
import CarpentryTestPage from "./pages/CarpentryTestPage";

// Module 19 — Ceramic Tile
import TileModule from "./pages/TileModule";
import TileQuizPage from "./pages/TileQuizPage";
import TileTestPage from "./pages/TileTestPage";

// Module 20 — Cabinets & Vanities
import CabinetsModule from "./pages/CabinetsModule";
import CabinetsQuizPage from "./pages/CabinetsQuizPage";
import CabinetsTestPage from "./pages/CabinetsTestPage";

// Module 21 — Plumbing Fixtures
import PlumbingFixturesModule from "./pages/PlumbingFixturesModule";
import PlumbingFixturesQuizPage from "./pages/PlumbingFixturesQuizPage";
import PlumbingFixturesTestPage from "./pages/PlumbingFixturesTestPage";

// Module 22 — Suspended Ceilings
import SuspendedCeilingModule from "./pages/SuspendedCeilingModule";
import SuspendedCeilingQuizPage from "./pages/SuspendedCeilingQuizPage";
import SuspendedCeilingTestPage from "./pages/SuspendedCeilingTestPage";

// Module 23 — HVAC General Knowledge
import HVACModule from "./pages/HVACModule";
import HVACQuizPage from "./pages/HVACQuizPage";
import HVACTestPage from "./pages/HVACTestPage";

// Module 24 — Central Vacuum Systems
import CentralVacuumModule from "./pages/CentralVacuumModule";
import CentralVacuumQuizPage from "./pages/CentralVacuumQuizPage";
import CentralVacuumTestPage from "./pages/CentralVacuumTestPage";

// Module 25 — Siding
import SidingModule from "./pages/SidingModule";
import SidingQuizPage from "./pages/SidingQuizPage";
import SidingTestPage from "./pages/SidingTestPage";

// Module 26 — Roofing
import RoofingModule from "./pages/RoofingModule";
import RoofingQuizPage from "./pages/RoofingQuizPage";
import RoofingTestPage from "./pages/RoofingTestPage";

// Module 27 — Gutters, Soffit & Fascia
import GutterModule from "./pages/GutterModule";
import GutterQuizPage from "./pages/GutterQuizPage";
import GutterTestPage from "./pages/GutterTestPage";

// Module 28 — Decks, Fencing & Outdoor Structures
import DecksModule from "./pages/DecksModule";
import DecksQuizPage from "./pages/DecksQuizPage";
import DecksTestPage from "./pages/DecksTestPage";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />

      {/* Module 01 — Foundation Knowledge */}
      <Route path="/module/m01" component={FoundationModule} />
      <Route path="/quiz/m01" component={FoundationQuizPage} />
      <Route path="/test/m01" component={FoundationTestPage} />

      {/* Module 02 — Basement & Slab Work */}
      <Route path="/module/m02" component={BasementModule} />
      <Route path="/quiz/m02" component={BasementQuizPage} />
      <Route path="/test/m02" component={BasementTestPage} />

      {/* Module 03 — Crawlspace Systems */}
      <Route path="/module/m03" component={CrawlspaceModule} />
      <Route path="/quiz/m03" component={CrawlspaceQuizPage} />
      <Route path="/test/m03" component={CrawlspaceTestPage} />

      {/* Module 04 — Basic Framing */}
      <Route path="/module/m04" component={FramingModule} />
      <Route path="/quiz/m04" component={FramingQuizPage} />
      <Route path="/test/m04" component={FramingTestPage} />

      {/* Module 05 — Steel Stud Framing */}
      <Route path="/module/m05" component={SteelStudModule} />
      <Route path="/quiz/m05" component={SteelStudQuizPage} />
      <Route path="/test/m05" component={SteelStudTestPage} />

      {/* Module 06 — Structural Identification */}
      <Route path="/module/m06" component={StructuralModule} />
      <Route path="/quiz/m06" component={StructuralQuizPage} />
      <Route path="/test/m06" component={StructuralTestPage} />

      {/* Module 07 — Rough-In Plumbing */}
      <Route path="/module/m07" component={RoughPlumbingModule} />
      <Route path="/quiz/m07" component={RoughPlumbingQuizPage} />
      <Route path="/test/m07" component={RoughPlumbingTestPage} />

      {/* Module 08 — Rough-In Electrical */}
      <Route path="/module/m08" component={RoughElectricalModule} />
      <Route path="/quiz/m08" component={RoughElectricalQuizPage} />
      <Route path="/test/m08" component={RoughElectricalTestPage} />

      {/* Module 09 — Insulation Installation */}
      <Route path="/module/m09" component={TrainingModule} />
      <Route path="/quiz/m09" component={QuizPage} />
      <Route path="/test/m09" component={TestPage} />

      {/* Module 10 — Vapour Barrier */}
      <Route path="/module/m10" component={VapourBarrierModule} />
      <Route path="/quiz/m10" component={VapourBarrierQuizPage} />
      <Route path="/test/m10" component={VapourBarrierTestPage} />

      {/* Module 11 — Drywall Installation */}
      <Route path="/module/m11" component={DrywallModule} />
      <Route path="/quiz/m11" component={DrywallQuizPage} />
      <Route path="/test/m11" component={DrywallTestPage} />

      {/* Module 12 — Fire-Rated Assemblies */}
      <Route path="/module/m12" component={FireRatedModule} />
      <Route path="/quiz/m12" component={FireRatedQuizPage} />
      <Route path="/test/m12" component={FireRatedTestPage} />

      {/* Module 13 — Drywall Finishing */}
      <Route path="/module/m13" component={DrywallFinishModule} />
      <Route path="/quiz/m13" component={DrywallFinishQuizPage} />
      <Route path="/test/m13" component={DrywallFinishTestPage} />

      {/* Module 14 — Drywall Texture */}
      <Route path="/module/m14" component={TextureModule} />
      <Route path="/quiz/m14" component={TextureQuizPage} />
      <Route path="/test/m14" component={TextureTestPage} />

      {/* Module 15 — Primer & Painting */}
      <Route path="/module/m15" component={PaintingModule} />
      <Route path="/quiz/m15" component={PaintingQuizPage} />
      <Route path="/test/m15" component={PaintingTestPage} />

      {/* Module 16 — Floor Sheathing & Underlay */}
      <Route path="/module/m16" component={FloorSheathingModule} />
      <Route path="/quiz/m16" component={FloorSheathingQuizPage} />
      <Route path="/test/m16" component={FloorSheathingTestPage} />

      {/* Module 17 — Flooring Installation */}
      <Route path="/module/m17" component={FlooringModule} />
      <Route path="/quiz/m17" component={FlooringQuizPage} />
      <Route path="/test/m17" component={FlooringTestPage} />

      {/* Module 18 — Basic Carpentry */}
      <Route path="/module/m18" component={CarpentryModule} />
      <Route path="/quiz/m18" component={CarpentryQuizPage} />
      <Route path="/test/m18" component={CarpentryTestPage} />

      {/* Module 19 — Ceramic Tile */}
      <Route path="/module/m19" component={TileModule} />
      <Route path="/quiz/m19" component={TileQuizPage} />
      <Route path="/test/m19" component={TileTestPage} />

      {/* Module 20 — Cabinets & Vanities */}
      <Route path="/module/m20" component={CabinetsModule} />
      <Route path="/quiz/m20" component={CabinetsQuizPage} />
      <Route path="/test/m20" component={CabinetsTestPage} />

      {/* Module 21 — Plumbing Fixtures */}
      <Route path="/module/m21" component={PlumbingFixturesModule} />
      <Route path="/quiz/m21" component={PlumbingFixturesQuizPage} />
      <Route path="/test/m21" component={PlumbingFixturesTestPage} />

      {/* Module 22 — Suspended Ceilings */}
      <Route path="/module/m22" component={SuspendedCeilingModule} />
      <Route path="/quiz/m22" component={SuspendedCeilingQuizPage} />
      <Route path="/test/m22" component={SuspendedCeilingTestPage} />

      {/* Module 23 — HVAC General Knowledge */}
      <Route path="/module/m23" component={HVACModule} />
      <Route path="/quiz/m23" component={HVACQuizPage} />
      <Route path="/test/m23" component={HVACTestPage} />

      {/* Module 24 — Central Vacuum Systems */}
      <Route path="/module/m24" component={CentralVacuumModule} />
      <Route path="/quiz/m24" component={CentralVacuumQuizPage} />
      <Route path="/test/m24" component={CentralVacuumTestPage} />

      {/* Module 25 — Siding */}
      <Route path="/module/m25" component={SidingModule} />
      <Route path="/quiz/m25" component={SidingQuizPage} />
      <Route path="/test/m25" component={SidingTestPage} />

      {/* Module 26 — Roofing */}
      <Route path="/module/m26" component={RoofingModule} />
      <Route path="/quiz/m26" component={RoofingQuizPage} />
      <Route path="/test/m26" component={RoofingTestPage} />

      {/* Module 27 — Gutters, Soffit & Fascia */}
      <Route path="/module/m27" component={GutterModule} />
      <Route path="/quiz/m27" component={GutterQuizPage} />
      <Route path="/test/m27" component={GutterTestPage} />

      {/* Module 28 — Decks, Fencing & Outdoor Structures */}
      <Route path="/module/m28" component={DecksModule} />
      <Route path="/quiz/m28" component={DecksQuizPage} />
      <Route path="/test/m28" component={DecksTestPage} />

      {/* Legacy routes for backward compatibility */}
      <Route path="/module/1" component={TrainingModule} />
      <Route path="/quiz/1" component={QuizPage} />
      <Route path="/test" component={TestPage} />

      <Route path="/404" component={NotFound} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="dark">
        <TooltipProvider>
          <Toaster />
          <ScrollToTop />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
