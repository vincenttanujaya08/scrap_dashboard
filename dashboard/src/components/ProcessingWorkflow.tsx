import React, { useState } from "react";
import {
  Scale,
  Wrench,
  Recycle,
  BarChart3,
  CheckCircle2,
  Lock,
  ArrowRight,
  Trophy,
  AlertOctagon,
} from "lucide-react";
import { WeightInputPanel } from "./WeightInputPanel";
import { KanibalisasiPanel } from "./KanibalisasiPanel";
import { ScrapInputPanel } from "./ScrapInputPanel";
import { WeightValidation } from "./WeightValidation";
import type { KanibalisasiPart } from "../data/dummyData";

type ProcessStep = "weight_input" | "kanibalisasi" | "scrap_input" | "validation" | "done" | "flagged";

interface ProcessingWorkflowProps {
  containerId: string;
  masterParts: KanibalisasiPart[];
  onFinalize: () => void;
  onFlagged: () => void;
}

const TOLERANCE = 5;

const STEPS = [
  { id: "weight_input" as const, label: "Initial Weight", icon: Scale },
  { id: "kanibalisasi" as const, label: "Cannibalization", icon: Wrench },
  { id: "scrap_input" as const, label: "Scrap Weight", icon: Recycle },
  { id: "validation" as const, label: "Validation", icon: BarChart3 },
];

