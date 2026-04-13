import React from "react";
import {
  Users,
  CheckCircle2,
  Clock,
  Trophy,
  AlertTriangle,
} from "lucide-react";
import type { Candidate } from "../data/dummyData";
import { THRESHOLD } from "../data/dummyData";

interface KPICardsProps {
  candidates: Candidate[];
}

interface KPICard {
  title: string;
  value: number;
  icon: React.ElementType;
  color: string;
  bgColor: string;
  borderColor: string;
  description: string;
}

export function KPICards({ candidates }: KPICardsProps) {
  const total = candidates.length;
  const readyForProcessing = candidates.filter(
    (c) => c.status === "Pending Review" || c.status === "In Approval"
  ).length;
  const inApproval = candidates.filter(
    (c) => c.status === "In Approval"
  ).length;
  const completed = candidates.filter((c) => c.status === "Completed").length;
  const flagged = candidates.filter((c) => c.status === "Flagged").length;

  const cards: KPICard[] = [
    {
      title: "Total Candidates",
      value: total,
      icon: Users,
      color: "text-blue-700",
      bgColor: "bg-blue-50",
      borderColor: "border-blue-200",
      description: "All registered scrap containers",
    },
    {
      title: "Ready for Processing",
      value: readyForProcessing,
      icon: CheckCircle2,
      color:
        readyForProcessing >= THRESHOLD ? "text-green-700" : "text-yellow-700",
      bgColor:
        readyForProcessing >= THRESHOLD ? "bg-green-50" : "bg-yellow-50",
      borderColor:
        readyForProcessing >= THRESHOLD
          ? "border-green-200"
          : "border-yellow-200",
      description: `Threshold: ${THRESHOLD} containers`,
    },
    {
      title: "In Approval",
      value: inApproval,
      icon: Clock,
      color: "text-purple-700",
      bgColor: "bg-purple-50",
      borderColor: "border-purple-200",
      description: "Awaiting approval stages",
    },
    {
      title: "Completed Scrap",
      value: completed,
      icon: Trophy,
      color: "text-green-700",
      bgColor: "bg-green-50",
      borderColor: "border-green-200",
      description: "Successfully processed",
    },
    {
      title: "Flagged Cases",
      value: flagged,
      icon: AlertTriangle,
      color: flagged > 0 ? "text-red-700" : "text-gray-600",
      bgColor: flagged > 0 ? "bg-red-50" : "bg-gray-50",
      borderColor: flagged > 0 ? "border-red-200" : "border-gray-200",
      description: "Require investigation",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <div
            key={card.title}
            className={`bg-white rounded-xl border ${card.borderColor} p-5 shadow-sm flex flex-col gap-3 transition-shadow hover:shadow-md`}
          >
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-gray-500">
                {card.title}
              </span>
              <div className={`p-2 rounded-lg ${card.bgColor}`}>
                <Icon className={`w-4 h-4 ${card.color}`} />
              </div>
            </div>
            <div className={`text-4xl font-bold ${card.color}`}>
              {card.value}
            </div>
            <p className="text-xs text-gray-400">{card.description}</p>
          </div>
        );
      })}
    </div>
  );
}
