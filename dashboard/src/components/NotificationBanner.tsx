import React, { useState } from "react";
import { Bell, Mail, X, ChevronDown, ChevronUp, CheckCircle2 } from "lucide-react";
import { THRESHOLD, IS_TRIGGER_DATE } from "../data/dummyData";

interface NotificationBannerProps {
  candidateCount: number;
  stockStatus: "OK" | "Shortage";
  purchaseStatus: "OK" | "Pending";
  onProceed: () => void;
  onDismiss: () => void;
}

export function NotificationBanner({
  candidateCount,
  stockStatus,
  purchaseStatus,
  onProceed,
  onDismiss,
}: NotificationBannerProps) {
  const [expanded, setExpanded] = useState(true);
  const [emailSent, setEmailSent] = useState(false);
  const meetsThreshold = candidateCount >= THRESHOLD;

  const handleSendEmail = () => {
    setEmailSent(true);
    setTimeout(() => onProceed(), 800);
  };

  return (
    <div
      className={`border rounded-xl overflow-hidden transition-all duration-300 ${
        meetsThreshold
          ? "bg-blue-50 border-blue-200"
          : "bg-amber-50 border-amber-200"
      }`}
    >
      <div className="flex items-center justify-between px-5 py-3">
        <div className="flex items-center gap-3">
          <div
            className={`p-2 rounded-lg ${
              meetsThreshold ? "bg-blue-100" : "bg-amber-100"
            }`}
          >
            <Bell
              className={`w-4 h-4 ${
                meetsThreshold ? "text-blue-700" : "text-amber-700"
              }`}
            />
          </div>
          <div>
            <p
              className={`text-sm font-semibold ${
                meetsThreshold ? "text-blue-900" : "text-amber-900"
              }`}
            >
              {meetsThreshold
                ? "Threshold met — Ready for approval workflow"
                : `Insufficient candidates — ${candidateCount}/${THRESHOLD} units`}
            </p>
            <p
              className={`text-xs mt-0.5 ${
                meetsThreshold ? "text-blue-700" : "text-amber-700"
              }`}
            >
              {meetsThreshold
                ? "Internal notification sent. Initiate approval process below."
                : "Candidates will carry over to the next period (1st or 15th)."}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setExpanded(!expanded)}
            className={`p-1.5 rounded-lg transition-colors ${
              meetsThreshold ? "hover:bg-blue-100" : "hover:bg-amber-100"
            }`}
          >
            {expanded ? (
              <ChevronUp className="w-4 h-4 text-gray-500" />
            ) : (
              <ChevronDown className="w-4 h-4 text-gray-500" />
            )}
          </button>
          <button
            onClick={onDismiss}
            className={`p-1.5 rounded-lg transition-colors ${
              meetsThreshold ? "hover:bg-blue-100" : "hover:bg-amber-100"
            }`}
          >
            <X className="w-4 h-4 text-gray-400" />
          </button>
        </div>
      </div>

      {expanded && (
        <div className="px-5 pb-4 border-t border-white/50">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-3 mb-4">
            <div className="bg-white/70 rounded-lg p-3 border border-white">
              <p className="text-xs text-gray-500">Trigger Date</p>
              <p className={`text-sm font-semibold mt-0.5 ${IS_TRIGGER_DATE ? "text-green-700" : "text-gray-600"}`}>
                {IS_TRIGGER_DATE ? "Active (1st/15th)" : "Not Triggered"}
              </p>
            </div>
            <div className="bg-white/70 rounded-lg p-3 border border-white">
              <p className="text-xs text-gray-500">Candidates</p>
              <p className={`text-sm font-semibold mt-0.5 ${meetsThreshold ? "text-green-700" : "text-amber-700"}`}>
                {candidateCount} / {THRESHOLD}
              </p>
            </div>
            <div className="bg-white/70 rounded-lg p-3 border border-white">
              <p className="text-xs text-gray-500">Stock Status</p>
              <p className={`text-sm font-semibold mt-0.5 ${stockStatus === "OK" ? "text-green-700" : "text-red-700"}`}>
                {stockStatus === "OK" ? "OK" : "Shortage"}
              </p>
            </div>
            <div className="bg-white/70 rounded-lg p-3 border border-white">
              <p className="text-xs text-gray-500">Purchase Status</p>
              <p className={`text-sm font-semibold mt-0.5 ${purchaseStatus === "OK" ? "text-green-700" : "text-amber-700"}`}>
                {purchaseStatus}
              </p>
            </div>
          </div>

          {meetsThreshold && (
            <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
              <div className="flex-1 bg-white/70 rounded-lg p-3 border border-white">
                <div className="flex items-center gap-2 mb-1">
                  <Mail className="w-3.5 h-3.5 text-blue-600" />
                  <p className="text-xs font-semibold text-gray-800">
                    Email to OPS Team
                  </p>
                </div>
                <p className="text-xs text-gray-500">
                  Will include: candidate list ({candidateCount} units), stock:{" "}
                  <strong>{stockStatus}</strong>, purchase:{" "}
                  <strong>{purchaseStatus}</strong>
                </p>
              </div>
              <button
                onClick={handleSendEmail}
                disabled={emailSent}
                className={`flex items-center gap-2 px-4 py-2.5 text-sm font-medium rounded-xl transition-all shrink-0 ${
                  emailSent
                    ? "bg-green-100 text-green-700 border border-green-200"
                    : "bg-blue-600 text-white hover:bg-blue-700 shadow-sm shadow-blue-200"
                }`}
              >
                {emailSent ? (
                  <>
                    <CheckCircle2 className="w-4 h-4" />
                    Email Sent
                  </>
                ) : (
                  <>
                    <Mail className="w-4 h-4" />
                    Send Email & Proceed
                  </>
                )}
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
