import { lazy, Suspense, useMemo, useState } from "react";
import { SITE, type ProjectItem } from "./site";
import { useActiveSection } from "./useActiveSection";
import { useDeviceProfile } from "./useDeviceProfile";
import { useLenisScroll } from "./useLenisScroll";
import { useReducedMotion } from "./useReducedMotion";
import { SkipLink } from "./SkipLink";
import { Navbar } from "./Navbar";
import { MobileMenu } from "./MobileMenu";
import { Footer } from "./Footer";
import { HeroSection } from "./HeroSection";
import { WorkSection } from "./WorkSection";
import { AboutSection } from "./AboutSection";
import { AchievementsSection } from "./AchievementsSection";
import { ContactSection } from "./ContactSection";
import { TechnologyUniverseSection } from "./TechnologyUniverseSection";
import { PortfolioQuerySection } from "./PortfolioQuerySection";
import {
  CredentialsSection,
  ExploreSection,
  FrequentlyAskedSection,
  ProjectGallerySection,
} from "./PortfolioChapters";
import {
  CommunitySection,
  ExperienceSection,
  InterestsSection,
  SummarySection,
} from "./ProfileSections";
import { CustomCursor } from "./CustomCursor";
import { ScrollProgress } from "./ScrollProgress";

const ProjectModal = lazy(() =>
  import("./ProjectModal").then((m) => ({
    default: m.ProjectModal,
  }))
);

export function App() {
  const reducedMotion = useReducedMotion();
  const { isMobile, isTouch } = useDeviceProfile();

  const sectionIds = useMemo(
    () => ["home", ...SITE.nav.map((item) => item.id), "page-end"],
    []
  );
  const activeSection = useActiveSection(sectionIds);

  useLenisScroll(reducedMotion);

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const [selectedTechnologyId, setSelectedTechnologyId] = useState<
    string | null
  >(null);

  const handleOpenProjectById = (projectId: string) => {
    const found = SITE.projects.find((p) => p.id === projectId) ?? null;
    if (found) setSelectedProject(found);
  };

  const handleSelectTechnology = (technologyId: string | null) => {
    setSelectedTechnologyId(technologyId);
  };

  return (
    <div className="site-shell relative min-h-screen">
      <SkipLink />

      <Navbar
        activeSection={activeSection}
        onOpenMobileMenu={() => setMobileMenuOpen(true)}
        mobileMenuOpen={mobileMenuOpen}
      />

      <MobileMenu
        open={mobileMenuOpen}
        activeSection={activeSection}
        onClose={() => setMobileMenuOpen(false)}
      />

      <main id="main-content" tabIndex={-1}>
        <HeroSection
          reducedMotion={reducedMotion}
        />

        <AboutSection reducedMotion={reducedMotion} />

        <WorkSection
          onSelectProject={setSelectedProject}
          reducedMotion={reducedMotion}
          isTouch={isTouch || isMobile}
        />

        <PortfolioQuerySection />

        <TechnologyUniverseSection
          selectedTechnologyId={selectedTechnologyId}
          reducedMotion={reducedMotion}
          onSelectTechnology={handleSelectTechnology}
          onOpenProject={handleOpenProjectById}
        />

        <ExperienceSection onOpenProject={handleOpenProjectById} />

        <CredentialsSection />

        <AchievementsSection
          reducedMotion={reducedMotion}
          onOpenProjectById={handleOpenProjectById}
        />

        <CommunitySection />

        <ProjectGallerySection onOpenProject={handleOpenProjectById} />

        <InterestsSection />

        <SummarySection />

        <ExploreSection />

        <FrequentlyAskedSection />

        <ContactSection
          reducedMotion={reducedMotion}
        />
      </main>

      <Footer />

      <Suspense fallback={null}>
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      </Suspense>
      <ScrollProgress />
      <CustomCursor disabled={isTouch || isMobile || reducedMotion} />
    </div>
  );
}

export default App;
