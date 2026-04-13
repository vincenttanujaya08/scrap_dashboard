import React from "react";
import { CalendarCheck, Package, ShoppingCart, TrendingUp, Lock } from "lucide-react";
import { Badge } from "./Badge";
import type { Candidate } from "../data/dummyData";
import {
  THRESHOLD,
  IS_TRIGGER_DATE,
  stockStatus,
  purchaseStatus,
} from "../data/dummyData";

interface ScrapReadinessProps {
  candidates: Candidate[];
}

export function ScrapReadiness({ candidates }: ScrapReadinessProps) {
  // DIUBAH: Fokus pada kandidat yang statusnya sudah 'Approved' oleh IA
  const approvedCandidates = candidates.filter(
    (c) => c.status === "Approved"
  ).length;
  
  const progress = Math.min((approvedCandidates / THRESHOLD) * 100, 100);

  const getReadinessStatus = () => {
    // Jika jumlah approved sudah 35 atau lebih, berarti siap diproses
    if (approvedCandidates >= THRESHOLD) return "ready";
    // Jika sudah ada yang approved tapi belum cukup 35
    if (approvedCandidates > 0) return "insufficient";
    return "not-scheduled";
  };

  const status = getReadinessStatus();

  const statusConfig = {
    "not-scheduled": {
      label: "Waiting for Approval",
      variant: "gray" as const,
      description: "Belum ada unit yang disetujui sepenuhnya oleh Internal Audit.",
      barColor: "bg-gray-300",
    },
    insufficient: {
      label: "Batch Pending",
      variant: "warning" as const,
      description: `Butuh ${THRESHOLD - approvedCandidates} unit Approved lagi untuk memulai proses fisik scrap.`,
      barColor: "bg-amber-400",
    },
    ready: {
      label: "Batch Ready",
      variant: "success" as const,
      description: "Kuota batch terpenuhi. Tombol 'Processing' sekarang terbuka.",
      barColor: "bg-green-500",
    },
  };

  const currentStatus = statusConfig[status];

  const today = new Date();
  const formattedDate = today.toLocaleDateString("en-GB", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
      <div className="flex items-start justify-between mb-5">
        <div>
          <h2 className="text-base font-semibold text-gray-900 flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-blue-600" />
            Batch Readiness Panel
          </h2>
          <p className="text-sm text-gray-500 mt-0.5">{formattedDate}</p>
        </div>
        <Badge variant={currentStatus.variant}>{currentStatus.label}</Badge>
      </div>

      <div className="mb-5">
        <div className="flex justify-between items-center mb-2">
          <div className="flex items-center gap-1.5">
            <span className="text-sm text-gray-600 font-medium">Approved Units</span>
            {approvedCandidates < THRESHOLD && <Lock className="w-3 h-3 text-gray-400" />}
          </div>
          <span className="text-sm font-semibold text-gray-800">
            {approvedCandidates} / {THRESHOLD}
          </span>
        </div>
        <div className="h-3 bg-gray-100 rounded-full overflow-hidden border border-gray-200">
          <div
            className={`h-full rounded-full transition-all duration-700 ${currentStatus.barColor}`}
            style={{ width: `${progress}%` }}
          />
        </div>
        <p className="text-xs text-gray-500 mt-2 leading-relaxed">
          {currentStatus.description}
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="flex items-center gap-3 p-3 rounded-lg border border-gray-100 bg-gray-50">
          <div
            className={`p-2 rounded-lg ${
              stockStatus === "OK" ? "bg-green-100" : "bg-red-100"
            }`}
          >
            <Package
              className={`w-4 h-4 ${
                stockStatus === "OK" ? "text-green-700" : "text-red-700"
              }`}
            />
          </div>
          <div>
            <p className="text-xs text-gray-500">Stock Condition</p>
            <p
              className={`text-sm font-semibold ${
                stockStatus === "OK" ? "text-green-700" : "text-red-700"
              }`}
            >
              {stockStatus === "OK" ? "OK" : "Shortage"}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 p-3 rounded-lg border border-gray-100 bg-gray-50">
          <div
            className={`p-2 rounded-lg ${
              purchaseStatus === "OK" ? "bg-green-100" : "bg-yellow-100"
            }`}
          >
            <ShoppingCart
              className={`w-4 h-4 ${
                purchaseStatus === "OK" ? "text-green-700" : "text-yellow-700"
              }`}
            />
          </div>
          <div>
            <p className="text-xs text-gray-500">Purchase Status</p>
            <p
              className={`text-sm font-semibold ${
                purchaseStatus === "OK" ? "text-green-700" : "text-yellow-700"
              }`}
            >
              {purchaseStatus === "OK" ? "OK" : "Pending"}
            </p>
          </div>
        </div>
      </div>

      {approvedCandidates >= THRESHOLD && (
        <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded-lg">
          <div className="flex items-center gap-2">
            <CalendarCheck className="w-4 h-4 text-green-600" />
            <p className="text-sm text-green-800 font-medium">
              Batch valid. Silahkan lanjut ke tahap eksekusi fisik.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}