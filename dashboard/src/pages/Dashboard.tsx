import React, { useState, useEffect } from "react";
import {
  LayoutDashboard,
  ChevronRight,
  CheckCircle2,
  Clock,
  Box,
  X,
  AlertCircle,
  ArrowUpRight,
  ShieldAlert,
  Activity,
  Trash2,
  Search,
  Settings
} from "lucide-react";

// --- IMPORT KOMPONEN CUSTOM ---
// Pastikan file-file ini ada di folder /src/components/
import { KPICards } from "../components/KPICards";
import { ScrapReadiness } from "../components/ScrapReadiness";
import { CandidateTable, type SimpleCandidate } from "../components/CandidateTable";
import { StockStatusCards } from "../components/StockStatusCards";
import { PendingQueueGrid } from "../components/PendingQueueGrid";
import { QueueTable } from "../components/QueueTable";
import { ChainOfAuthorization } from "../components/ChainOfAuthorization";
import { ProcessMonitoring } from "../components/ProcessMonitoring"; // Pastikan Exported
import { InvestigationPanel } from "../components/InvestigationPanel"; // Pastikan Exported

// --- HARDCODED DATA ---
const THRESHOLD = 35;

const HARDCODED_PENDING_DATA: SimpleCandidate[] = Array.from({ length: 32 }, (_, i) => ({
  id: `pending-${i}`,
  container_id: `CTN-Q-${500 + i}`, // pakai underscore sesuai error
  date_added: "2026-04-07",         // pakai underscore sesuai error
  status: "Pending",
  umur: Math.floor(Math.random() * 10) + 5,
  total_eor: Math.floor(Math.random() * 20000000) + 20000000, // pakai underscore
  scrap_reason: "Kriteria Umur & Biaya EOR Tinggi" // Properti yang tadi hilang
}));

const INITIAL_CANDIDATES = [
  { id: "c1", containerId: "CTN-U-9001", dateAdded: "2026-04-01", umur: 12, totalEor: 42000000, status: "Pending Review" },
  { id: "c2", containerId: "CTN-U-7721", dateAdded: "2026-04-01", umur: 4, totalEor: 38500000, status: "Pending Review" },
  { id: "c3", containerId: "CTN-U-1102", dateAdded: "2026-04-02", umur: 15, totalEor: 15000000, status: "Pending Review" },
  ...Array.from({ length: 34 }, (_, i) => ({
    id: `approved-${i}`,
    containerId: `CTN-READY-${200 + i}`,
    dateAdded: "2026-03-20",
    umur: 9,
    totalEor: 32000000,
    status: "Approved",
    batchId: i < 30 ? "BATCH-2026-001" : undefined 
  }))
];

type TabId = "overview" | "candidates" | "approval" | "monitoring" | "investigation";

