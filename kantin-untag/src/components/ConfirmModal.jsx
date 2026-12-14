import React from 'react';
import { AlertTriangle, Trash2 } from 'lucide-react';

export default function ConfirmModal({
  isOpen,
  title,
  message,
  confirmText = 'Ya, Hapus',
  cancelText = 'Batal',
  onConfirm,
  onCancel,
  variant = 'danger' // 'danger' | 'warning'
}) {
  if (!isOpen) return null;

  return (
    <div 
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-900/60 backdrop-blur-xs animate-in fade-in duration-200"
      onClick={onCancel}
    >
      <div 
        className="w-full max-w-[340px] bg-white rounded-2xl p-6 shadow-2xl flex flex-col items-center text-center gap-3 animate-in zoom-in-95 duration-200 border border-stone-100"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Warning Icon */}
        <div className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 ${
          variant === 'danger' ? 'bg-red-100 text-[#C73532]' : 'bg-amber-100 text-amber-700'
        }`}>
          {variant === 'danger' ? <Trash2 size={24} aria-hidden="true" /> : <AlertTriangle size={24} aria-hidden="true" />}
        </div>

        {/* Content */}
        <div className="flex flex-col gap-1.5">
          <h3 id="confirm-modal-title" className="text-base lg:text-lg font-bold text-[#292524] tracking-tight">
            {title}
          </h3>
          <p className="text-xs lg:text-sm text-[#625B56] leading-relaxed">
            {message}
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2.5 w-full mt-2 pt-2 border-t border-stone-100">
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 h-11 rounded-xl border border-stone-300 hover:bg-stone-100 text-stone-700 font-semibold text-xs lg:text-sm transition-all cursor-pointer"
          >
            {cancelText}
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="flex-1 h-11 rounded-xl bg-[#C73532] hover:bg-[#B32D2A] active:scale-[0.98] text-white font-semibold text-xs lg:text-sm transition-all shadow-sm cursor-pointer"
          >
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  );
}
