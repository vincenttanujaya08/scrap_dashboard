import React, { useState } from "react";
import { Scale, Save, Lock } from "lucide-react";

interface WeightInputPanelProps {
  containerId: string;
  originalWeight?: number;
  onSave: (weight: number) => void;
}

export function WeightInputPanel({
  containerId,
  originalWeight,
  onSave,
}: WeightInputPanelProps) {
  const [weight, setWeight] = useState<string>(
    originalWeight ? String(originalWeight) : ""
  );
  const [saved, setSaved] = useState(!!originalWeight);
  const [editing, setEditing] = useState(!originalWeight);
  const [error, setError] = useState("");

  const handleSave = () => {
    const num = parseFloat(weight);
    if (!weight || isNaN(num) || num <= 0) {
      setError("Please enter a valid weight greater than 0.");
      return;
    }
    setError("");
    setSaved(true);
    setEditing(false);
    onSave(num);
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
      <h2 className="text-base font-semibold text-gray-900 flex items-center gap-2 mb-4">
        <Scale className="w-4 h-4 text-blue-600" />
        Input Berat Awal
        {saved && (
          <span className="ml-auto text-xs bg-green-100 text-green-700 border border-green-200 px-2 py-0.5 rounded-full font-normal">
            Saved
          </span>
        )}
      </h2>

      <div className="space-y-4">
        <div>
          <label className="block text-xs font-medium text-gray-600 mb-1.5">
            Container ID
          </label>
          <div className="flex items-center gap-2 px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg">
            <Lock className="w-3.5 h-3.5 text-gray-400" />
            <span className="text-sm font-medium text-gray-700">{containerId}</span>
          </div>
        </div>

        <div>
          <label className="block text-xs font-medium text-gray-600 mb-1.5">
            Original Weight (kg)
            <span className="text-red-500 ml-0.5">*</span>
          </label>
          {editing ? (
            <div>
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <input
                    type="number"
                    value={weight}
                    onChange={(e) => {
                      setWeight(e.target.value);
                      setError("");
                    }}
                    placeholder="Enter weight in kg"
                    className={`w-full px-3 py-2 text-sm border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                      error ? "border-red-400" : "border-gray-200"
                    }`}
                    min="0"
                    step="0.1"
                  />
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-gray-400">
                    kg
                  </span>
                </div>
                <button
                  onClick={handleSave}
                  className="flex items-center gap-1.5 px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors"
                >
                  <Save className="w-3.5 h-3.5" />
                  Save
                </button>
              </div>
              {error && <p className="text-xs text-red-600 mt-1">{error}</p>}
            </div>
          ) : (
            <div className="flex items-center justify-between px-3 py-2 bg-green-50 border border-green-200 rounded-lg">
              <span className="text-sm font-bold text-green-800">{weight} kg</span>
              <button
                onClick={() => setEditing(true)}
                className="text-xs text-blue-600 hover:text-blue-800 font-medium"
              >
                Edit
              </button>
            </div>
          )}
        </div>

        {!saved && (
          <p className="text-xs text-yellow-700 bg-yellow-50 border border-yellow-200 rounded-lg px-3 py-2">
            Original weight must be saved before proceeding to kanibalisasi and scrap input.
          </p>
        )}
      </div>
    </div>
  );
}
