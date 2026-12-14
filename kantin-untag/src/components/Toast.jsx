import React from 'react';
import { useApp } from '../context/AppContext';
import { CheckCircle2, AlertCircle, Info } from 'lucide-react';

export default function Toast() {
  const { toast } = useApp();

  if (!toast) return null;

  const icons = {
    success: <CheckCircle2 size={18} className="text-emerald-600 shrink-0" />,
    error: <AlertCircle size={18} className="text-red-600 shrink-0" />,
    info: <Info size={18} className="text-stone-700 shrink-0" />,
  };

  const bgStyles = {
    success: 'bg-white border-emerald-200 text-stone-800 shadow-lg shadow-emerald-900/5',
    error: 'bg-white border-red-200 text-stone-800 shadow-lg shadow-red-900/5',
    info: 'bg-white border-stone-200 text-stone-800 shadow-lg shadow-stone-900/5',
  };

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed top-5 left-1/2 -translate-x-1/2 z-50 transition-all duration-300 max-w-[90vw] lg:max-w-md animate-in fade-in slide-in-from-top-4"
    >
      <div className={`flex items-center gap-2.5 px-4 py-3 rounded-2xl border ${bgStyles[toast.type] || bgStyles.info}`}>
        {icons[toast.type] || icons.info}
        <p className="text-xs lg:text-sm font-medium text-stone-800">
          {toast.message}
        </p>
      </div>
    </div>
  );
}
