import React, { useState } from "react";
import { 
  ChevronRight, Layers, Calendar, CheckCircle2, 
  Clock, AlertTriangle, Scale, ArrowLeft, X, Filter, Search, Settings2, Info, AlertCircle
} from "lucide-react";

// --- IMPORT KOMPONEN ---
// Pastikan path ini benar sesuai struktur folder kamu
import { KanibalisasiPanel } from "./KanibalisasiPanel";

// --- HARDCODED DATA ---
const INITIAL_CANDIDATES = [
  { id: "c1", containerId: "CTN-U-9001", dateAdded: "2026-04-01", status: "Completed", originalWeight: 2250, scrapWeight: 2100, kanibalWeight: 150 },
  { id: "c2", containerId: "CTN-U-7721", dateAdded: "2026-04-01", status: "Pending", originalWeight: null, scrapWeight: null, kanibalWeight: null },
  { id: "c3", containerId: "CTN-U-1102", dateAdded: "2026-04-02", status: "Flagged", originalWeight: 2300, scrapWeight: 1800, kanibalWeight: 200 },
  { id: "c4", containerId: "CTN-U-4452", dateAdded: "2026-04-03", status: "Pending", originalWeight: null, scrapWeight: null, kanibalWeight: null },
];

const MASTER_PARTS = [
  { id: "p1", name: "Door Locking Bar", weight: 15.5 },
  { id: "p2", name: "Corner Casting", weight: 8.2 },
  { id: "p3", name: "Door Gasket", weight: 4.5 },
  { id: "p4", name: "Floor Plank (Steel)", weight: 12.0 },
];

