import type { Metadata } from "next";

import { cn } from "@/lib/utils";

import { manrope } from "../../_components/fonts";
import { PrimaryNav } from "../../_components/primary-nav";
import { CaseToc } from "../../_components/case-toc";
import { CaseSection } from "../../_components/case-section";
import { CaseNavFooter } from "../../_components/case-nav-footer";
import { CaseFooter } from "../../_components/case-footer";
import { getCaseStudyNav } from "../../_components/case-study-order";

import { CaseHero } from "../../_components/case-hero";
import { OutcomeSummary, ProfilePreview } from "./_components/hero";
import { DemoLabel, Figure } from "./_components/primitives";
import { productVars } from "./_components/product-palette";
import { InheritedProblems, OwnershipMap, PlatformStrip } from "./_diagrams/strategy";
import { CadenceStrip, DecisionFramework } from "./_diagrams/framework";
import { ClickReduction, InteractionSpec, RebuildVsRetain } from "./_diagrams/navigation";
import { ProfileMapping } from "./_diagrams/profile-mapping";
import { AdoptionChain, CrossProduct, FormPattern, Outcomes } from "./_diagrams/system";
import { CaseloadGrid } from "./_demos/caseload-grid";
import { HistoryCompare } from "./_demos/history-compare";

/**
 * Monster Works modernization case study (formerly the v2 draft).
 * The previous version is preserved at /case-studies/monster-modernization-v1.
 *
 * Everything this page owns lives in this folder; it only imports shared
 * app/_components without changing them.
 *
 * Reconstructed screens and demos are labeled as such on the page and use
 * representative data.
 */
export const metadata: Metadata = {
  title: "Monster Works Modernization | Alex Sun",
  description: "Case study on modernizing the Monster Works casework platform.",
  icons: { icon: "/portfolio-import/favicon.png" },
  robots: { index: false, follow: false },
};

const RESUME_URL =
  "https://docs.google.com/document/d/1qfTNVm7pdK8m5son9igaz1lhZs7LPSXb/edit?usp=drive_link&ouid=101666787535519743600&rtpof=true&sd=true";

const NAV_LINKS = [
  { label: "Case Studies", href: "/#work" },
  { label: "About", href: "/about" },
];

const TOC_ITEMS = [
  { href: "#role", label: "Platform & Role" },
  { href: "#why", label: "The Problem" },
  { href: "#strategy", label: "Approach" },
  { href: "#navigation", label: "Navigation" },
  { href: "#customer-profile", label: "Customer Profile" },
  { href: "#tables", label: "Tables" },
  { href: "#history", label: "History" },
  { href: "#forms", label: "Forms & Components" },
  { href: "#reach", label: "Second Product" },
  { href: "#outcomes", label: "Outcomes" },
];