export function Dashboard() {
  const [activeTab, setActiveTab] = useState<TabId>("overview");
  const [animating, setAnimating] = useState(false);
  const [candidates, setCandidates] = useState<any[]>(INITIAL_CANDIDATES);
  const [pendingQueue, setPendingQueue] = useState<SimpleCandidate[]>(HARDCODED_PENDING_DATA);
  const [selectedCandidate, setSelectedCandidate] = useState<any | null>(null);
  
  const [showRejectModal, setShowRejectModal] = useState(false);
  const [rejectContext, setRejectContext] = useState<{stageId: string, type: string} | null>(null);

  // LOGIKA DATA
  const isTriggerDate = new Date().getDate() === 1 || new Date().getDate() === 15;
  
  const candidateQueue = candidates.filter(c => 
    !["Approved", "Processing", "Completed", "Flagged"].includes(c.status)
  );

  // Data untuk ProcessMonitoring: Hanya yang sudah masuk Batch atau status Approved/Processing
  const monitoringData = candidates.filter(c => 
    ["Approved", "Processing", "Completed"].includes(c.status)
  );

  // Data untuk Investigation: Hanya yang statusnya Flagged/Dispute
  const investigationCases = candidates.filter(c => c.status === "Flagged");

  const approvedCount = candidates.filter(c => c.status === "Approved" && !c.batchId).length;

  useEffect(() => {
    if (approvedCount >= THRESHOLD) {
      const newBatchId = `BATCH-${new Date().getFullYear()}-${Math.floor(Math.random() * 900) + 100}`;
      setCandidates(prev => prev.map(c => 
        (c.status === "Approved" && !c.batchId) ? { ...c, batchId: newBatchId, status: "Processing" } : c
      ));
    }
  }, [approvedCount]);

  const handleAction = (stageId: string, data: any) => {
    if (data.type === 'dispute' || data.type === 'reject') {
      setRejectContext({ stageId, type: data.type });
      setShowRejectModal(true);
    } else if (stageId.includes("ia-approve") || stageId.includes("ia-final")) {
      setCandidates(prev => prev.map(c => c.id === selectedCandidate.id ? { ...c, status: "Approved" } : c));
      setSelectedCandidate(null);
    }
  };

  const confirmReject = (reason: string) => {
    setCandidates(prev => prev.map(c => 
      c.id === selectedCandidate.id ? { ...c, status: "Flagged", notes: reason } : c
    ));
    setSelectedCandidate(null);
    setShowRejectModal(false);
  };

  const handleTabChange = (id: TabId) => {
    setActiveTab(id);
    setSelectedCandidate(null);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans text-gray-900">
      <header className="bg-white border-b border-gray-200 sticky top-0 z-30 shadow-sm">
        <div className="max-w-screen-xl mx-auto px-5 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-600 rounded-xl shadow-lg shadow-blue-100">
              <LayoutDashboard className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-sm font-black uppercase tracking-tight leading-none">Scrap Asset Control</h1>
              <div className="flex items-center gap-1 text-[10px] text-gray-400 font-bold uppercase mt-1 tracking-widest">
                <span>Enterprise Dashboard</span>
                <ChevronRight className="w-3 h-3" />
                <span className="text-blue-600">{activeTab}</span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-4">
             <div className="px-4 py-1.5 bg-blue-50 border border-blue-100 rounded-full flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-blue-600 rounded-full animate-pulse"></div>
                <span className="text-[10px] font-black text-blue-700 uppercase tracking-widest">Ready: {approvedCount} / 35</span>
             </div>
             <div className="w-8 h-8 rounded-full bg-gray-900 flex items-center justify-center text-white text-xs font-black shadow-lg">A</div>
          </div>
        </div>
        <div className="max-w-screen-xl mx-auto px-5">
          <div className="flex gap-0 border-t border-gray-100 overflow-x-auto no-scrollbar">
            {["overview", "candidates", "approval", "monitoring", "investigation"].map((id) => (
              <button 
                key={id} 
                onClick={() => handleTabChange(id as TabId)} 
                className={`px-6 py-4 text-[10px] font-black uppercase tracking-[0.2em] border-b-2 transition-all shrink-0 ${
                  activeTab === id ? "border-blue-600 text-blue-700 bg-blue-50/30" : "border-transparent text-gray-400"
                }`}
              >
                {id.replace('_', ' ')}
              </button>
            ))}
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-screen-xl mx-auto w-full px-5 py-8 overflow-y-auto">
        <div className="transition-all duration-300">
          
          {activeTab === "overview" && (
  <div className="space-y-8 animate-in fade-in duration-500">
    {/* 1. Barisan Card Statistik Utama */}
    <KPICards candidates={candidates} />

    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      {/* 2. Visualisasi Progress Batch (Kiri - Lebar 4) */}
      <div className="lg:col-span-4 space-y-6">
        <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-xl shadow-gray-200/20">
          <h3 className="text-xs font-black text-gray-400 uppercase tracking-[0.2em] mb-6">Current Batch Status</h3>
          <ScrapReadiness candidates={candidates} />
          <div className="mt-8 p-6 bg-blue-50 rounded-3xl border border-blue-100">
            <p className="text-[10px] font-black text-blue-600 uppercase tracking-widest mb-1">System Recommendation</p>
            <p className="text-xs font-bold text-blue-900 leading-relaxed">
              Terdapat {candidates.filter(c => c.totalEor > 40000000 && c.status === "Pending Review").length} unit dengan EOR &gt; 40jt. Prioritaskan approval untuk mempercepat pembentukan batch.
            </p>
          </div>
        </div>

        {/* Status Per Departemen */}
        <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-xl shadow-gray-200/20">
          <h3 className="text-xs font-black text-gray-400 uppercase tracking-[0.2em] mb-4">Approval Health</h3>
          <div className="space-y-4">
             {[
               { label: 'Operations', count: 12, color: 'bg-blue-500' },
               { label: 'Atasan Manager', count: 5, color: 'bg-indigo-500' },
               { label: 'Internal Audit', count: 2, color: 'bg-emerald-500' }
             ].map(dept => (
               <div key={dept.label}>
                 <div className="flex justify-between text-[10px] font-black uppercase mb-1.5">
                   <span>{dept.label}</span>
                   <span className="text-gray-400">{dept.count} Units</span>
                 </div>
                 <div className="w-full h-1.5 bg-gray-50 rounded-full overflow-hidden">
                   <div className={`h-full ${dept.color}`} style={{ width: `${(dept.count/20)*100}%` }} />
                 </div>
               </div>
             ))}
          </div>
        </div>
      </div>

      {/* 3. Tabel Deteksi & Kandidat Terbaru (Kanan - Lebar 8) */}
      <div className="lg:col-span-8 space-y-6">
        <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-xl shadow-gray-200/20">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-sm font-black text-gray-900 uppercase tracking-tighter italic">Rule-Based Detection</h3>
              <p className="text-[10px] text-gray-400 font-bold uppercase mt-1 tracking-widest">Auto-filtered by Age & EOR Criteria</p>
            </div>
            <button className="p-3 bg-gray-50 rounded-2xl text-gray-400 hover:text-blue-600 transition-all">
              <Settings className="w-4 h-4" />
            </button>
          </div>
          <CandidateTable onAddToQueue={(u) => setPendingQueue(prev => [...prev, u])} />
        </div>
      </div>
    </div>
  </div>
)}

          {activeTab === "candidates" && (
            <div className="space-y-8 animate-in fade-in">
              <StockStatusCards stockStatus="OK" purchaseStatus="Pending" />
              <PendingQueueGrid queue={pendingQueue} onRemove={(id) => setPendingQueue(q => q.filter(x => x.id !== id))} isTriggerDate={isTriggerDate} />
              <CandidateTable onAddToQueue={(u) => setPendingQueue(prev => [...prev, u])} />
            </div>
          )}

          {activeTab === "approval" && (
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
              <div className="lg:col-span-2 space-y-6">
                <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-xl shadow-gray-200/20 relative overflow-hidden">
                   <div className="absolute top-0 right-0 p-8 opacity-5"><Activity className="w-20 h-20 text-blue-600" /></div>
                   <h4 className="text-[10px] font-black text-gray-400 uppercase mb-6 italic tracking-widest text-center">Batching Reservoir</h4>
                   <div className="flex justify-between items-end mb-3">
                      <span className="text-3xl font-black tracking-tighter">{approvedCount} <span className="text-sm text-gray-400">/ 35</span></span>
                      <span className="text-[9px] font-black text-blue-600 bg-blue-50 px-2 py-1 rounded-lg uppercase tracking-widest">Collecting</span>
                   </div>
                   <div className="w-full h-3 bg-gray-100 rounded-full overflow-hidden p-0.5">
                      <div className="h-full bg-blue-600 rounded-full transition-all duration-1000" style={{ width: `${(approvedCount/35)*100}%` }} />
                   </div>
                </div>
                <QueueTable candidates={candidateQueue} onSelect={setSelectedCandidate} selectedId={selectedCandidate?.id} />
              </div>
              <div className="lg:col-span-3">
                {selectedCandidate ? (
                  <ChainOfAuthorization containerId={selectedCandidate.containerId} onAction={handleAction} />
                ) : (
                  <div className="h-full min-h-[500px] border-2 border-dashed border-gray-200 rounded-[3rem] flex flex-col items-center justify-center text-gray-300 text-center p-10">
                    <Box className="w-16 h-16 opacity-10 mb-6" />
                    <p className="text-[11px] font-black uppercase tracking-[0.3em]">Select an Asset from Queue</p>
                  </div>
                )}
              </div>
            </div>
          )}

          {activeTab === "monitoring" && (
            <ProcessMonitoring candidates={monitoringData} />
          )}

          {activeTab === "investigation" && (
            <InvestigationPanel cases={investigationCases} onCasesChange={setCandidates} />
          )}

        </div>
      </main>

      {/* REJECT MODAL */}
      {showRejectModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-gray-900/80 backdrop-blur-md animate-in fade-in">
          <div className="bg-white rounded-[3rem] w-full max-w-md p-12 shadow-2xl shadow-black animate-in zoom-in-95">
             <div className="flex justify-between items-center mb-8">
                <h3 className="text-2xl font-black tracking-tighter uppercase italic text-red-600">
                   {rejectContext?.type?.toUpperCase()} INITIATED
                </h3>
                <button onClick={() => setShowRejectModal(false)} className="p-2 hover:bg-gray-100 rounded-full transition-all text-gray-400">
                   <X className="w-6 h-6" />
                </button>
             </div>
             <div className="space-y-6">
                <div className="bg-red-50 p-4 rounded-2xl border border-red-100 flex items-start gap-3">
                   <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                   <p className="text-[9px] font-bold text-red-700 uppercase leading-relaxed tracking-tight">
                      This action will move {selectedCandidate?.containerId} to the Investigation tab and notify the IA Manager.
                   </p>
                </div>
                <textarea placeholder="Provide detailed reason for audit trail..." className="w-full p-6 bg-gray-50 border-none rounded-2xl text-xs font-bold h-32 outline-none focus:ring-2 focus:ring-red-500 transition-all custom-scrollbar" />
                <button onClick={() => confirmReject("Disputed by Operational Lead")} className="w-full py-5 bg-red-600 text-white rounded-2xl text-[11px] font-black uppercase tracking-[0.2em] shadow-xl shadow-red-200 active:scale-95 transition-all">
                   Confirm & Flag Asset
                </button>
             </div>
          </div>
        </div>
      )}

      <footer className="py-6 px-10 flex flex-col md:flex-row justify-between items-center text-[10px] font-black text-gray-400 border-t bg-white gap-4">
        <div className="flex items-center gap-2 uppercase tracking-widest">
           <Activity className="w-4 h-4 text-blue-600" />
           <span>Scrap Management Engine &copy; 2026</span>
        </div>
        <div className="flex items-center gap-3">
           <span className="flex items-center gap-1.5 text-green-600 bg-green-50 px-3 py-1 rounded-full border border-green-100">
              <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" /> OPERATIONAL
           </span>
           <span className="uppercase tracking-widest opacity-60">SPIL Performance Excellence Division</span>
        </div>
      </footer>
    </div>
  );
}