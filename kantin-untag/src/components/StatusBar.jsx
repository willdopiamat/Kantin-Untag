import React from 'react';
import { Wifi, Battery } from 'lucide-react';

export default function StatusBar() {
  return (
    <div className="bg-white h-[47px] flex items-center justify-between px-[27px] pt-[8px] select-none shrink-0 w-full border-b border-stone-100">
      <div className="font-semibold text-[15px] text-stone-900 tracking-tight">
        12:00
      </div>
      <div className="flex items-center gap-[6px] text-stone-900">
        {/* Cellular Signal Icon */}
        <div className="flex items-end gap-[1.5px] h-[12px] w-[18px]">
          <span className="w-[3px] h-[3px] bg-stone-900 rounded-[0.5px]"></span>
          <span className="w-[3px] h-[5px] bg-stone-900 rounded-[0.5px]"></span>
          <span className="w-[3px] h-[8px] bg-stone-900 rounded-[0.5px]"></span>
          <span className="w-[3px] h-[11px] bg-stone-900 rounded-[0.5px]"></span>
        </div>
        {/* Wi-Fi Icon */}
        <Wifi size={14} className="stroke-[2.5]" />
        {/* Battery Icon */}
        <div className="flex items-center">
          <div className="w-[22px] h-[11px] border border-stone-900 rounded-[3px] p-[1.5px] flex items-center">
            <div className="w-full h-full bg-stone-900 rounded-[1.5px]"></div>
          </div>
          <div className="w-[1.5px] h-[4px] bg-stone-900 rounded-r-[1px]"></div>
        </div>
      </div>
    </div>
  );
}
