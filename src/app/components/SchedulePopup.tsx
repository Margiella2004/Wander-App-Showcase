import React, { useState, useRef, useEffect } from "react";
import svgPaths from "./svg-popup";
import { motion } from "motion/react";

interface SchedulePopupProps {
  onClose: () => void;
  onConfirm: (date: Date) => void;
}

const DAYS = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];
// June 2025 starts on a Sunday (June 1st). 
// The Figma design shows 1st on Thursday? 
// Let's check the Figma image again. 
// "Mo Tu We Th Fr Sa Su" 
// First row ends with 4 on Sunday? No, the image shows:
// Mo Tu We Th Fr Sa Su
//          1  2  3  4
// 5  6  7  8  9  10 11
// ...
// This implies 1st is Thursday.
// June 1, 2025 is actually a Sunday. 
// May 1, 2025 is Thursday. 
// It seems the Figma design might be using "mock" dates or a different month/year logic, 
// BUT the user said "remake the components exactly as how the screens are".
// So I will replicate the grid shown in the image/code:
// Row 1: empty, empty, empty, 1, 2, 3, 4 (Thu-Su)
// Row 2: 5..11
// Row 3: 12..18
// Row 4: 19..25
// Row 5: 26..31 (June has 30 days usually? If it's a mock, 31 is visible in code "Week4" -> 26..31)
// I will just implement the numbers as shown in the Figma code/image.

const CALENDAR_DATA = [
  [null, null, null, 1, 2, 3, 4],
  [5, 6, 7, 8, 9, 10, 11],
  [12, 13, 14, 15, 16, 17, 18],
  [19, 20, 21, 22, 23, 24, 25],
  [26, 27, 28, 29, 30, 31, null], // Added null to fill row
];

const HOURS = Array.from({ length: 12 }, (_, i) => i + 1); // 1-12
const MINUTES = Array.from({ length: 12 }, (_, i) => i * 5); // 0, 5, 10... 55
const PERIODS = ["AM", "PM"];

