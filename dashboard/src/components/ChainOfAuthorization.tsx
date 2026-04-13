import React, { useState } from "react";
import { Eye, FileSignature, CheckCircle2, User, Calendar, ArrowRight, XCircle, Send } from "lucide-react";

interface ChainOfAuthorizationProps {
  containerId: string;
  onAction: (stageId: string, data: any) => void;
}

export function ChainOfAuthorization({ containerId, onAction }: ChainOfAuthorizationProps) {
  const [activeTier, setActiveTier] = useState(0); // 0: OPS, 1: Atasan, 2: IA
  const [formData, setFormData] = useState({
    pemeriksa: "",
    tanggal: new Date().toISOString().split('T')[0]
  });

  const tiers = [
    { id: "ops", label: "Operations", color: "blue" },
    { id: "atasan", label: "Approve Atasan", color: "indigo" },
    { id: "ia", label: "Internal Audit", color: "emerald" }
  ];

  const handleNext = (stepType: string) => {
    if (!formData.pemeriksa) return alert("Isi nama pemeriksa dulu!");
    
    onAction(`${tiers[activeTier].id}-${stepType}`, formData);
    
    // Jika sudah tahap Approve (step 2), pindah ke Tier berikutnya
    if (stepType === 'approve' && activeTier < 2) {
      setActiveTier(prev => prev + 1);
      setFormData({ ...formData, pemeriksa: "" });
    }
  };

  return (
    <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-2xl shadow-gray-200/40 overflow-hidden animate-in fade-in zoom-in-95 duration-500">
      {/* Header & Stepper */}
      <div className="bg-gray-50/50 border-b border-gray-100 p-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div>
            <h3 className="text-xl font-black text-gray-900 tracking-tighter uppercase italic">Authorization Path</h3>
            <p className="text-[10px] font-black text-blue-600 tracking-[0.3em] uppercase mt-1">{containerId}</p>
          </div>

          {/* Stepper Bulet-Bulet */}
          <div className="flex items-center gap-4">
            {tiers.map((tier, idx) => (
              <React.Fragment key={tier.id}>
                <div className="flex flex-col items-center gap-2">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center font-black text-xs transition-all duration-500 ${
                    activeTier === idx ? 'bg-blue-600 text-white ring-4 ring-blue-100 scale-110' : 
                    activeTier > idx ? 'bg-green-500 text-white' : 'bg-gray-200 text-gray-400'
                  }`}>
                    {activeTier > idx ? <CheckCircle2 className="w-5 h-5" /> : idx + 1}
                  </div>
                  <span className={`text-[8px] font-black uppercase tracking-widest ${activeTier === idx ? 'text-blue-600' : 'text-gray-400'}`}>
                    {tier.label}
                  </span>
                </div>
                {idx < 2 && <div className={`w-12 h-px mb-6 ${activeTier > idx ? 'bg-green-500' : 'bg-gray-200'}`} />}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>

      {/* Input Area & Dua Bagian (Verifikasi & Approve) */}
      <div className="p-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative">
          {/* Pembatas Tengah */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-gray-100" />

          {/* Bagian 1: Verifikasi */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-blue-50 text-blue-600 rounded-2xl">
                <Eye className="w-5 h-5" />
              </div>
              <h4 className="font-black text-gray-800 uppercase tracking-tighter">Step 1: Verifikasi</h4>
            </div>

            <div className="space-y-4">
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-300" />
                <input 
                  type="text" 
                  placeholder="Nama Verifikator..."
                  className="w-full pl-11 pr-4 py-4 bg-gray-50 border-none rounded-2xl text-xs font-bold outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                  value={formData.pemeriksa}
                  onChange={(e) => setFormData({...formData, pemeriksa: e.target.value})}
                />
              </div>
              <div className="relative">
                <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-300" />
                <input 
                  type="date" 
                  className="w-full pl-11 pr-4 py-4 bg-gray-50 border-none rounded-2xl text-xs font-bold outline-none"
                  value={formData.tanggal}
                  onChange={(e) => setFormData({...formData, tanggal: e.target.value})}
                />
              </div>
            </div>
            
            <button 
              onClick={() => handleNext('verif')}
              className="w-full py-4 bg-gray-100 text-gray-500 hover:bg-blue-600 hover:text-white rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all flex items-center justify-center gap-2"
            >
              Simpan Verifikasi <ArrowRight className="w-3 h-3" />
            </button>
          </div>

          {/* Bagian 2: Approval */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-indigo-50 text-indigo-600 rounded-2xl">
                <FileSignature className="w-5 h-5" />
              </div>
              <h4 className="font-black text-gray-800 uppercase tracking-tighter">Step 2: Approval</h4>
            </div>

            <div className="bg-gray-50 rounded-[2rem] p-6 flex flex-col items-center justify-center text-center min-h-[140px] border border-dashed border-gray-200">
               <p className="text-[10px] font-bold text-gray-400 uppercase leading-relaxed px-4">
                 Setelah verifikasi disimpan, otoritas {tiers[activeTier].label} wajib menandatangani secara digital untuk melanjutkan.
               </p>
            </div>

            <div className="flex gap-3">
              <button className="p-4 bg-red-50 text-red-600 rounded-2xl hover:bg-red-100 transition-all">
                <XCircle className="w-5 h-5" />
              </button>
              <button 
                onClick={() => handleNext('approve')}
                className="flex-1 py-4 bg-gray-900 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-indigo-600 shadow-xl transition-all flex items-center justify-center gap-3"
              >
                <Send className="w-4 h-4" />
                Finalize {tiers[activeTier].label}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Status */}
      <div className="px-8 py-4 bg-blue-600 flex justify-between items-center">
        <p className="text-[9px] font-black text-white uppercase tracking-[0.2em]">Current Authority: {tiers[activeTier].label}</p>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
          <span className="text-[9px] font-black text-white uppercase tracking-widest italic">Awaiting Input</span>
        </div>
      </div>
    </div>
  );
}