export default function MonsterModernizationV2Page() {
  const { prev, next } = getCaseStudyNav("/case-studies/monster-modernization");

  return (
    <div
      className={cn("portfolio-import bg-white selection:bg-[#FF5733] selection:text-white", manrope.className)}
      style={productVars}
    >
      <a
        href="#main-content"
        className="fixed top-3 left-3 z-[1100] -translate-y-[150%] bg-[#0F172A] px-3.5 py-2.5 font-bold text-white no-underline focus:translate-y-0"
      >
        Skip to main content
      </a>

      <PrimaryNav brandHref="/#top" links={NAV_LINKS} resume={{ href: RESUME_URL }} />
      <CaseToc items={TOC_ITEMS} />

      <main id="main-content">
        <CaseHero
          tag="Monster Government Solutions"
          title="Modernizing a live casework platform."
          intro={
            <>
              When I joined, Monster Works had been in development for more than three years, and its navigation was
              already deep and crowded. Working with Engineering and Product Owners, we modernized it in pieces: we rebuilt
              the navigation, improved components and forms as capacity allowed, and left some low-use areas as they
              were.
            </>
          }
          pills={["Enterprise Modernization", "Information Architecture", "Design Systems", "Cross-Functional Collaboration"]}
          pillBackground="#FFFFFF"
          meta={[
            { label: "Role", value: "UX Manager" },
            { label: "Domain", value: "Public Sector / GovTech" },
          ]}
        />

        <CaseSection
          id="role"
          heading="The platform supported daily casework in two states."
          className="border-t-0"
        >
          <p>
            Caseworkers used Monster Works to assess job seekers, coordinate services, and place people in jobs. The
            same product supported different program rules in Ohio and Michigan.
          </p>
          <p>
            I was one of four designers on the platform. I was responsible for the navigation and information
            architecture, and for the patterns we used for tables, change history, forms, and components.
          </p>
          <OutcomeSummary />
          <ProfilePreview />
          <PlatformStrip />
          <OwnershipMap />
        </CaseSection>

        <CaseSection id="why" heading="The navigation was too deep and too wide." tone="surface">
          <p>
            Monster Works had been in development for more than three years when I joined, and the navigation was
            already complex. Two problems added clicks to routine work: hierarchies that reached six levels deep, and
            rows of tabs too wide for the screen.
          </p>
          <InheritedProblems />
        </CaseSection>

        <CaseSection id="strategy" heading="Not every area needed the same level of modernization.">
          <p>
            Modernization happened alongside feature work rather than as a separate project. For each part of the
            product, we weighed how often it was used, how hard it would be to change, and how much risk it carried,
            then chose one of four approaches.
          </p>
          <DecisionFramework />
          <CadenceStrip />
          <p className="!mt-10">
            The information architecture depended on Product Owners&apos; knowledge of the domain. Engineering helped us
            find solutions that were technically feasible, and Product Owners, designers, and engineers agreed on final
            designs together. Engineering capacity and feature commitments limited what we could take on at once, so we
            put independent improvements in the backlog and planned larger changes more carefully.
          </p>
        </CaseSection>

        <CaseSection
          id="navigation"
          heading="The primary navigation needed a full rebuild."
          tone="surface"
        >
          <p>
            Fixing individual menus wouldn&apos;t have reduced the depth or the number of destinations, and any new
            functionality would have made both worse. I redesigned the navigation structure so it was flatter and grouped related menu
            categories together.
          </p>
          <ClickReduction />
          <RebuildVsRetain />
          <InteractionSpec />
        </CaseSection>

        <CaseSection id="customer-profile" heading="Sixteen sections became six groups.">
          <p>
            Each of the sixteen sections was a separate navigation destination. We grouped them by purpose into six
            categories, so related information lived in one place.
          </p>
          <ProfileMapping />
        </CaseSection>

        <CaseSection id="tables" heading="Tables had to work for large caseloads." tone="surface">
          <p>I defined the table interaction patterns and recommended AG Grid to build them on.</p>
          <Figure label="Caseload table" kind="Reconstruction">
            <DemoLabel>Edit a status, select rows to update them together, change the density, or drag a column.</DemoLabel>
            <CaseloadGrid />
          </Figure>
        </CaseSection>

        <CaseSection id="history" heading="Change history moved into the record.">
          <p>
            Reviewing changes to a record used to open a modal on top of it. I designed the history to expand inline
            instead, so caseworkers could check a change with the record still in view.
          </p>
          <Figure label="Modal vs. inline history" kind="Reconstruction">
            <DemoLabel>In the modernized version, click any history entry to see its field-level changes.</DemoLabel>
            <HistoryCompare />
          </Figure>
        </CaseSection>

        <CaseSection id="forms" heading="Shared patterns made later work faster." tone="surface">
          <p>
            I defined the form patterns and component standards. Engineering improved individual forms and components
            from the backlog, and new screens were built from the same reusable components, so the product became more
            consistent as work continued.
          </p>
          <FormPattern />
          <AdoptionChain />
        </CaseSection>

        <CaseSection id="reach" heading="The patterns carried over to a second product.">
          <CrossProduct />
        </CaseSection>

        <CaseSection id="outcomes" heading="Design Outcomes" tone="surface">
          <p>
            All six initiatives were implemented. The two numbers below are counts. The other results weren&apos;t
            formally measured.
          </p>
          <Outcomes />
        </CaseSection>

        <div className="px-4 sm:px-8 md:px-[max(2rem,calc((100vw-1180px)/2))]">
          <CaseNavFooter prev={prev} next={next} />
        </div>
      </main>

      <CaseFooter background="#F6F7F9" />
    </div>
  );
}
