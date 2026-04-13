import React, { useState } from "react";
import { Search, Calendar, PlusCircle, AlertCircle, CheckCircle2, TrendingUp } from "lucide-react";

// 1. Export Interface agar bisa dipakai di Dashboard.tsx
export interface SimpleCandidate {
  id: string;
  container_id: string;
  date_added: string;
  umur: number;
  total_eor: number;
  scrap_reason: string;
}

const DUMMY_QUEUE: SimpleCandidate[] = [
  { id: "1", container_id: "CTN-U-9001", date_added: "2026-04-08", umur: 12, total_eor: 42000000, scrap_reason: "Usia produktif habis" },
  { id: "2", container_id: "CTN-U-7721", date_added: "2026-04-08", umur: 4, total_eor: 38500000, scrap_reason: "Kerusakan struktur berat" },
  { id: "3", container_id: "CTN-U-1120", date_added: "2026-04-07", umur: 15, total_eor: 12000000, scrap_reason: "Masa pakai > 15 tahun" },
  { id: "4", container_id: "CTN-U-4452", date_added: "2026-04-07", umur: 8, total_eor: 51000000, scrap_reason: "EOR tidak ekonomis" },
  { id: "5", container_id: "CTN-U-2290", date_added: "2026-04-06", umur: 6, total_eor: 36000000, scrap_reason: "Kriteria Rule-Based" },
  { id: "6", container_id: "CTN-U-8812", date_added: "2026-04-05", umur: 7, total_eor: 39000000, scrap_reason: "Kerusakan korosi berat" },
];

interface CandidateTableProps {
  onAddToQueue?: (candidate: SimpleCandidate) => void;
}

// 2. Gunakan Named Export 'export function'
export function CandidateTable({ onAddToQueue }: CandidateTableProps) {
  const [search, setSearch] = useState("");
  const [localCandidates, setLocalCandidates] = useState(DUMMY_QUEUE);

  const handleAdd = (candidate: SimpleCandidate) => {
    setLocalCandidates(prev => prev.filter(c => c.id !== candidate.id));
    if (onAddToQueue) onAddToQueue(candidate);
  };

  const filtered = localCandidates.filter(c => 
    c.container_id.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="bg-white rounded-[2rem] border border-gray-100 shadow-xl shadow-gray-200/20 overflow-hidden transition-all">
      <div className="px-6 py-4 border-b border-gray-50 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-amber-50 rounded-xl text-amber-600">
            <TrendingUp className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-sm font-black text-gray-900 uppercase tracking-tighter leading-none">Container Candidate</h2>
            <p className="text-[10px] text-gray-400 font-bold uppercase mt-1 tracking-widest">Rule-Based Detection</p>
          </div>
        </div>
        
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-300" />
          <input 
            type="text"
            placeholder="Cari ID Kontainer..."
            className="pl-9 pr-4 py-2 bg-gray-50 border-none rounded-xl text-xs outline-none focus:ring-2 focus:ring-blue-500 w-full sm:w-56 font-bold text-gray-700"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50/50 border-b border-gray-50">
              <th className="px-6 py-3 text-[9px] font-black text-gray-400 uppercase tracking-widest">Asset Details</th>
              <th className="px-6 py-3 text-[9px] font-black text-gray-400 uppercase tracking-widest text-center">System Analysis</th>
              <th className="px-6 py-3 text-[9px] font-black text-gray-400 uppercase tracking-widest text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {filtered.length > 0 ? (
              filtered.map((c) => (
                <tr key={c.id} className="hover:bg-blue-50/20 transition-colors group">
                  <td className="px-6 py-4">
                    <p className="font-black text-gray-800 text-sm tracking-tight">{c.container_id}</p>
                    <div className="flex items-center gap-2 mt-0.5">
                      <Calendar className="w-3 h-3 text-gray-300" />
                      <p className="text-[9px] text-gray-400 font-bold uppercase">Detected: {c.date_added}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex justify-center gap-3">
                      <div className="text-center px-3 py-1 bg-gray-50 rounded-lg border border-gray-100 min-w-[60px]">
                        <p className="text-[7px] text-gray-400 font-black uppercase tracking-tighter">Age</p>
                        <p className={`text-[10px] font-black ${c.umur > 5 ? 'text-red-500' : 'text-gray-700'}`}>
                          {c.umur} Years
                        </p>
                      </div>
                      <div className="text-center px-3 py-1 bg-gray-50 rounded-lg border border-gray-100 min-w-[60px]">
                        <p className="text-[7px] text-gray-400 font-black uppercase tracking-tighter">Est. Cost</p>
                        <p className={`text-[10px] font-black ${c.total_eor > 35000000 ? 'text-red-500' : 'text-gray-700'}`}>
                          Rp {Math.floor(c.total_eor / 1000000)}M
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button 
                      onClick={() => handleAdd(c)}
                      className="p-2 bg-blue-50 text-blue-600 rounded-xl hover:bg-blue-600 hover:text-white transition-all shadow-sm flex items-center gap-2 ml-auto group-hover:scale-105 active:scale-95"
                    >
                      <PlusCircle className="w-4 h-4" />
                      <span className="text-[10px] font-black uppercase tracking-tighter pr-1">Add to Queue</span>
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={3} className="px-6 py-16 text-center">
                   <div className="flex flex-col items-center justify-center opacity-40">
                      <CheckCircle2 className="w-10 h-10 text-green-400 mb-3" />
                      <p className="text-[10px] font-black text-gray-900 uppercase tracking-widest">Candidate Queue Cleared</p>
                   </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <div className="px-6 py-3 bg-gray-50/50 border-t border-gray-50 flex items-center gap-2">
         <AlertCircle className="w-3.5 h-3.5 text-amber-500" />
         <p className="text-[8px] font-bold text-gray-400 uppercase tracking-tight">
            Sistem memantau kriteria Age &gt; 5 Tahun atau Biaya Perbaikan &gt; 35 Juta secara otomatis.
         </p>
      </div>
    </div>
  );
}