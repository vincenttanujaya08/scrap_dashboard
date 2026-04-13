import React, { useState } from "react";
import { X, Package } from "lucide-react";
import { Badge } from "./Badge";
import { WeightInputPanel } from "./WeightInputPanel";
import { KanibalisasiPanel } from "./KanibalisasiPanel";
import { ScrapInputPanel } from "./ScrapInputPanel";
import { WeightValidation } from "./WeightValidation";
import type { Candidate } from "../data/dummyData";
import { masterParts } from "../data/dummyData";

interface CandidateModalProps {
  candidate: Candidate | null;
  onClose: () => void;
  onUpdate: (updated: Candidate) => void;
}

export function CandidateModal({ candidate, onClose, onUpdate }: CandidateModalProps) {
  const [localCandidate, setLocalCandidate] = useState<Candidate | null>(candidate);
  const [kanibalWeight, setKanibalWeight] = useState(
    candidate?.kanibalWeight ?? 0
  );

  if (!localCandidate) return null;

  const handleOriginalWeight = (weight: number) => {
    const updated = { ...localCandidate, originalWeight: weight };
    setLocalCandidate(updated);
    onUpdate(updated);
  };

  const handleKanibalWeight = (weight: number) => {
    setKanibalWeight(weight);
    const updated = { ...localCandidate, kanibalWeight: weight };
    setLocalCandidate(updated);
    onUpdate(updated);
  };

  const handleScrapWeight = (weight: number) => {
    const discrepancy =
      localCandidate.originalWeight !== undefined
        ? localCandidate.originalWeight - (kanibalWeight + weight)
        : undefined;
    const updated = {
      ...localCandidate,
      scrapWeight: weight,
      kanibalWeight,
      discrepancy,
      status:
        discrepancy !== undefined && Math.abs(discrepancy) > 5
          ? ("Flagged" as const)
          : ("Completed" as const),
    };
    setLocalCandidate(updated);
    onUpdate(updated);
  };

  const conditionBadge = () => {
    switch (localCandidate.condition) {
      case "Good": return "success";
      case "Moderate": return "warning";
      case "Damaged": return "warning";
      case "Critical": return "danger";
      default: return "gray";
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative z-10 bg-white rounded-2xl shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 z-20 bg-white border-b border-gray-100 px-6 py-4 rounded-t-2xl flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-50 rounded-lg">
              <Package className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <h2 className="text-base font-semibold text-gray-900">
                {localCandidate.containerId}
              </h2>
              <div className="flex items-center gap-2 mt-0.5">
                <Badge variant={conditionBadge()}>{localCandidate.condition}</Badge>
                <span className="text-xs text-gray-400">
                  Added: {localCandidate.dateAdded}
                </span>
                <span className="text-xs text-gray-400">·</span>
                <span className="text-xs text-gray-500">
                  Est. {localCandidate.estimatedWeight} kg
                </span>
              </div>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-xl transition-colors"
          >
            <X className="w-5 h-5 text-gray-400" />
          </button>
        </div>

        <div className="p-6 grid grid-cols-1 gap-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <WeightInputPanel
              containerId={localCandidate.containerId}
              originalWeight={localCandidate.originalWeight}
              onSave={handleOriginalWeight}
            />
            <ScrapInputPanel
              scrapWeight={localCandidate.scrapWeight}
              onSave={handleScrapWeight}
            />
          </div>

          <KanibalisasiPanel
            masterParts={masterParts}
            onWeightChange={handleKanibalWeight}
          />

          <WeightValidation
            originalWeight={localCandidate.originalWeight}
            kanibalWeight={kanibalWeight}
            scrapWeight={localCandidate.scrapWeight}
          />
        </div>
      </div>
    </div>
  );
}
