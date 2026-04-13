import React from "react";
import { Package, ShoppingCart, AlertCircle, CheckCircle2, TrendingDown } from "lucide-react";

interface StockStatusProps {
  stockStatus: "OK" | "Shortage";
  purchaseStatus: "OK" | "Pending";
}

export function StockStatusCards({ stockStatus, purchaseStatus }: StockStatusProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 animate-in fade-in slide-in-from-top-4 duration-700">
      {/* Card 1: Stock Condition */}
      <div className="bg-white rounded-[2rem] p-6 border border-gray-100 shadow-xl shadow-gray-200/20 flex items-center justify-between relative overflow-hidden group">
        <div className={`absolute top-0 left-0 w-2 h-full ${stockStatus === 'OK' ? 'bg-green-500' : 'bg-red-500'}`} />
        <div className="flex items-center gap-5">
          <div className={`p-4 rounded-2xl ${stockStatus === 'OK' ? 'bg-green-50' : 'bg-red-50'} transition-transform group-hover:scale-110`}>
            {stockStatus === 'OK' ? (
              <Package className="w-6 h-6 text-green-600" />
            ) : (
              <TrendingDown className="w-6 h-6 text-red-600" />
            )}
          </div>
          <div>
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-1">Asset Availability</p>
            <h3 className="text-xl font-black text-gray-900 tracking-tighter">
              Stock: {stockStatus === 'OK' ? 'Sufficient' : 'Shortage Alert'}
            </h3>
          </div>
        </div>
        <div className="text-right">
          {stockStatus === 'OK' ? (
            <div className="flex items-center gap-1.5 text-green-600 bg-green-50 px-3 py-1 rounded-full border border-green-100">
              <CheckCircle2 className="w-3 h-3" />
              <span className="text-[10px] font-black uppercase tracking-tight">Healthy</span>
            </div>
          ) : (
            <div className="flex items-center gap-1.5 text-red-600 bg-red-50 px-3 py-1 rounded-full border border-red-100">
              <AlertCircle className="w-3 h-3" />
              <span className="text-[10px] font-black uppercase tracking-tight">Critical</span>
            </div>
          )}
        </div>
      </div>

      {/* Card 2: Purchase Tracking */}
      <div className="bg-white rounded-[2rem] p-6 border border-gray-100 shadow-xl shadow-gray-200/20 flex items-center justify-between relative overflow-hidden group">
        <div className={`absolute top-0 left-0 w-2 h-full ${purchaseStatus === 'OK' ? 'bg-blue-500' : 'bg-amber-500'}`} />
        <div className="flex items-center gap-5">
          <div className={`p-4 rounded-2xl ${purchaseStatus === 'OK' ? 'bg-blue-50' : 'bg-amber-50'} transition-transform group-hover:scale-110`}>
            <ShoppingCart className="w-6 h-6 ${purchaseStatus === 'OK' ? 'text-blue-600' : 'text-amber-600'}" />
          </div>
          <div>
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-1">Fleet Procurement</p>
            <h3 className="text-xl font-black text-gray-900 tracking-tighter">
              {purchaseStatus === 'OK' ? 'No Active PO' : 'PO In Progress'}
            </h3>
          </div>
        </div>
        <div className="text-right">
          <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border font-black text-[10px] uppercase tracking-tight ${
            purchaseStatus === 'OK' 
            ? 'text-blue-600 bg-blue-50 border-blue-100' 
            : 'text-amber-600 bg-amber-50 border-amber-100 animate-pulse'
          }`}>
            {purchaseStatus === 'OK' ? 'Idle' : 'Pending Delivery'}
          </div>
        </div>
      </div>
    </div>
  );
}