import React, { useState } from "react";
import { Wrench, Plus, Trash2, Check } from "lucide-react";
import type { KanibalisasiPart } from "../data/dummyData";

interface SelectedPart {
  partId: string;
  name: string;
  weight: number;
  isCustom?: boolean;
}

interface KanibalisasiPanelProps {
  masterParts: KanibalisasiPart[];
  onWeightChange: (totalWeight: number) => void;
}

export function KanibalisasiPanel({
  masterParts,
  onWeightChange,
}: KanibalisasiPanelProps) {
  const [selected, setSelected] = useState<SelectedPart[]>([]);
  const [showCustomForm, setShowCustomForm] = useState(false);
  const [customName, setCustomName] = useState("");
  const [customWeight, setCustomWeight] = useState("");
  const [customError, setCustomError] = useState("");

  const totalWeight = selected.reduce((sum, p) => sum + p.weight, 0);

  const isPartSelected = (partId: string) =>
    selected.some((s) => s.partId === partId);

  const togglePart = (part: KanibalisasiPart) => {
    let updated: SelectedPart[];
    if (isPartSelected(part.id)) {
      updated = selected.filter((s) => s.partId !== part.id);
    } else {
      const defaultWeight = Math.round((part.minWeight + part.maxWeight) / 2);
      updated = [
        ...selected,
        { partId: part.id, name: part.name, weight: defaultWeight },
      ];
    }
    setSelected(updated);
    onWeightChange(updated.reduce((sum, p) => sum + p.weight, 0));
  };

  const updateWeight = (partId: string, weight: number) => {
    const updated = selected.map((s) =>
      s.partId === partId ? { ...s, weight } : s
    );
    setSelected(updated);
    onWeightChange(updated.reduce((sum, p) => sum + p.weight, 0));
  };

  const removePart = (partId: string) => {
    const updated = selected.filter((s) => s.partId !== partId);
    setSelected(updated);
    onWeightChange(updated.reduce((sum, p) => sum + p.weight, 0));
  };

  const addCustomPart = () => {
    const w = parseFloat(customWeight);
    if (!customName.trim()) {
      setCustomError("Part name is required.");
      return;
    }
    if (!customWeight || isNaN(w) || w <= 0) {
      setCustomError("Enter a valid weight.");
      return;
    }
    const id = `CUSTOM-${Date.now()}`;
    const updated = [
      ...selected,
      { partId: id, name: customName, weight: w, isCustom: true },
    ];
    setSelected(updated);
    onWeightChange(updated.reduce((sum, p) => sum + p.weight, 0));
    setCustomName("");
    setCustomWeight("");
    setCustomError("");
    setShowCustomForm(false);
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-base font-semibold text-gray-900 flex items-center gap-2">
          <Wrench className="w-4 h-4 text-blue-600" />
          Kanibalisasi Panel
        </h2>
        <div className="text-sm font-bold text-blue-800 bg-blue-50 border border-blue-200 px-3 py-1 rounded-full">
          Total: {totalWeight.toFixed(1)} kg
        </div>
      </div>

      <div className="mb-4">
        <p className="text-xs text-gray-500 mb-3 font-medium uppercase tracking-wide">
          Master Parts List — click to select
        </p>
        <div className="grid grid-cols-1 gap-2">
          {masterParts.map((part) => {
            const isSelected = isPartSelected(part.id);
            return (
              <div
                key={part.id}
                onClick={() => togglePart(part)}
                className={`flex items-center justify-between p-3 rounded-lg border cursor-pointer transition-all ${
                  isSelected
                    ? "border-blue-300 bg-blue-50"
                    : "border-gray-100 bg-gray-50 hover:border-gray-300 hover:bg-gray-100"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-colors ${
                      isSelected
                        ? "border-blue-600 bg-blue-600"
                        : "border-gray-300 bg-white"
                    }`}
                  >
                    {isSelected && <Check className="w-3 h-3 text-white" />}
                  </div>
                  <span className="text-sm font-medium text-gray-800">{part.name}</span>
                </div>
                <span className="text-xs text-gray-500 bg-white border border-gray-200 px-2 py-0.5 rounded-full">
                  {part.minWeight}–{part.maxWeight} kg
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {selected.length > 0 && (
        <div className="mb-4">
          <p className="text-xs text-gray-500 font-medium uppercase tracking-wide mb-2">
            Selected Parts — adjust weight
          </p>
          <div className="space-y-2">
            {selected.map((part) => {
              const masterPart = masterParts.find((m) => m.id === part.partId);
              return (
                <div
                  key={part.partId}
                  className="flex items-center gap-3 p-3 bg-blue-50 border border-blue-200 rounded-lg"
                >
                  <span className="text-sm font-medium text-blue-900 flex-1 min-w-0 truncate">
                    {part.name}
                    {part.isCustom && (
                      <span className="ml-1.5 text-xs text-blue-500 font-normal">(custom)</span>
                    )}
                  </span>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <input
                      type="number"
                      value={part.weight}
                      onChange={(e) =>
                        updateWeight(part.partId, parseFloat(e.target.value) || 0)
                      }
                      min={masterPart ? masterPart.minWeight : 0}
                      max={masterPart ? masterPart.maxWeight : undefined}
                      className="w-20 text-sm border border-blue-300 rounded-lg px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-400 text-center"
                    />
                    <span className="text-xs text-gray-500">kg</span>
                    <button
                      onClick={() => removePart(part.partId)}
                      className="p-1 text-red-400 hover:text-red-600 rounded transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      <div>
        {!showCustomForm ? (
          <button
            onClick={() => setShowCustomForm(true)}
            className="flex items-center gap-1.5 text-sm text-blue-600 hover:text-blue-800 font-medium transition-colors"
          >
            <Plus className="w-4 h-4" />
            Add Custom Part
          </button>
        ) : (
          <div className="p-3 bg-gray-50 border border-gray-200 rounded-lg">
            <p className="text-xs font-medium text-gray-700 mb-2">Custom Part</p>
            <div className="flex gap-2 mb-2">
              <input
                type="text"
                value={customName}
                onChange={(e) => {
                  setCustomName(e.target.value);
                  setCustomError("");
                }}
                placeholder="Part name"
                className="flex-1 text-sm border border-gray-200 rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <div className="relative w-28">
                <input
                  type="number"
                  value={customWeight}
                  onChange={(e) => {
                    setCustomWeight(e.target.value);
                    setCustomError("");
                  }}
                  placeholder="Weight"
                  min="0"
                  className="w-full text-sm border border-gray-200 rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <span className="absolute right-2 top-1/2 -translate-y-1/2 text-xs text-gray-400">
                  kg
                </span>
              </div>
            </div>
            {customError && (
              <p className="text-xs text-red-600 mb-2">{customError}</p>
            )}
            <div className="flex gap-2">
              <button
                onClick={addCustomPart}
                className="px-3 py-1.5 text-xs bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
              >
                Add Part
              </button>
              <button
                onClick={() => {
                  setShowCustomForm(false);
                  setCustomError("");
                  setCustomName("");
                  setCustomWeight("");
                }}
                className="px-3 py-1.5 text-xs border border-gray-200 rounded-lg font-medium hover:bg-gray-100 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
