import {
  AIParserSection,
  CTASection,
  DICOMSection,
  FAQSection,
  FeaturesSection,
  ProblemSection,
  ProductShowcase,
  SecuritySection,
  WorkflowSection,
} from "./LandingSections";
import { PricingSection } from "./Pricing";

const sectionShellStyle = {
  contentVisibility: "auto" as const,
  containIntrinsicSize: "1px 1100px",
};

export function LandingPageSections() {
  return (
    <>
      <div style={sectionShellStyle}>
        <ProblemSection />
      </div>
      <div style={sectionShellStyle}>
        <WorkflowSection />
      </div>
      <div style={sectionShellStyle}>
        <ProductShowcase />
      </div>
      <div style={sectionShellStyle}>
        <FeaturesSection />
      </div>
      <div style={sectionShellStyle}>
        <AIParserSection />
      </div>
      <div style={sectionShellStyle}>
        <DICOMSection />
      </div>
      <div style={sectionShellStyle}>
        <SecuritySection />
      </div>
      <div style={sectionShellStyle}>
        <PricingSection />
      </div>
      <div style={sectionShellStyle}>
        <FAQSection />
      </div>
      <div style={sectionShellStyle}>
        <CTASection />
      </div>
    </>
  );
}
