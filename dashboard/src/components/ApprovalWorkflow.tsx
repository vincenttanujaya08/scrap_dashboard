import React, { useState } from "react";
import {
  CheckCircle2,
  XCircle,
  Clock,
  ShieldCheck,
  Shield,
  AlertTriangle,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { Badge } from "./Badge";
import type { ApprovalStage } from "../data/dummyData";

interface ApprovalWorkflowProps {
  stages: ApprovalStage[];
  onStagesChange: (stages: ApprovalStage[]) => void;
  onAllApproved?: () => void;
}

export function ApprovalWorkflow({
  stages,
  onStagesChange,
  onAllApproved,
}: ApprovalWorkflowProps) {
  const [rejectingRole, setRejectingRole] = useState<string | null>(null);
  const [rejectReason, setRejectReason] = useState("");
  const [toast, setToast] = useState<{ msg: string; type: "success" | "error" } | null>(null);
  const [expanded, setExpanded] = useState<string | null>(null);

  const showToast = (msg: string, type: "success" | "error" = "success") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3500);
  };

  const handleVerify = (index: number) => {
    const updated = stages.map((s, i) =>
      i === index
        ? {
            ...s,
            verified: true,
            verifiedBy: "Current User",
            verifiedAt: new Date().toLocaleString("en-GB"),
          }
        : s
    );
    onStagesChange(updated);
    showToast(`${stages[index].roleLabel} — Verification recorded.`);
    setExpanded(stages[index].role);
  };

  const handleApprove = (index: number) => {
    const updated = stages.map((s, i) =>
      i === index
        ? {
            ...s,
            approved: true,
            approvedBy: "Current User",
            approvedAt: new Date().toLocaleString("en-GB"),
          }
        : s
    );
    onStagesChange(updated);
    showToast(`${stages[index].roleLabel} — Approved.`);
    const allApproved = updated.every((s) => s.approved);
    if (allApproved) {
      setTimeout(() => onAllApproved?.(), 600);
    }
  };

  const handleReject = (index: number) => {
    if (!rejectReason.trim()) return;
    const updated = stages.map((s, i) =>
      i === index
        ? { ...s, rejected: true, rejectionReason: rejectReason }
        : s
    );
    onStagesChange(updated);
    setRejectingRole(null);
    setRejectReason("");
    showToast(`${stages[index].roleLabel} — Rejected. Workflow halted.`, "error");
  };

  const isPreviousApproved = (index: number) => {
    if (index === 0) return true;
    return stages[index - 1].approved && !stages[index - 1].rejected;
  };

  const getStageStatus = (stage: ApprovalStage) => {
    if (stage.rejected) return "rejected";
    if (stage.approved) return "approved";
    if (stage.verified) return "verified";
    return "pending";
  };

  const allApproved = stages.every((s) => s.approved && !s.rejected);
  const anyRejected = stages.some((s) => s.rejected);

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
      <div className="flex items-center justify-between mb-2">
        <h2 className="text-base font-semibold text-gray-900 flex items-center gap-2">
          <Shield className="w-4 h-4 text-blue-600" />
          Tiered Approval Workflow
        </h2>
        {toast && (
          <div
            className={`text-xs px-3 py-1.5 rounded-full border animate-fade-in transition-all ${
              toast.type === "success"
                ? "bg-green-50 text-green-700 border-green-200"
                : "bg-red-50 text-red-700 border-red-200"
            }`}
          >
            {toast.msg}
          </div>
        )}
      </div>

      <p className="text-xs text-gray-400 mb-5">
        Verify then Approve principle. Each stage must be verified before approval is enabled.
      </p>

      {allApproved && (
        <div className="mb-4 flex items-center gap-2.5 p-3.5 bg-green-50 border border-green-200 rounded-xl">
          <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0" />
          <div>
            <p className="text-sm font-semibold text-green-800">All stages approved</p>
            <p className="text-xs text-green-700">
              Scrap processing is now unlocked. Proceed to the Processing tab.
            </p>
          </div>
        </div>
      )}

      {anyRejected && (
        <div className="mb-4 flex items-center gap-2.5 p-3.5 bg-red-50 border border-red-200 rounded-xl">
          <XCircle className="w-5 h-5 text-red-600 shrink-0" />
          <div>
            <p className="text-sm font-semibold text-red-800">Workflow halted</p>
            <p className="text-xs text-red-700">
              A rejection was submitted. Review rejection reason and restart workflow.
            </p>
          </div>
        </div>
      )}

      <div className="space-y-3">
        {stages.map((stage, index) => {
          const status = getStageStatus(stage);
          const canInteract = isPreviousApproved(index) && !stage.rejected && !stage.approved;
          const isExpanded = expanded === stage.role;

          return (
            <div
              key={stage.role}
              className={`rounded-xl border transition-all duration-200 overflow-hidden ${
                status === "approved"
                  ? "border-green-200 bg-green-50/30"
                  : status === "rejected"
                  ? "border-red-200 bg-red-50/30"
                  : status === "verified"
                  ? "border-blue-200 bg-blue-50/30"
                  : canInteract
                  ? "border-gray-200 bg-white shadow-xs"
                  : "border-gray-100 bg-gray-50/50 opacity-60"
              }`}
            >
              <button
                className="w-full flex items-center gap-4 p-4 text-left"
                onClick={() => setExpanded(isExpanded ? null : stage.role)}
              >
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition-all ${
                    status === "approved"
                      ? "bg-green-500 text-white"
                      : status === "rejected"
                      ? "bg-red-500 text-white"
                      : status === "verified"
                      ? "bg-blue-500 text-white"
                      : canInteract
                      ? "bg-blue-100 text-blue-600 ring-2 ring-blue-200 ring-offset-1 animate-pulse"
                      : "bg-gray-200 text-gray-400"
                  }`}
                >
                  {status === "approved" ? (
                    <CheckCircle2 className="w-5 h-5" />
                  ) : status === "rejected" ? (
                    <XCircle className="w-5 h-5" />
                  ) : status === "verified" ? (
                    <ShieldCheck className="w-5 h-5" />
                  ) : (
                    <Clock className="w-4 h-4" />
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-sm font-semibold text-gray-900">
                      {stage.roleLabel}
                    </span>
                    {status === "approved" && (
                      <Badge variant="success">Approved</Badge>
                    )}
                    {status === "rejected" && (
                      <Badge variant="danger">Rejected</Badge>
                    )}
                    {status === "verified" && !stage.approved && (
                      <Badge variant="blue">Verified — Awaiting Approval</Badge>
                    )}
                    {status === "pending" && canInteract && (
                      <Badge variant="warning">Action Required</Badge>
                    )}
                    {status === "pending" && !canInteract && (
                      <Badge variant="gray">Waiting</Badge>
                    )}
                  </div>
                  <p className="text-xs text-gray-400 mt-0.5">{stage.roleDescription}</p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {canInteract && !stage.verified && (
                    <span className="text-xs text-blue-600 font-medium animate-pulse">
                      Needs action
                    </span>
                  )}
                  {isExpanded ? (
                    <ChevronUp className="w-4 h-4 text-gray-400" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-gray-400" />
                  )}
                </div>
              </button>

              {isExpanded && (
                <div className="px-4 pb-4 border-t border-white/50 pt-3">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
                    <div className={`rounded-lg p-3 ${stage.verified ? "bg-blue-50 border border-blue-100" : "bg-gray-50 border border-gray-100"}`}>
                      <p className="text-xs font-medium text-gray-500 mb-1">Verification</p>
                      {stage.verified ? (
                        <div>
                          <p className="text-xs font-semibold text-blue-800">{stage.verifiedBy}</p>
                          <p className="text-xs text-blue-600">{stage.verifiedAt}</p>
                        </div>
                      ) : (
                        <p className="text-xs italic text-gray-400">Not yet verified</p>
                      )}
                    </div>
                    <div className={`rounded-lg p-3 ${stage.approved ? "bg-green-50 border border-green-100" : stage.rejected ? "bg-red-50 border border-red-100" : "bg-gray-50 border border-gray-100"}`}>
                      <p className="text-xs font-medium text-gray-500 mb-1">Approval</p>
                      {stage.approved ? (
                        <div>
                          <p className="text-xs font-semibold text-green-800">{stage.approvedBy}</p>
                          <p className="text-xs text-green-600">{stage.approvedAt}</p>
                        </div>
                      ) : stage.rejected ? (
                        <p className="text-xs font-semibold text-red-700">Rejected</p>
                      ) : (
                        <p className="text-xs italic text-gray-400">Not yet approved</p>
                      )}
                    </div>
                  </div>

                  {stage.rejectionReason && (
                    <div className="flex items-start gap-2 p-3 bg-red-50 border border-red-200 rounded-lg mb-3">
                      <AlertTriangle className="w-3.5 h-3.5 text-red-500 shrink-0 mt-0.5" />
                      <p className="text-xs text-red-700">
                        <span className="font-semibold">Rejection reason: </span>
                        {stage.rejectionReason}
                      </p>
                    </div>
                  )}

                  {canInteract && (
                    <div className="flex flex-wrap gap-2">
                      {!stage.verified && (
                        <button
                          onClick={() => handleVerify(index)}
                          className="flex items-center gap-1.5 px-4 py-2 text-xs bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors shadow-sm"
                        >
                          <ShieldCheck className="w-3.5 h-3.5" />
                          Record Verification
                        </button>
                      )}
                      {stage.verified && (
                        <button
                          onClick={() => handleApprove(index)}
                          className="flex items-center gap-1.5 px-4 py-2 text-xs bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 transition-colors shadow-sm"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Grant Approval
                        </button>
                      )}
                      {rejectingRole !== stage.role && (
                        <button
                          onClick={() => {
                            setRejectingRole(stage.role);
                            setExpanded(stage.role);
                          }}
                          className="flex items-center gap-1.5 px-4 py-2 text-xs border border-red-200 text-red-600 rounded-lg font-medium hover:bg-red-50 transition-colors"
                        >
                          <XCircle className="w-3.5 h-3.5" />
                          Reject
                        </button>
                      )}
                    </div>
                  )}

                  {rejectingRole === stage.role && (
                    <div className="mt-3 p-3 bg-red-50 border border-red-200 rounded-xl">
                      <p className="text-xs font-semibold text-red-800 mb-2 flex items-center gap-1.5">
                        <AlertTriangle className="w-3.5 h-3.5" />
                        Rejection reason (required to proceed):
                      </p>
                      <textarea
                        value={rejectReason}
                        onChange={(e) => setRejectReason(e.target.value)}
                        className="w-full text-xs border border-red-200 rounded-lg p-2.5 resize-none focus:outline-none focus:ring-2 focus:ring-red-400 bg-white"
                        rows={2}
                        placeholder="Enter reason for rejection..."
                        autoFocus
                      />
                      <div className="flex gap-2 mt-2">
                        <button
                          disabled={!rejectReason.trim()}
                          onClick={() => handleReject(index)}
                          className="px-3 py-1.5 text-xs bg-red-600 text-white rounded-lg font-medium hover:bg-red-700 disabled:opacity-40 transition-colors"
                        >
                          Confirm Reject
                        </button>
                        <button
                          onClick={() => {
                            setRejectingRole(null);
                            setRejectReason("");
                          }}
                          className="px-3 py-1.5 text-xs border border-gray-200 rounded-lg font-medium hover:bg-gray-50 transition-colors"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
