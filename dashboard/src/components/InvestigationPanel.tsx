import React, { useState } from "react";
import { 
  Search, 
  AlertOctagon, 
  ChevronDown, 
  ChevronUp, 
  MessageSquare, 
  ShieldCheck,
  Calendar,
  UserCircle,
  History,
  CheckCircle2,
  Filter
} from "lucide-react";

// --- HARDCODED INITIAL CASES ---
const INITIAL_CASES = [
  { 
    id: "INV-2026-001", 
    containerId: "CTN-U-1102", 
    dateOpened: "2026-04-02", 
    status: "Open", 
    discrepancy: 300.5, 
    notes: "Selisih berat signifikan ditemukan pada saat input berat scrap. Berat awal 2300kg, namun akumulasi hanya 1999.5kg.",
    flaggedBy: "Kevin (IA Mgr)"
  },
  { 
    id: "INV-2026-002", 
    containerId: "CTN-READY-245", 
    dateOpened: "2026-04-05", 
    status: "In Progress", 
    discrepancy: 0, 
    notes: "Dispute oleh Depot Manager. Foto kerusakan pilar tidak sesuai dengan estimasi biaya perbaikan yang diajukan.",
    flaggedBy: "Andi (Field Auditor)"
  },
  { 
    id: "INV-2026-003", 
    containerId: "CTN-U-9001", 
    dateOpened: "2026-03-30", 
    status: "Closed", 
    discrepancy: 12.0, 
    notes: "Investigasi selesai. Selisih 12kg dianggap wajar karena faktor korosi plat besi yang parah.",
    flaggedBy: "Siti (IA Senior)"
  }
];

