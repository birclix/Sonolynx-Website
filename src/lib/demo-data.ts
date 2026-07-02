/**
 * Static demo data used by the marketing site product mockups
 * and the subscription dashboard preview.
 */

export type StudyStatus = "Imported" | "In Progress" | "Review" | "Signed" | "Transmitted";

export interface DemoStudy {
  id: string;
  patient: string;
  mrn: string;
  study: string;
  priority: "Routine" | "Urgent" | "STAT";
  status: StudyStatus;
  time: string;
}

export const DEMO_WORKLIST: DemoStudy[] = [
  {
    id: "S-10241",
    patient: "Amelia Carter",
    mrn: "MRN-44102",
    study: "Abdomen US",
    priority: "Routine",
    status: "In Progress",
    time: "09:12",
  },
  {
    id: "S-10242",
    patient: "Noah Bennett",
    mrn: "MRN-44103",
    study: "Thyroid US",
    priority: "Urgent",
    status: "Imported",
    time: "09:24",
  },
  {
    id: "S-10243",
    patient: "Priya Shah",
    mrn: "MRN-44104",
    study: "OB 2nd Tri",
    priority: "Routine",
    status: "Review",
    time: "09:35",
  },
  {
    id: "S-10244",
    patient: "Marcus Lee",
    mrn: "MRN-44105",
    study: "Vascular LE",
    priority: "STAT",
    status: "Signed",
    time: "09:48",
  },
  {
    id: "S-10245",
    patient: "Elena Rossi",
    mrn: "MRN-44106",
    study: "Abdomen US",
    priority: "Routine",
    status: "Transmitted",
    time: "10:02",
  },
];

export const DEMO_WORKSHEET = {
  patient: "Amelia Carter",
  exam: "Abdomen Ultrasound",
  fields: [
    { label: "Liver", value: "Mildly enlarged, increased echogenicity" },
    { label: "Gallbladder", value: "Mobile stones, wall normal" },
    { label: "CBD", value: "5 mm" },
    { label: "Kidneys", value: "Normal size and echogenicity bilaterally" },
    { label: "Spleen", value: "Normal" },
    { label: "Impression", value: "Hepatic steatosis with cholelithiasis" },
  ],
  autoSave: "Saved 12s ago",
};

export const DEMO_REPORT = {
  title: "Abdominal Ultrasound Report",
  patient: "Amelia Carter • MRN-44102 • F • 47y",
  indication: "RUQ pain, evaluate biliary system",
  findings:
    "The liver is mildly enlarged with increased echogenicity consistent with hepatic steatosis. The gallbladder contains mobile stones without wall thickening or pericholecystic fluid. CBD measures 5 mm. Both kidneys are normal in size and echogenicity. Spleen is normal. No ascites.",
  impression: "1. Hepatic steatosis. 2. Cholelithiasis without evidence of acute cholecystitis.",
  signedBy: "Dr. R. Patel, Radiologist",
  hl7: "Sent successfully · ACK received 10:04",
};

export const DEMO_ADMIN = {
  studiesToday: 142,
  pendingReview: 18,
  hl7Success: 99.4,
  avgTurnaroundMin: 42,
};

export const DEMO_USAGE = {
  studiesUsed: 218,
  studiesLimit: 500,
  usersUsed: 4,
  usersLimit: 5,
  aiCreditsUsed: 312,
  aiCreditsLimit: 1000,
  hl7Used: 0,
  hl7Limit: 0,
  storageUsedGb: 6.4,
  storageLimitGb: 25,
  nextRenewal: "June 14, 2027",
  billingInterval: "Monthly" as const,
  currentPlan: "clinic" as const,
  status: "active" as const,
};

export const DEMO_BILLING_HISTORY = [
  {
    id: "INV-2027-001",
    date: "Jan 14, 2027",
    amount: "$99.00",
    status: "Paid",
    plan: "Individual (Monthly)",
  },
  {
    id: "INV-2027-002",
    date: "Feb 14, 2027",
    amount: "$399.00",
    status: "Paid",
    plan: "Clinic (Monthly)",
  },
  {
    id: "INV-2027-003",
    date: "Mar 14, 2027",
    amount: "$799.00",
    status: "Paid",
    plan: "Enterprise (Monthly)",
  },
];