export function ProcessMonitoring() {
  const [selectedBatchId, setSelectedBatchId] = useState<string | null>(null);
  const [editingUnit, setEditingUnit] = useState<any | null>(null);
  const [candidates, setCandidates] = useState(INITIAL_CANDIDATES);
  
  // State Input
  const [inputOriginalWeight, setInputOriginalWeight] = useState<string>("");
  const [inputScrapWeight, setInputScrapWeight] = useState<string>("");
  const [tempKanibalWeight, setTempKanibalWeight] = useState(0); // Menampung berat dari KanibalisasiPanel
  
  const batchId = "BATCH-2026-APR-001";
  const doneCount = candidates.filter(c => c.status === "Completed" || c.status === "Flagged").length;

  // Rekonsiliasi Berat
  const numOriginal = parseFloat(inputOriginalWeight) || 0;
  const numScrap = parseFloat(inputScrapWeight) || 0;
  const calculatedTotal = numScrap + tempKanibalWeight;
  const isWeightMatch = numOriginal > 0 && Math.abs(numOriginal - calculatedTotal) < 0.1;

  const openInputModal = (unit: any) => {
    setEditingUnit(unit);
    setInputOriginalWeight("");
    setInputScrapWeight("");
    setTempKanibalWeight(0);
  };

  const handleFinalize = () => {
    const finalStatus = isWeightMatch ? "Completed" : "Flagged";
    setCandidates(prev => prev.map(c => 
      c.id === editingUnit.id 
      ? { ...c, status: finalStatus, originalWeight: numOriginal, scrapWeight: numScrap, kanibalWeight: tempKanibalWeight } 
      : c
    ));
    setEditingUnit(null);
  };

  if (!selectedBatchId) {
    return (
      <div className="space-y-4 animate-in fade-in duration-500">
        <h2 className="text-xl font-black text-gray-900 tracking-tight uppercase italic text-center">Monitoring & Execution</h2>
        <div onClick={() => setSelectedBatchId(batchId)} className="bg-white border-2 border-gray-100 rounded-[2.5rem] p-8 hover:border-blue-500 hover:shadow-2xl transition-all cursor-pointer group max-w-4xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-center gap-6">
              <div className="p-5 bg-blue-600 rounded-2xl text-white shadow-lg shadow-blue-200">
                <Layers className="w-8 h-8" />
              </div>
              <div>
                <h3 className="font-black text-gray-900 text-2xl tracking-tighter uppercase">{batchId}</h3>
                <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest mt-1">Batch Status: Processing</p>
              </div>
            </div>
            <div className="flex items-center gap-10">
              <div className="text-right">
                <p className="text-[10px] text-gray-400 font-black uppercase mb-2">Completion</p>
                <div className="flex items-center gap-4">
                    <span className="text-2xl font-black text-gray-900">{doneCount}/35</span>
                    <div className="w-40 h-2 bg-gray-100 rounded-full overflow-hidden">
                        <div className="h-full bg-blue-600" style={{ width: `${(doneCount / 35) * 100}%` }}/>
                    </div>
                </div>
              </div>
              <ChevronRight className="w-6 h-6 text-gray-300 group-hover:text-blue-600" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500">
      <div className="flex justify-between items-center">
        <button onClick={() => setSelectedBatchId(null)} className="flex items-center gap-2 text-[10px] font-black text-gray-400 hover:text-blue-600 bg-white px-6 py-3 rounded-xl border border-gray-100 shadow-sm uppercase tracking-widest">
          <ArrowLeft className="w-4 h-4" /> Back to Batches
        </button>
      </div>

      <div className="bg-white border border-gray-100 rounded-[2.5rem] overflow-hidden shadow-xl shadow-gray-200/20">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-100">
              <th className="px-8 py-5 text-[9px] font-black text-gray-400 uppercase tracking-widest text-center">Unit</th>
              <th className="px-8 py-5 text-[9px] font-black text-gray-400 uppercase tracking-widest text-center">Breakdown (Kg)</th>
              <th className="px-8 py-5 text-[9px] font-black text-gray-400 uppercase tracking-widest text-center">Status</th>
              <th className="px-8 py-5 text-[9px] font-black text-gray-400 uppercase tracking-widest text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {candidates.map((unit) => (
              <tr key={unit.id} className="hover:bg-blue-50/20 transition-colors">
                <td className="px-8 py-5 text-center font-black text-gray-900 uppercase">{unit.containerId}</td>
                <td className="px-8 py-5">
                    <div className="flex justify-center gap-8">
                       <div className="text-center"><p className="text-[8px] text-gray-400 font-black uppercase">Orig</p><p className="text-xs font-black">{unit.originalWeight ?? '-'}</p></div>
                       <div className="text-center"><p className="text-[8px] text-blue-400 font-black uppercase">Part</p><p className="text-xs font-black text-blue-600">{unit.kanibalWeight ?? '-'}</p></div>
                       <div className="text-center"><p className="text-[8px] text-green-400 font-black uppercase">Scrap</p><p className="text-xs font-black text-green-600">{unit.scrapWeight ?? '-'}</p></div>
                    </div>
                </td>
                <td className="px-8 py-5 text-center">
                    <div className="flex justify-center">
                        {unit.status === "Flagged" ? (
                          <span className="px-4 py-1.5 bg-red-600 text-white text-[8px] font-black rounded-full uppercase">Flagged</span>
                        ) : unit.status === "Completed" ? (
                          <span className="px-4 py-1.5 bg-green-100 text-green-700 text-[8px] font-black rounded-full border border-green-200 uppercase">Verified</span>
                        ) : <span className="text-gray-300 text-[9px] font-bold uppercase italic tracking-widest">Pending</span>}
                    </div>
                </td>
                <td className="px-8 py-5 text-right">
                  <button 
                    onClick={() => openInputModal(unit)}
                    className={`px-6 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all ${unit.status === "Pending" ? "bg-blue-600 text-white hover:bg-blue-700" : "bg-gray-100 text-gray-300 cursor-not-allowed"}`}
                    disabled={unit.status !== "Pending"}
                  >
                    Input Data
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {editingUnit && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-gray-900/90 backdrop-blur-md">
          <div className="bg-white rounded-[3rem] w-full max-w-4xl max-h-[95vh] overflow-hidden flex flex-col shadow-2xl">
            <div className="px-10 py-8 border-b border-gray-100 flex justify-between items-center">
                <h3 className="font-black text-gray-900 text-xl tracking-tighter uppercase">Execution: {editingUnit.containerId}</h3>
                <button onClick={() => setEditingUnit(null)} className="p-2 hover:bg-red-50 text-gray-400 rounded-full"><X className="w-6 h-6" /></button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-10 space-y-8 custom-scrollbar">
              <div className="grid grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest">Original Weight (Kg)</label>
                    <input type="number" value={inputOriginalWeight} onChange={(e) => setInputOriginalWeight(e.target.value)} className="w-full bg-gray-50 rounded-2xl p-5 text-2xl font-black outline-none" placeholder="0.00" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest">Scrap Weight (Kg)</label>
                    <input type="number" value={inputScrapWeight} onChange={(e) => setInputScrapWeight(e.target.value)} className="w-full bg-gray-50 rounded-2xl p-5 text-2xl font-black outline-none" placeholder="0.00" />
                  </div>
              </div>

              {/* ✅ MENGGUNAKAN KOMPONEN KANIBALISASIPANEL SESUAI PERMINTAAN */}
              <div className="border-2 border-gray-50 rounded-[2rem] p-4 bg-gray-50/30">
                <KanibalisasiPanel 
                  masterParts={MASTER_PARTS} 
                  onWeightChange={(totalWeight) => setTempKanibalWeight(totalWeight)} 
                />
              </div>

              {/* RECONCILIATION SUMMARY */}
              <div className={`p-8 rounded-[2.5rem] border-4 transition-all duration-500 ${isWeightMatch ? 'bg-green-600 border-green-400' : 'bg-gray-900 border-gray-800'}`}>
                <div className="flex justify-between items-center text-white">
                    <div className="flex items-center gap-5">
                        <div className={`p-4 rounded-2xl ${isWeightMatch ? 'bg-white text-green-600' : 'bg-red-600 text-white animate-pulse'}`}>
                            {isWeightMatch ? <CheckCircle2 className="w-8 h-8" /> : <AlertCircle className="w-8 h-8" />}
                        </div>
                        <div>
                            <p className="text-[10px] font-black uppercase opacity-50">Status</p>
                            <p className="text-xl font-black">{isWeightMatch ? "SYSTEM VALID" : "MISMATCH"}</p>
                        </div>
                    </div>
                    <div className="text-right">
                        <p className="text-[10px] font-black uppercase opacity-50">Calculated (Scrap + Part)</p>
                        <p className="text-3xl font-black">{calculatedTotal.toFixed(1)} <span className="text-xs">Kg</span></p>
                    </div>
                </div>
              </div>
            </div>

            <div className="px-10 py-8 border-t border-gray-100 flex justify-end gap-4">
                <button onClick={() => setEditingUnit(null)} className="px-8 py-4 bg-white border border-gray-200 rounded-2xl text-[10px] font-black uppercase tracking-widest">Cancel</button>
                <button onClick={handleFinalize} className="px-12 py-4 bg-blue-600 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-blue-700 shadow-xl shadow-blue-200">Submit Final Data</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}