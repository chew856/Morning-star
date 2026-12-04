/**
 * Static form catalog. Each form lives in its own file in this folder.
 *
 * To add a form: create `<slug>.ts` next to this file (copy an existing one),
 * then import it and add it to the list below. Order here is the default
 * display order in the library.
 *
 * Bulk import: you can also drop JSON files that match `FormTemplate` into
 * `src/data/forms/json/` — see `json.ts` — and they are appended automatically.
 */
import type { FormTemplate } from "@/lib/catalog/types";
import { jsonForms } from "./json";

// Staff & HR
import employmentApplication from "./employment-application";
import jobOfferLetter from "./job-offer-letter";
import onboardingChecklist from "./new-employee-onboarding-checklist";
import performanceReview from "./employee-performance-review";
import terminationLetter from "./employee-termination-letter";
import exitInterview from "./exit-interview-form";
import confidentialityAgreement from "./confidentiality-agreement";
// Volunteers
import volunteerApplication from "./volunteer-application";
import volunteerAgreement from "./volunteer-agreement-code-of-conduct";
import volunteerTimesheet from "./volunteer-timesheet";
import volunteerEmergencyContact from "./volunteer-emergency-contact-form";
// Risk & Safety
import liabilityWaiver from "./liability-waiver-release";
import assumptionOfRisk from "./assumption-of-risk-acknowledgment";
import incidentReport from "./incident-accident-report";
import medicalConsent from "./participant-medical-information-consent";
// Media
import mediaReleaseAdult from "./photo-video-media-release-adult";
import mediaReleaseMinors from "./media-release-minors";
// Fundraising & Donors
import donationForm from "./donation-form";
import pledgeForm from "./pledge-commitment-form";
import inKindReceipt from "./in-kind-donation-receipt";
import sponsorshipAgreement from "./sponsorship-agreement";
// Grants
import grantTrackingLog from "./grant-tracking-log";
import grantProgressReport from "./grant-progress-report";
import grantBudget from "./grant-project-budget-template";
// Finance
import expenseReimbursement from "./expense-reimbursement-request";
import pettyCash from "./petty-cash-request-log";
import purchaseRequest from "./purchase-request-form";
// Governance & Board
import boardApplication from "./board-member-application";
import conflictOfInterest from "./conflict-of-interest-disclosure";
// Programs
import programRegistration from "./program-registration-form";

export const staticForms: FormTemplate[] = [
  employmentApplication,
  jobOfferLetter,
  onboardingChecklist,
  performanceReview,
  terminationLetter,
  exitInterview,
  confidentialityAgreement,
  volunteerApplication,
  volunteerAgreement,
  volunteerTimesheet,
  volunteerEmergencyContact,
  liabilityWaiver,
  assumptionOfRisk,
  incidentReport,
  medicalConsent,
  mediaReleaseAdult,
  mediaReleaseMinors,
  donationForm,
  pledgeForm,
  inKindReceipt,
  sponsorshipAgreement,
  grantTrackingLog,
  grantProgressReport,
  grantBudget,
  expenseReimbursement,
  pettyCash,
  purchaseRequest,
  boardApplication,
  conflictOfInterest,
  programRegistration,
  ...jsonForms,
];