export function SchedulePopup({ onClose, onConfirm }: SchedulePopupProps) {
  const [selectedDay, setSelectedDay] = useState(8);
  const [selectedHour, setSelectedHour] = useState(8);
  const [selectedMinute, setSelectedMinute] = useState(0); // 00
  const [selectedPeriod, setSelectedPeriod] = useState("AM");

  // --- Scrollable Time Picker Components ---
  
  const TimeColumn = ({ 
    items, 
    selected, 
    onSelect, 
    formatItem = (i: any) => i.toString().padStart(2, '0') 
  }: { 
    items: any[], 
    selected: any, 
    onSelect: (item: any) => void,
    formatItem?: (item: any) => string 
  }) => {
    return (
      <div className="h-[94px] w-[30px] overflow-y-auto no-scrollbar snap-y snap-mandatory relative py-[36px]">
        {items.map((item) => (
          <div 
            key={item} 
            onClick={() => onSelect(item)}
            className={`h-[20px] flex items-center justify-center snap-center cursor-pointer transition-colors duration-200 ${
              selected === item ? 'text-white font-medium' : 'text-[#333] opacity-50'
            }`}
          >
            <span className="text-[12px]">{formatItem(item)}</span>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/20 backdrop-blur-sm">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="relative bg-gradient-to-b from-[#fdfbf9] to-[#f4f6f9] w-[300px] h-[540px] rounded-[16.446px] shadow-2xl overflow-hidden flex flex-col"
      >
        {/* --- Header / Toggle --- */}
        <div className="flex flex-col items-center mt-[17px] w-full relative z-10">
           {/* Custom Toggle Container */}
           <div className="relative flex items-center bg-white/50 rounded-[10.964px] p-1 gap-1">
             <div 
                className="w-[128px] h-[49px] flex items-center justify-center relative cursor-pointer"
                onClick={onClose} // "Start Now" mode
              >
                <p className="font-['Inter'] text-[#8ba4c0] text-[10.938px]">Start Now</p>
             </div>
             
             {/* Active "Schedule" Tab */}
             <div 
               className="w-[128px] h-[49px] rounded-[10.964px] flex items-center justify-center gap-2 relative shadow-sm"
               style={{ backgroundImage: "linear-gradient(159.053deg, rgba(168, 189, 216, 0.9) 0%, rgba(139, 164, 192, 0.9) 100%)" }}
             >
                <svg className="size-[15px]" viewBox="0 0 15.7 15.7" fill="none">
                   <path d="M5.23509 1.3082V3.92573" stroke="#FEFEFE" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.3" />
                   <path d="M10.4701 1.3082V3.92573" stroke="#FEFEFE" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.3" />
                   <path d={svgPaths.p3f1efc00} stroke="#FEFEFE" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.3" />
                   <path d="M1.96317 6.54378H13.7421" stroke="#FEFEFE" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.3" />
                </svg>
                <p className="font-['Inter'] text-white text-[10.938px]">Schedule</p>
             </div>
           </div>
        </div>

        {/* --- Month Navigation --- */}
        <div className="flex items-center justify-between px-8 mt-6">
           <div className="cursor-pointer p-2 rotate-[-90deg]">
             <svg className="size-[24px]" viewBox="0 0 24 24"><path d={svgPaths.pe6f4d00} fill="#1D1B20" /></svg>
           </div>
           <div className="text-center">
             <h2 className="font-['Lora'] font-medium text-[20px] text-[#333]">June 2025</h2>
           </div>
           <div className="cursor-pointer p-2 rotate-[90deg]">
             <svg className="size-[24px]" viewBox="0 0 24 24"><path d={svgPaths.pe6f4d00} fill="#1D1B20" /></svg>
           </div>
        </div>

        {/* --- Calendar Grid --- */}
        <div className="mt-4 px-6">
           {/* Weekdays Header */}
           <div className="grid grid-cols-7 mb-4">
             {DAYS.map(day => (
               <div key={day} className="text-center text-[#333] text-[13px] font-['Inter'] font-medium">{day}</div>
             ))}
           </div>
           {/* Days */}
           <div className="flex flex-col gap-3">
             {CALENDAR_DATA.map((week, wIndex) => (
               <div key={wIndex} className="grid grid-cols-7">
                 {week.map((day, dIndex) => (
                   <div key={dIndex} className="flex items-center justify-center h-[31px]">
                     {day !== null ? (
                       <button
                         onClick={() => setSelectedDay(day)}
                         className={`size-[31px] rounded-full flex items-center justify-center text-[13px] font-medium font-['Inter'] transition-colors ${
                           selectedDay === day 
                             ? "bg-[#9AB0C9] text-white shadow-md" 
                             : "text-[#666] hover:bg-gray-100"
                         }`}
                       >
                         {day}
                       </button>
                     ) : <div />}
                   </div>
                 ))}
               </div>
             ))}
           </div>
        </div>

        {/* --- Time Selection --- */}
        <div className="mt-8 flex flex-col items-center">
           <div className="text-center mb-4">
             <h2 className="font-['Lora'] font-medium text-[20px] text-[#333]">
               {selectedHour.toString().padStart(2,'0')}:{selectedMinute.toString().padStart(2,'0')} {selectedPeriod}
             </h2>
           </div>
           
           {/* Time Picker Wheel */}
           <div className="relative w-[268px] h-[94px] bg-white/50 rounded-[10px] flex items-center justify-center gap-4 overflow-hidden border border-white/60 shadow-inner">
              {/* Highlight Bar */}
              <div className="absolute top-[50%] left-0 w-full h-[30px] bg-[#9ab0c9] opacity-20 -translate-y-1/2 pointer-events-none" />

              {/* Hours */}
              <TimeColumn items={HOURS} selected={selectedHour} onSelect={setSelectedHour} />
              <div className="text-[#333] mb-1 font-light">:</div>
              {/* Minutes */}
              <TimeColumn items={MINUTES} selected={selectedMinute} onSelect={setSelectedMinute} />
              
              {/* AM/PM */}
              <TimeColumn 
                items={PERIODS} 
                selected={selectedPeriod} 
                onSelect={setSelectedPeriod} 
                formatItem={(i) => i}
              />
           </div>
        </div>

        {/* --- Confirm Button --- */}
        <div className="absolute bottom-[20px] left-1/2 -translate-x-1/2">
           <button 
             onClick={() => onConfirm(new Date(2025, 5, selectedDay))}
             className="size-[51px] rounded-full shadow-lg flex items-center justify-center relative group"
           >
             {/* Using the SVG from Figma (Container5) logic roughly */}
             <div className="absolute inset-0 rounded-full bg-gradient-to-b from-[#E7D3B5] to-[#D6BB9A] opacity-80" />
             <div className="absolute inset-0 rounded-full border border-white/40" />
             <svg className="size-[24px] z-10 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
               <polyline points="20 6 9 17 4 12" />
             </svg>
           </button>
        </div>

      </motion.div>
    </div>
  );
}
