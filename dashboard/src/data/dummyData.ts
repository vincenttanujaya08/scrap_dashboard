// src/data/dummyData.ts

export type CandidateStatus = 
  | "Pending Review" 
  | "In Approval" 
  | "Approved" 
  | "Processing" 
  | "Completed" 
  | "Flagged" 
  | "Rejected";

export type ContainerCondition = "Good" | "Damaged" | "Moderate" | "Critical";

export type WorkflowStage =
  | "candidate_collection"
  | "trigger_review"
  | "approval_ops"
  | "approval_atasan"
  | "approval_ia"
  | "scrap_processing"
  | "validation"
  | "finalized"
  | "investigation";

export interface ScrapBatch {
  id: string; 
  startDate: string;
  completedDate?: string;
  status: "On-Going" | "Completed";
  containerIds: string[]; 
} 

export interface Candidate {
  id: string;
  containerId: string;
  condition: ContainerCondition;
  estimatedWeight: number;
  dateAdded: string;
  status: CandidateStatus;
  originalWeight?: number;
  scrapWeight?: number;
  kanibalWeight?: number;
  discrepancy?: number;
  notes?: string;
}

export interface KanibalisasiPart {
  id: string;
  name: string;
  minWeight: number;
  maxWeight: number;
}

export interface InvestigationCase {
  id: string;
  containerId: string;
  discrepancy: number;
  status: "Open" | "In Progress" | "Closed";
  notes: string;
  dateOpened: string;
}

export interface ApprovalStage {
  role: "OPS" | "Atasan OPS" | "IA";
  roleLabel: string;
  roleShort: string;
  roleDescription: string;
  verified: boolean;
  approved: boolean;
  verifiedBy?: string;
  approvedBy?: string;
  verifiedAt?: string;
  approvedAt?: string;
  rejected?: boolean;
  rejectionReason?: string;
}

export const THRESHOLD = 35;

export const getApprovedCount = (candidates: Candidate[]) => {
  return candidates.filter(c => c.status === "Approved").length; 
};

export const TODAY = new Date();
export const IS_TRIGGER_DATE = TODAY.getDate() === 1 || TODAY.getDate() === 15;

// Generate 35 Containers untuk 1 Batch Penuh (Memenuhi Syarat Hard Batching)
export const candidates: Candidate[] = Array.from({ length: 35 }, (_, i) => {
  const id = (i + 1).toString();
  const containerId = `CTN-2026-B1-${String(i + 1).padStart(3, "0")}`;
  const dateAdded = "2026-04-01";
  
  // Rincian Status:
  // 0 - 24 (25 unit): Completed (Data Berat & Kanibal lengkap)
  // 25 - 29 (5 unit): Flagged (Data Berat lengkap tapi ada selisih/investigasi)
  // 30 - 34 (5 unit): Processing (Belum input data teknis di Monitoring)

  let status: CandidateStatus = "Completed";
  let originalWeight: number | undefined = 450 + (i % 10);
  let kanibalWeight: number | undefined = 40 + (i % 5);
  let scrapWeight: number | undefined = (originalWeight || 0) - (kanibalWeight || 0);
  let discrepancy: number | undefined = 0;
  let notes = "Verified clean and finalized";

  if (i >= 25 && i < 30) {
    status = "Flagged";
    scrapWeight = (scrapWeight || 0) - 15; // Sengaja dibuat tidak cocok
    discrepancy = 15;
    notes = "Weight discrepancy detected: Needs IA check";
  } else if (i >= 30) {
    status = "Processing";
    originalWeight = undefined;
    kanibalWeight = undefined;
    scrapWeight = undefined;
    discrepancy = undefined;
    notes = "";
  }

  return {
    id,
    containerId,
    condition: (["Damaged", "Critical", "Moderate", "Good"] as const)[i % 4],
    estimatedWeight: 450,
    dateAdded,
    status,
    originalWeight,
    kanibalWeight,
    scrapWeight,
    discrepancy,
    notes,
  };
});

export const masterParts: KanibalisasiPart[] = [
  { id: "P001", name: "Engine Block", minWeight: 80, maxWeight: 120 },
  { id: "P002", name: "Transmission Unit", minWeight: 50, maxWeight: 75 },
  { id: "P003", name: "Battery Pack", minWeight: 25, maxWeight: 40 },
  { id: "P004", name: "Alternator", minWeight: 10, maxWeight: 18 },
  { id: "P005", name: "Compressor", minWeight: 15, maxWeight: 25 },
  { id: "P006", name: "Radiator", minWeight: 8, maxWeight: 15 },
  { id: "P007", name: "Starter Motor", minWeight: 5, maxWeight: 10 },
  { id: "P008", name: "Water Pump", minWeight: 3, maxWeight: 7 },
  { id: "P009", name: "Power Steering Pump", minWeight: 4, maxWeight: 8 },
  { id: "P010", name: "AC Compressor", minWeight: 6, maxWeight: 12 },
];

export const investigationCases: InvestigationCase[] = candidates
  .filter(c => c.status === "Flagged")
  .map((c, index) => ({
    id: `INV-${String(index + 1).padStart(3, "0")}`,
    containerId: c.containerId,
    discrepancy: c.discrepancy || 0,
    status: "Open",
    notes: c.notes || "Automatic investigation triggered by weight discrepancy",
    dateOpened: TODAY.toISOString().split('T')[0],
  }));

export const approvalStages: ApprovalStage[] = [
  {
    role: "OPS",
    roleLabel: "Operations Team (OPS)",
    roleShort: "OPS",
    roleDescription: "Initial field verification of container conditions",
    verified: true,
    approved: true,
    verifiedBy: "Budi Santoso",
    approvedBy: "Dewi Rahayu",
    verifiedAt: "2026-04-01 09:15",
    approvedAt: "2026-04-01 14:30",
  },
  {
    role: "Atasan OPS",
    roleLabel: "OPS Supervisor (Atasan OPS)",
    roleShort: "ATASAN",
    roleDescription: "Secondary review and formal supervisory approval",
    verified: true,
    approved: true,
    verifiedBy: "Ahmad Fauzi",
    approvedBy: "Siti Aminah",
    verifiedAt: "2026-04-02 10:00",
    approvedAt: "2026-04-02 11:00",
  },
  {
    role: "IA",
    roleLabel: "Internal Audit (IA)",
    roleShort: "IA",
    roleDescription: "Final physical audit and ultimate authorization",
    verified: true,
    approved: true,
    verifiedBy: "Hendra Wijaya",
    approvedBy: "Hendra Wijaya",
    verifiedAt: "2026-04-03 09:00",
    approvedAt: "2026-04-03 10:30",
  },
];

export const stockStatus: "OK" | "Shortage" = "OK";
export const purchaseStatus: "OK" | "Pending" = "Pending";