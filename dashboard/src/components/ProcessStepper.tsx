import React from "react";
import {
  Package,
  Bell,
  ShieldCheck,
  Scale,
  Wrench,
  Recycle,
  CheckCircle2,
  AlertOctagon,
  Trophy,
  ChevronRight,
} from "lucide-react";
import type { WorkflowStage } from "../data/dummyData";

interface Step {
  id: WorkflowStage;
  label: string;
  shortLabel: string;
  icon: React.ElementType;
  group: "collection" | "approval" | "processing" | "closure";
}

const STEPS: Step[] = [
  {
    id: "candidate_collection",
    label: "Candidate Collection",
    shortLabel: "Collection",
    icon: Package,
    group: "collection",
  },
  {
    id: "trigger_review",
    label: "Trigger & Notification",
    shortLabel: "Trigger",
    icon: Bell,
    group: "collection",
  },
  {
    id: "approval_ops",
    label: "OPS Approval",
    shortLabel: "OPS",
    icon: ShieldCheck,
    group: "approval",
  },
  {
    id: "approval_atasan",
    label: "Supervisor Approval",
    shortLabel: "Supervisor",
    icon: ShieldCheck,
    group: "approval",
  },
  {
    id: "approval_ia",
    label: "IA Approval",
    shortLabel: "IA",
    icon: ShieldCheck,
    group: "approval",
  },
  {
    id: "scrap_processing",
    label: "Scrap Processing",
    shortLabel: "Processing",
    icon: Wrench,
    group: "processing",
  },
  {
    id: "validation",
    label: "Weight Validation",
    shortLabel: "Validation",
    icon: Scale,
    group: "processing",
  },
  {
    id: "finalized",
    label: "Finalized",
    shortLabel: "Done",
    icon: Trophy,
    group: "closure",
  },
  {
    id: "investigation",
    label: "IA Investigation",
    shortLabel: "Investigate",
    icon: AlertOctagon,
    group: "closure",
  },
];

const STAGE_ORDER: WorkflowStage[] = [
  "candidate_collection",
  "trigger_review",
  "approval_ops",
  "approval_atasan",
  "approval_ia",
  "scrap_processing",
  "validation",
  "finalized",
];

interface ProcessStepperProps {
  currentStage: WorkflowStage;
  onStageClick?: (stage: WorkflowStage) => void;
}

export function ProcessStepper({ currentStage, onStageClick }: ProcessStepperProps) {
  const currentIndex = STAGE_ORDER.indexOf(currentStage);
  const mainSteps = STEPS.filter((s) => s.id !== "investigation");

  const getStatus = (step: Step) => {
    if (currentStage === "investigation" && step.id === "validation") return "flagged";
    if (currentStage === "investigation") {
      const stepIndex = STAGE_ORDER.indexOf(step.id);
      if (stepIndex < STAGE_ORDER.indexOf("validation")) return "done";
      return "locked";
    }
    const stepIndex = STAGE_ORDER.indexOf(step.id);
    if (stepIndex < currentIndex) return "done";
    if (stepIndex === currentIndex) return "active";
    return "locked";
  };

  return (
    <div className="bg-white border-b border-gray-100 px-6 py-4">
      <div className="max-w-screen-xl mx-auto">
        <div className="flex items-center gap-1 overflow-x-auto pb-1 scrollbar-hide">
          {mainSteps.map((step, idx) => {
            const status = getStatus(step);
            const Icon = step.icon;

            return (
              <React.Fragment key={step.id}>
                <button
                  onClick={() => onStageClick?.(step.id)}
                  className={`flex items-center gap-2 px-3 py-2 rounded-xl whitespace-nowrap text-xs font-medium transition-all duration-200 shrink-0 ${
                    status === "active"
                      ? "bg-blue-600 text-white shadow-sm shadow-blue-200"
                      : status === "done"
                      ? "bg-green-50 text-green-700 border border-green-200 hover:bg-green-100"
                      : status === "flagged"
                      ? "bg-red-50 text-red-700 border border-red-200"
                      : "text-gray-400 border border-gray-100 hover:border-gray-200 hover:text-gray-500"
                  }`}
                >
                  <div
                    className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 text-[10px] font-bold ${
                      status === "active"
                        ? "bg-white/20"
                        : status === "done"
                        ? "bg-green-200"
                        : status === "flagged"
                        ? "bg-red-200"
                        : "bg-gray-100"
                    }`}
                  >
                    {status === "done" ? (
                      <CheckCircle2 className="w-3 h-3 text-green-600" />
                    ) : (
                      <Icon className="w-3 h-3" />
                    )}
                  </div>
                  <span className="hidden sm:block">{step.shortLabel}</span>
                </button>
                {idx < mainSteps.length - 1 && (
                  <ChevronRight
                    className={`w-3 h-3 shrink-0 ${
                      STAGE_ORDER.indexOf(mainSteps[idx + 1].id) <= currentIndex
                        ? "text-green-400"
                        : "text-gray-200"
                    }`}
                  />
                )}
              </React.Fragment>
            );
          })}

          {currentStage === "investigation" && (
            <>
              <ChevronRight className="w-3 h-3 shrink-0 text-red-300" />
              <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-red-600 text-white text-xs font-medium shrink-0">
                <AlertOctagon className="w-3.5 h-3.5" />
                <span className="hidden sm:block">Investigation</span>
              </div>
            </>
          )}
        </div>

        <div className="mt-2.5 flex items-center gap-2">
          <div className="h-1.5 flex-1 bg-gray-100 rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-700 ease-out ${
                currentStage === "investigation"
                  ? "bg-red-500"
                  : currentStage === "finalized"
                  ? "bg-green-500"
                  : "bg-blue-500"
              }`}
              style={{
                width: `${
                  currentStage === "investigation"
                    ? 100
                    : Math.round((Math.max(currentIndex, 0) / (STAGE_ORDER.length - 1)) * 100)
                }%`,
              }}
            />
          </div>
          <span className="text-xs text-gray-400 whitespace-nowrap shrink-0">
            {currentStage === "investigation"
              ? "Flagged for Investigation"
              : currentStage === "finalized"
              ? "Process Complete"
              : `Stage ${Math.max(currentIndex + 1, 1)} of ${STAGE_ORDER.length}`}
          </span>
        </div>
      </div>
    </div>
  );
}
