import { useState } from "react";
import { Navigation } from "./components/Navigation";
import { Hero } from "./components/Hero";
import { HowItWorks } from "./components/HowItWorks";
import { TrendingLabs } from "./components/TrendingLabs";
import { ProfilePreview } from "./components/ProfilePreview";
import { AwardsSystem } from "./components/AwardsSystem";
import { MultilingualFeature } from "./components/MultilingualFeature";
import { About } from "./components/About";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { AllExperiments } from "./components/AllExperiments";
import { LabDetail } from "./components/LabDetail";
import { PricingPage } from "./components/PricingPage";
import { LanguageProvider } from "./contexts/LanguageContext";
import { AuthProvider } from "./contexts/AuthContext";
import { ThemeProvider } from "./contexts/ThemeContext";
import { Toaster } from "./components/ui/sonner";

type Page = "home" | "all-experiments" | "lab-detail" | "pricing" | "about";

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>("home");
  const [selectedLabId, setSelectedLabId] = useState<string>("");

  const handleLabClick = (labId: string) => {
    setSelectedLabId(labId);
    setCurrentPage("lab-detail");
  };

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleExploreClick = () => {
    if (currentPage === "home") {
      scrollToSection("trending");
    } else {
      setCurrentPage("all-experiments");
    }
  };

  const handleAboutClick = () => {
    if (currentPage === "home") {
      scrollToSection("about");
    } else {
      setCurrentPage("about");
    }
  };

  return (
    <ThemeProvider>
      <LanguageProvider>
        <AuthProvider>
          <div className="min-h-screen bg-background">
            {currentPage === "home" ? (
              <>
                <Navigation 
                  onPricingClick={() => setCurrentPage("pricing")}
                  onExploreClick={handleExploreClick}
                  onAboutClick={handleAboutClick}
                  onHomeClick={() => setCurrentPage("home")}
                />
                <Hero />
                <HowItWorks />
                <TrendingLabs 
                  onViewAll={() => setCurrentPage("all-experiments")}
                  onLabClick={handleLabClick}
                />
                <ProfilePreview />
                <AwardsSystem />
                <MultilingualFeature />
                <About />
                <Contact />
                <Footer />
              </>
            ) : currentPage === "all-experiments" ? (
              <>
                <Navigation 
                  onPricingClick={() => setCurrentPage("pricing")}
                  onExploreClick={handleExploreClick}
                  onAboutClick={handleAboutClick}
                  onHomeClick={() => setCurrentPage("home")}
                />
                <AllExperiments 
                  onBack={() => setCurrentPage("home")}
                  onLabClick={handleLabClick}
                />
                <Footer />
              </>
            ) : currentPage === "lab-detail" ? (
              <>
                <Navigation 
                  onPricingClick={() => setCurrentPage("pricing")}
                  onExploreClick={handleExploreClick}
                  onAboutClick={handleAboutClick}
                  onHomeClick={() => setCurrentPage("home")}
                />
                <LabDetail 
                  labId={selectedLabId}
                  onBack={() => setCurrentPage("all-experiments")}
                />
                <Footer />
              </>
            ) : currentPage === "pricing" ? (
              <>
                <Navigation 
                  onPricingClick={() => setCurrentPage("pricing")}
                  onExploreClick={handleExploreClick}
                  onAboutClick={handleAboutClick}
                  onHomeClick={() => setCurrentPage("home")}
                />
                <PricingPage onBack={() => setCurrentPage("home")} />
                <Footer />
              </>
            ) : currentPage === "about" ? (
              <>
                <Navigation 
                  onPricingClick={() => setCurrentPage("pricing")}
                  onExploreClick={handleExploreClick}
                  onAboutClick={handleAboutClick}
                  onHomeClick={() => setCurrentPage("home")}
                />
                <div className="pt-16">
                  <About />
                  <Contact />
                </div>
                <Footer />
              </>
            ) : null}
            <Toaster />
          </div>
        </AuthProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
}