export function InvestigationPanel() {
  const [cases, setCases] = useState(INITIAL_CASES);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [editingNote, setEditingNote] = useState<string | null>(null);
  const [noteText, setNoteText] = useState("");

  const updateStatus = (id: string, status: string) => {
    setCases(cases.map((c) => (c.id === id ? { ...c, status } : c)));
  };

  const saveNote = (id: string) => {
    setCases(cases.map((c) => (c.id === id ? { ...c, notes: noteText } : c)));
    setEditingNote(null);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-700">
      {/* Header Banner - Soft & Professional */}
      <div className="bg-slate-900 rounded-[2.5rem] p-10 text-white shadow-xl overflow-hidden relative">
        <div className="absolute top-0 right-0 p-10 opacity-5">
          <ShieldCheck className="w-32 h-32" />
        </div>
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-6">
            <div className="p-4 bg-white/10 backdrop-blur-md rounded-3xl border border-white/10">
              <Search className="w-8 h-8 text-indigo-400" />
            </div>
            <div>
              <h2 className="text-2xl font-black tracking-tight uppercase italic">Audit Center</h2>
              <p className="text-xs font-medium text-slate-400 uppercase tracking-widest mt-1">Quality & Integrity Control</p>
            </div>
          </div>
          <div className="flex gap-3">
            <div className="bg-slate-800/50 px-5 py-3 rounded-2xl border border-white/5">
              <p className="text-xl font-black text-rose-400">{cases.filter(c => c.status === 'Open').length}</p>
              <p className="text-[8px] font-bold uppercase tracking-widest text-slate-500">Unresolved</p>
            </div>
            <div className="bg-slate-800/50 px-5 py-3 rounded-2xl border border-white/5">
              <p className="text-xl font-black text-indigo-400">{cases.filter(c => c.status === 'In Progress').length}</p>
              <p className="text-[8px] font-bold uppercase tracking-widest text-slate-500">In Review</p>
            </div>
          </div>
        </div>
      </div>

      {/* Filter Bar Simple */}
      <div className="flex items-center justify-between px-4">
        <div className="flex items-center gap-2 text-slate-400">
          <Filter className="w-4 h-4" />
          <span className="text-[10px] font-black uppercase tracking-widest">Active Investigation List</span>
        </div>
      </div>

      {/* List Cases */}
      <div className="grid grid-cols-1 gap-4">
        {cases.map((c) => (
          <div 
            key={c.id} 
            className={`group bg-white rounded-[2rem] border transition-all duration-500 ${
              expanded === c.id 
                ? 'border-indigo-500 shadow-2xl shadow-indigo-500/10 ring-1 ring-indigo-50/50' 
                : 'border-slate-100 hover:border-slate-200'
            }`}
          >
            <div
              className="px-8 py-6 cursor-pointer flex items-center justify-between"
              onClick={() => setExpanded((prev) => (prev === c.id ? null : c.id))}
            >
              <div className="flex items-center gap-6">
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-colors ${
                  c.status === 'Open' ? 'bg-rose-50 text-rose-500' : 
                  c.status === 'In Progress' ? 'bg-indigo-50 text-indigo-500' : 
                  'bg-emerald-50 text-emerald-500'
                }`}>
                  <AlertOctagon className="w-6 h-6" />
                </div>
                <div>
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-black text-slate-800 uppercase tracking-tight">{c.containerId}</span>
                    <div className={`h-1.5 w-1.5 rounded-full ${
                       c.status === 'Open' ? 'bg-rose-500' : 
                       c.status === 'In Progress' ? 'bg-indigo-500' : 
                       'bg-emerald-500'
                    }`} />
                    <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">{c.status}</span>
                  </div>
                  <div className="flex items-center gap-4 mt-1.5">
                    <div className="flex items-center gap-1.5 text-[9px] font-bold text-slate-400 uppercase">
                      <Calendar className="w-3 h-3" /> {c.dateOpened}
                    </div>
                    <div className="flex items-center gap-1.5 text-[9px] font-bold text-slate-400 uppercase">
                      <UserCircle className="w-3 h-3" /> {c.flaggedBy}
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-8">
                <div className="text-right">
                  <p className="text-[8px] font-black text-slate-300 uppercase tracking-widest">Discrepancy</p>
                  <p className={`text-lg font-black tracking-tighter ${c.discrepancy > 0 ? 'text-rose-500' : 'text-slate-400'}`}>
                    {c.discrepancy > 0 ? `+${c.discrepancy} kg` : 'Review Required'}
                  </p>
                </div>
                <div className={`p-2 rounded-full transition-colors ${expanded === c.id ? 'bg-indigo-50 text-indigo-500' : 'text-slate-300 group-hover:text-slate-400'}`}>
                   {expanded === c.id ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                </div>
              </div>
            </div>

            {/* Expanded Content - Cleaner Logic */}
            {expanded === c.id && (
              <div className="px-8 pb-8 pt-2 animate-in slide-in-from-top-2 duration-300">
                <div className="h-px bg-slate-50 w-full mb-6" />
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  
                  {/* Status Selection */}
                  <div className="space-y-4">
                    <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">Update Status</p>
                    <div className="flex flex-col gap-2">
                      {["Open", "In Progress", "Closed"].map((st) => (
                        <button
                          key={st}
                          onClick={(e) => { e.stopPropagation(); updateStatus(c.id, st); }}
                          className={`group flex items-center justify-between px-5 py-3.5 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all ${
                            c.status === st 
                            ? 'bg-slate-900 text-white shadow-lg' 
                            : 'bg-slate-50 text-slate-400 hover:bg-slate-100 hover:text-slate-600'
                          }`}
                        >
                          {st}
                          {c.status === st && <CheckCircle2 className="w-4 h-4 text-indigo-400" />}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Notes Area */}
                  <div className="md:col-span-2 space-y-4">
                    <div className="flex items-center justify-between">
                      <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">Case Findings</p>
                      {editingNote !== c.id && (
                        <button
                          onClick={(e) => { e.stopPropagation(); setEditingNote(c.id); }}
                          className="text-[9px] font-black text-indigo-600 uppercase hover:text-indigo-800 transition-colors"
                        >
                          Edit Log
                        </button>
                      )}
                    </div>

                    {editingNote === c.id ? (
                      <div className="space-y-3">
                        <textarea
                          autoFocus
                          value={noteText}
                          onChange={(e) => setNoteText(e.target.value)}
                          className="w-full bg-slate-50 border-2 border-slate-100 rounded-[1.5rem] p-5 text-xs font-bold text-slate-700 outline-none focus:border-indigo-500 focus:bg-white transition-all h-32"
                        />
                        <div className="flex gap-2">
                          <button
                            onClick={() => saveNote(c.id)}
                            className="px-6 py-2.5 bg-indigo-600 text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-indigo-700 transition-all shadow-md shadow-indigo-200"
                          >
                            Save Log
                          </button>
                          <button
                            onClick={() => setEditingNote(null)}
                            className="px-6 py-2.5 bg-white border border-slate-200 text-slate-400 rounded-xl text-[10px] font-black uppercase hover:bg-slate-50 transition-all"
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="bg-slate-50/50 border border-slate-100 rounded-[1.5rem] p-6 relative group/note">
                        <div className="flex gap-4">
                           <MessageSquare className="w-4 h-4 text-slate-300 mt-0.5 shrink-0" />
                           <p className="text-xs font-bold text-slate-600 leading-relaxed italic">
                             "{c.notes || "Belum ada temuan audit untuk kasus ini."}"
                           </p>
                        </div>
                        <div className="mt-4 flex items-center gap-2 opacity-50">
                           <History className="w-3 h-3" />
                           <span className="text-[8px] font-black uppercase tracking-widest">Last updated: 2 hours ago</span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}