export function ProcessingWorkflow({
  containerId,
  masterParts,
  onFinalize,
  onFlagged,
}: ProcessingWorkflowProps) {
  const [currentStep, setCurrentStep] = useState<ProcessStep>("weight_input");
  const [originalWeight, setOriginalWeight] = useState<number | undefined>();
  const [kanibalWeight, setKanibalWeight] = useState(0);
  const [scrapWeight, setScrapWeight] = useState<number | undefined>();
  const [kanibalConfirmed, setKanibalConfirmed] = useState(false);
  const [validationResult, setValidationResult] = useState<"valid" | "warning" | "flagged" | null>(null);

  const handleWeightSaved = (w: number) => {
    setOriginalWeight(w);
    setTimeout(() => setCurrentStep("kanibalisasi"), 400);
  };

  const handleKanibalConfirm = () => {
    if (kanibalWeight <= 0) return;
    setKanibalConfirmed(true);
    setTimeout(() => setCurrentStep("scrap_input"), 300);
  };

  const handleScrapSaved = (w: number) => {
    setScrapWeight(w);
    setTimeout(() => {
      setCurrentStep("validation");
      const diff = originalWeight! - (kanibalWeight + w);
      const absDiff = Math.abs(diff);
      if (absDiff === 0) setValidationResult("valid");
      else if (absDiff <= TOLERANCE) setValidationResult("warning");
      else setValidationResult("flagged");
    }, 400);
  };

  const handleFinalize = () => {
    setCurrentStep("done");
    onFinalize();
  };

  const handleFlag = () => {
    setCurrentStep("flagged");
    onFlagged();
  };

  const stepIndex = (step: ProcessStep) => {
    const order: ProcessStep[] = ["weight_input", "kanibalisasi", "scrap_input", "validation"];
    return order.indexOf(step);
  };

  const currentStepIndex = stepIndex(currentStep);

  return (
    <div className="space-y-6">
      <div className="bg-blue-50 border border-blue-200 rounded-xl px-5 py-3.5 flex items-center justify-between">
        <div>
          <p className="text-sm font-semibold text-blue-900">
            Processing: <span className="font-bold">{containerId}</span>
          </p>
          <p className="text-xs text-blue-700 mt-0.5">
            Complete each step sequentially — steps are unlocked as you progress.
          </p>
        </div>
        <div className="text-right text-xs text-blue-600 font-medium hidden sm:block">
          {currentStep === "done"
            ? "Complete"
            : currentStep === "flagged"
            ? "Flagged"
            : `Step ${currentStepIndex + 1} of 4`}
        </div>
      </div>

      <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
        {STEPS.map((step, idx) => {
          const Icon = step.icon;
          const isDone =
            currentStep === "done" ||
            currentStep === "flagged" ||
            stepIndex(currentStep) > idx;
          const isActive = step.id === currentStep;
          const isLocked = stepIndex(currentStep) < idx && currentStep !== "done" && currentStep !== "flagged";

          return (
            <React.Fragment key={step.id}>
              <div
                className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium whitespace-nowrap transition-all duration-300 shrink-0 ${
                  isDone
                    ? "bg-green-50 text-green-700 border border-green-200"
                    : isActive
                    ? "bg-blue-600 text-white shadow-sm"
                    : "bg-gray-50 text-gray-400 border border-gray-100"
                }`}
              >
                <div className={`w-5 h-5 rounded-full flex items-center justify-center ${
                  isDone ? "bg-green-200" : isActive ? "bg-white/20" : "bg-gray-100"
                }`}>
                  {isDone ? (
                    <CheckCircle2 className="w-3 h-3 text-green-600" />
                  ) : isLocked ? (
                    <Lock className="w-3 h-3" />
                  ) : (
                    <Icon className="w-3 h-3" />
                  )}
                </div>
                <span className="hidden sm:block">{step.label}</span>
              </div>
              {idx < STEPS.length - 1 && (
                <ArrowRight className={`w-3 h-3 shrink-0 ${
                  stepIndex(currentStep) > idx ? "text-green-400" : "text-gray-200"
                }`} />
              )}
            </React.Fragment>
          );
        })}
      </div>

      {(currentStep === "done" || currentStep === "flagged") ? (
        <div className={`rounded-2xl border p-8 text-center ${
          currentStep === "done"
            ? "bg-green-50 border-green-200"
            : "bg-red-50 border-red-200"
        }`}>
          <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 ${
            currentStep === "done" ? "bg-green-100" : "bg-red-100"
          }`}>
            {currentStep === "done" ? (
              <Trophy className="w-8 h-8 text-green-600" />
            ) : (
              <AlertOctagon className="w-8 h-8 text-red-600" />
            )}
          </div>
          <h3 className={`text-lg font-bold mb-2 ${
            currentStep === "done" ? "text-green-800" : "text-red-800"
          }`}>
            {currentStep === "done" ? "Scrap Process Finalized" : "Container Flagged for Investigation"}
          </h3>
          <p className={`text-sm ${currentStep === "done" ? "text-green-700" : "text-red-700"}`}>
            {currentStep === "done"
              ? `Container ${containerId} has been officially closed and recorded as scrap.`
              : `Container ${containerId} has been flagged and forwarded to Internal Audit for investigation.`}
          </p>
          {currentStep !== "done" && (
            <p className="text-xs text-red-600 mt-2">
              Discrepancy: {Math.abs((originalWeight ?? 0) - (kanibalWeight + (scrapWeight ?? 0))).toFixed(1)} kg
            </p>
          )}
        </div>
      ) : (
        <div className="space-y-5">
          <div className={`transition-all duration-300 ${currentStep === "weight_input" ? "opacity-100" : "opacity-50 pointer-events-none"}`}>
            <WeightInputPanel
              containerId={containerId}
              originalWeight={originalWeight}
              onSave={handleWeightSaved}
            />
          </div>

          {stepIndex(currentStep) >= 1 && (
            <div className={`transition-all duration-300 ${currentStep === "kanibalisasi" ? "opacity-100" : stepIndex(currentStep) > 1 ? "opacity-50" : "opacity-30 pointer-events-none"}`}>
              <KanibalisasiPanel
                masterParts={masterParts}
                onWeightChange={setKanibalWeight}
              />
              {currentStep === "kanibalisasi" && (
                <div className="mt-3 flex items-center justify-between bg-white border border-gray-200 rounded-xl px-4 py-3">
                  <div>
                    <p className="text-sm font-medium text-gray-700">
                      Total Kanibalisasi Weight:
                      <span className="ml-2 text-blue-700 font-bold">{kanibalWeight.toFixed(1)} kg</span>
                    </p>
                    <p className="text-xs text-gray-400">Select and adjust parts above, then confirm.</p>
                  </div>
                  <button
                    disabled={kanibalWeight <= 0}
                    onClick={handleKanibalConfirm}
                    className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-xl hover:bg-blue-700 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    Confirm Parts
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          )}

          {stepIndex(currentStep) >= 2 && (
            <div className={`transition-all duration-300 ${currentStep === "scrap_input" ? "opacity-100" : "opacity-50"}`}>
              <ScrapInputPanel
                scrapWeight={scrapWeight}
                onSave={handleScrapSaved}
              />
            </div>
          )}

          {currentStep === "validation" && originalWeight !== undefined && scrapWeight !== undefined && (
            <div className="space-y-4">
              <WeightValidation
                originalWeight={originalWeight}
                kanibalWeight={kanibalWeight}
                scrapWeight={scrapWeight}
              />
              <div className="flex gap-3">
                {validationResult === "flagged" ? (
                  <button
                    onClick={handleFlag}
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-red-600 text-white font-medium rounded-xl hover:bg-red-700 transition-colors"
                  >
                    <AlertOctagon className="w-4 h-4" />
                    Flag for IA Investigation
                  </button>
                ) : (
                  <button
                    onClick={handleFinalize}
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-green-600 text-white font-medium rounded-xl hover:bg-green-700 transition-colors"
                  >
                    <Trophy className="w-4 h-4" />
                    Finalize Scrap Process
                  </button>
                )}
                {validationResult === "warning" && (
                  <button
                    onClick={handleFlag}
                    className="px-4 py-3 border border-red-200 text-red-600 font-medium rounded-xl hover:bg-red-50 transition-colors text-sm"
                  >
                    Flag Instead
                  </button>
                )}
              </div>
              {validationResult === "warning" && (
                <p className="text-xs text-amber-700 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2">
                  Minor discrepancy within tolerance. You may finalize or flag for review.
                </p>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
