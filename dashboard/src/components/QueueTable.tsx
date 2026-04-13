import React from "react";
import { ChevronRight, Clock, CheckCircle2, AlertCircle } from "lucide-react";

interface QueueTableProps {
  candidates: any[];
  onSelect: (unit: any) => void;
  selectedId?: string;
}

export function QueueTable({ candidates, onSelect, selectedId }: QueueTableProps) {
  return (
    <div className="bg-white rounded-[2rem] border border-gray-100 shadow-xl shadow-gray-200/20 overflow-hidden">
      <div className="px-8 py-5 border-b border-gray-50 bg-gray-50/30 flex justify-between items-center">
        <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-widest italic">Verification Queue List</h3>
        <span className="text-[9px] font-black text-blue-600 bg-blue-50 px-2 py-1 rounded-lg uppercase">{candidates.length} Units Pending</span>
      </div>
      <div className="overflow-y-auto max-h-[400px] custom-scrollbar">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-gray-50 bg-white sticky top-0 z-10">
              <th className="px-6 py-3 text-[9px] font-black text-gray-400 uppercase tracking-widest">Container</th>
              <th className="px-6 py-3 text-[9px] font-black text-gray-400 uppercase tracking-widest text-center">Stage</th>
              <th className="px-6 py-3 text-[9px] font-black text-gray-400 uppercase tracking-widest text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {candidates.map((c) => (
              <tr 
                key={c.id} 
                onClick={() => onSelect(c)}
                className={`cursor-pointer transition-all ${selectedId === c.id ? 'bg-blue-50/50' : 'hover:bg-gray-50/50'}`}
              >
                <td className="px-6 py-4">
                  <p className="font-black text-gray-800 text-xs tracking-tight">{c.containerId}</p>
                  <p className="text-[9px] text-gray-400 font-bold uppercase">{c.dateAdded}</p>
                </td>
                <td className="px-6 py-4">
                   <div className="flex justify-center gap-1">
                      {/* Dot Indicator buat 3 Stage */}
                      <div className={`w-1.5 h-1.5 rounded-full ${c.status === 'Approved' ? 'bg-green-500' : 'bg-blue-500 animate-pulse'}`} title="OPS" />
                      <div className={`w-1.5 h-1.5 rounded-full ${c.status === 'Approved' ? 'bg-green-500' : 'bg-gray-200'}`} title="Atasan" />
                      <div className={`w-1.5 h-1.5 rounded-full ${c.status === 'Approved' ? 'bg-green-500' : 'bg-gray-200'}`} title="IA" />
                   </div>
                </td>
                <td className="px-6 py-4 text-right">
                  <div className={`inline-flex p-1.5 rounded-lg ${selectedId === c.id ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-400'}`}>
                    <ChevronRight className="w-3 h-3" />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}