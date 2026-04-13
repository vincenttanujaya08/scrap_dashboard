import React from "react";
import { Box, Send, Clock, AlertCircle, Calendar, X } from "lucide-react";

interface PendingQueueGridProps {
  queue: any[];
  onRemove: (id: string) => void;
  isTriggerDate: boolean;
}

export function PendingQueueGrid({ queue, onRemove, isTriggerDate }: PendingQueueGridProps) {
  const isFull = queue.length >= 35;

  return (
    <div className="bg-white rounded-[2.5rem] border-2 border-dashed border-blue-200 bg-blue-50/20 shadow-xl shadow-gray-200/10 overflow-hidden transition-all duration-500">
      <div className="px-8 py-6 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="flex items-center gap-4">
          <div className={`p-4 rounded-2xl ${isFull ? 'bg-green-600' : 'bg-blue-600'} text-white shadow-lg shadow-blue-200 transition-colors`}>
            <Box className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-xl font-black text-gray-900 tracking-tighter uppercase">Pending Dispatch Queue</h3>
            <div className="flex items-center gap-3 mt-1">
              <span className={`text-[10px] font-black px-2 py-0.5 rounded-md uppercase tracking-widest ${isFull ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'}`}>
                {queue.length} / 35 Units Collected
              </span>
              <span className={`text-[10px] font-black px-2 py-0.5 rounded-md uppercase tracking-widest flex items-center gap-1 ${isTriggerDate ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>
                <Calendar className="w-3 h-3" /> {isTriggerDate ? 'Trigger Date Active' : 'Waiting for 1st / 15th'}
              </span>
            </div>
          </div>
        </div>

        <button 
          disabled={!isFull || !isTriggerDate}
          className={`px-8 py-4 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] flex items-center gap-3 transition-all active:scale-95 ${
            isFull && isTriggerDate 
            ? 'bg-blue-600 text-white hover:bg-blue-700 shadow-xl shadow-blue-200 cursor-pointer' 
            : 'bg-gray-200 text-gray-400 cursor-not-allowed opacity-60'
          }`}
        >
          <Send className="w-4 h-4" />
          Dispatch to Approval Flow
        </button>
      </div>

      <div className="px-8 pb-8">
        {queue.length === 0 ? (
          <div className="py-10 border-2 border-dashed border-gray-100 rounded-[2rem] flex flex-col items-center justify-center text-gray-400 bg-white/50">
            <Clock className="w-8 h-8 mb-2 opacity-20" />
            <p className="text-[10px] font-black uppercase tracking-widest opacity-40">Queue is empty. Add candidates below.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-3">
            {queue.map((item) => (
              <div key={item.id} className="group relative bg-white border border-blue-100 px-3 py-2.5 rounded-xl hover:border-red-400 transition-all shadow-sm">
                <p className="text-[10px] font-black text-gray-700 text-center truncate">{item.container_id}</p>
                <button 
                  onClick={() => onRemove(item.id)}
                  className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 shadow-lg hover:bg-red-600 transition-all opacity-0 group-hover:opacity-100"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {queue.length > 0 && (
        <div className="bg-white/50 px-8 py-3 border-t border-blue-50 flex items-center gap-3">
          <AlertCircle className="w-4 h-4 text-blue-400" />
          <p className="text-[9px] font-bold text-gray-400 uppercase tracking-tight leading-relaxed">
            {isFull 
              ? "Threshold reached. Awaiting dispatch to trigger official approval workflow." 
              : `Need ${35 - queue.length} more units to finalize this batch.`}
          </p>
        </div>
      )}
    </div>
  );
}