import React from "react";
import { BarChart3, CheckCircle2, AlertTriangle, XCircle } from "lucide-react";

interface WeightValidationProps {
  originalWeight?: number;
  kanibalWeight: number;
  scrapWeight?: number;
}

const TOLERANCE = 5;

export function WeightValidation({
  originalWeight,
  kanibalWeight,
  scrapWeight,
}: WeightValidationProps) {
  const hasAll =
    originalWeight !== undefined && scrapWeight !== undefined;

  const difference = hasAll
    ? originalWeight! - (kanibalWeight + scrapWeight!)
    : null;

  const getStatus = () => {
    if (difference === null) return "incomplete";
    const absDiff = Math.abs(difference);
    if (absDiff === 0) return "valid";
    if (absDiff <= TOLERANCE) return "warning";
    return "flagged";
  };

  const status = getStatus();

  const statusConfig = {
    incomplete: {
      label: "Incomplete",
      color: "text-gray-500",
      bg: "bg-gray-50",
      border: "border-gray-200",
      icon: BarChart3,
      iconColor: "text-gray-400",
      message: "Enter original weight and scrap weight to validate.",
    },
    valid: {
      label: "Valid",
      color: "text-green-700",
      bg: "bg-green-50",
      border: "border-green-200",
      icon: CheckCircle2,
      iconColor: "text-green-600",
      message: "Weight balance is correct. No discrepancy detected.",
    },
    warning: {
      label: "Warning",
      color: "text-yellow-700",
      bg: "bg-yellow-50",
      border: "border-yellow-200",
      icon: AlertTriangle,
      iconColor: "text-yellow-600",
      message: `Minor discrepancy of ${difference !== null ? Math.abs(difference).toFixed(1) : 0} kg (within ${TOLERANCE} kg tolerance). Review recommended.`,
    },
    flagged: {
      label: "Flagged",
      color: "text-red-700",
      bg: "bg-red-50",
      border: "border-red-200",
      icon: XCircle,
      iconColor: "text-red-600",
      message: `Large discrepancy of ${difference !== null ? Math.abs(difference).toFixed(1) : 0} kg. Investigation required.`,
    },
  };

  const cfg = statusConfig[status];
  const Icon = cfg.icon;

  const rows = [
    {
      label: "Original Weight",
      value: originalWeight !== undefined ? `${originalWeight.toFixed(1)} kg` : "—",
      highlight: false,
    },
    {
      label: "Kanibalisasi Weight",
      value: `${kanibalWeight.toFixed(1)} kg`,
      highlight: false,
    },
    {
      label: "Scrap Weight",
      value: scrapWeight !== undefined ? `${scrapWeight.toFixed(1)} kg` : "—",
      highlight: false,
    },
    {
      label: "Difference",
      value:
        difference !== null
          ? `${difference > 0 ? "+" : ""}${difference.toFixed(1)} kg`
          : "—",
      highlight: true,
    },
  ];

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-base font-semibold text-gray-900 flex items-center gap-2">
          <BarChart3 className="w-4 h-4 text-blue-600" />
          Weight Validation
        </h2>
        <div
          className={`flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full border ${cfg.bg} ${cfg.color} ${cfg.border}`}
        >
          <Icon className={`w-3.5 h-3.5 ${cfg.iconColor}`} />
          {cfg.label}
        </div>
      </div>

      <div className="space-y-2 mb-4">
        {rows.map((row) => (
          <div
            key={row.label}
            className={`flex justify-between items-center px-3 py-2 rounded-lg ${
              row.highlight
                ? `${cfg.bg} border ${cfg.border}`
                : "bg-gray-50 border border-gray-100"
            }`}
          >
            <span
              className={`text-sm ${row.highlight ? `font-semibold ${cfg.color}` : "text-gray-600"}`}
            >
              {row.label}
            </span>
            <span
              className={`text-sm tabular-nums ${
                row.highlight ? `font-bold ${cfg.color}` : "font-medium text-gray-800"
              }`}
            >
              {row.value}
            </span>
          </div>
        ))}
      </div>

      <div className={`flex items-start gap-2 p-3 rounded-lg ${cfg.bg} border ${cfg.border}`}>
        <Icon className={`w-4 h-4 ${cfg.iconColor} shrink-0 mt-0.5`} />
        <p className={`text-xs ${cfg.color}`}>{cfg.message}</p>
      </div>

      <p className="text-xs text-gray-400 mt-3">
        Formula: Original = Kanibalisasi + Scrap. Tolerance: ±{TOLERANCE} kg.
      </p>
    </div>
  );
}
