import React, { useState } from "react";
import svgPaths from "./svg-schedule-modal";

interface ScheduleModalProps {
  onClose: () => void;
  onScheduleConfirm: (date: Date, time: string) => void;
}

// Reusable icons
function KeyboardArrowUp() {
  return (
    <div className="size-[24px]">
        <svg className="block size-full" fill="none" viewBox="0 0 24 24">
            <path d={svgPaths.pe6f4d00} fill="#1D1B20" />
        </svg>
    </div>
  );
}

function KeyboardArrowRight() {
    return (
        <div className="size-[24px]">
             <svg className="block size-full rotate-90" fill="none" viewBox="0 0 24 24">
                 <path d={svgPaths.pe6f4d00} fill="#1D1B20" />
             </svg>
        </div>
    );
}

function KeyboardArrowLeft() {
    return (
        <div className="size-[24px]">
             <svg className="block size-full -rotate-90" fill="none" viewBox="0 0 24 24">
                 <path d={svgPaths.pe6f4d00} fill="#1D1B20" />
             </svg>
        </div>
    );
}

// --- Toggle Bar (Start Now / Schedule) ---
function ToggleBar({ active, onToggle }: { active: 'start' | 'schedule', onToggle: (view: 'start' | 'schedule') => void }) {
  return (
    <div className="absolute content-stretch flex gap-[5.482px] h-[49px] items-center justify-center left-[148px] px-0 py-[8.223px] rounded-[10.964px] top-[6px] w-[128px]" 
         style={{ backgroundImage: active === 'schedule' ? "linear-gradient(159.053deg, rgba(168, 189, 216, 0.9) 0%, rgba(139, 164, 192, 0.9) 100%)" : undefined }}
         onClick={() => onToggle('schedule')}>
      
      {/* Icon (only visible if schedule is active in design, but let's keep it consistent) */}
      <div className="relative shrink-0 size-[15.705px]">
        <svg className="block size-full" fill="none" viewBox="0 0 15.7052 15.7052">
            <path d="M5.23509 1.3082V3.92573" stroke={active === 'schedule' ? "#FEFEFE" : "#8ba4c0"} strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.30877" />
            <path d="M10.4701 1.3082V3.92573" stroke={active === 'schedule' ? "#FEFEFE" : "#8ba4c0"} strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.30877" />
            <path d={svgPaths.p3f1efc00} stroke={active === 'schedule' ? "#FEFEFE" : "#8ba4c0"} strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.30877" />
            <path d="M1.96317 6.54378H13.7421" stroke={active === 'schedule' ? "#FEFEFE" : "#8ba4c0"} strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.30877" />
        </svg>
      </div>
      
      <p className={`font-['Inter:Regular',sans-serif] font-normal leading-[16.406px] not-italic text-[10.938px] text-center text-nowrap ${active === 'schedule' ? 'text-[#fefefe]' : 'text-[#8ba4c0]'}`}>Schedule</p>
    </div>
  );
}

function StartNowButton({ onClick }: { onClick: () => void }) {
    return (
        <div className="absolute h-[17px] left-[76px] top-[23px] w-[49px] cursor-pointer" onClick={onClick}>
          <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[16.406px] left-[15.5px] not-italic text-[#8ba4c0] text-[10.938px] text-center text-nowrap top-0 translate-x-[-50%] hover:text-[#5a6b7c]">Start Now</p>
        </div>
    )
}

// --- Calendar Components ---

const WEEKDAYS = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'];

function CalendarGrid({ selectedDate, onDateSelect }: { selectedDate: number, onDateSelect: (d: number) => void }) {
    // Mocking the June 2025 calendar from the design
    // Starts on Sunday (based on design? Actually design shows Su as last column, so it starts Monday)
    // Design shows:
    // 1 2 3 4
    // 5 6 7 8 9 10 11 ...
    
    // Let's just create a simple array for the days
    const days = Array.from({ length: 31 }, (_, i) => i + 1);
    // Offset for the first day (Design shows 1 is under Th, so Mon, Tue, Wed are empty)
    // Actually looking at Week 1 in design: 1 2 3 4 under Th Fr Sa Su. So Mon, Tue, Wed are empty.
    const emptyDays = [null, null, null]; 

    return (
        <div className="flex flex-col items-center w-full mt-4">
            {/* Weekdays Header */}
            <div className="grid grid-cols-7 w-full px-4 mb-4">
                {WEEKDAYS.map(day => (
                    <div key={day} className="text-center font-['Inter:Medium',sans-serif] font-medium text-[#333] text-[13.222px]">{day}</div>
                ))}
            </div>
            
            {/* Days Grid */}
            <div className="grid grid-cols-7 w-full px-4 row-gap-4 gap-y-4">
                 {emptyDays.map((_, i) => <div key={`empty-${i}`} />)}
                 {days.map(day => {
                     const isSelected = day === selectedDate;
                     return (
                         <div key={day} 
                              onClick={() => onDateSelect(day)}
                              className="flex items-center justify-center h-[31px] w-full cursor-pointer relative"
                         >
                             {isSelected && (
                                 <div className="absolute size-[31px] rounded-full bg-[#9AB0C9] z-0" />
                             )}
                             <span className={`font-['Inter:Medium',sans-serif] font-medium text-[13.222px] z-10 ${isSelected ? 'text-white' : 'text-[#666]'}`}>
                                 {day}
                             </span>
                         </div>
                     )
                 })}
            </div>
        </div>
    )
}

// --- Time Picker (Visual Simulation) ---
// Design shows scrollable columns for Hours, Minutes, AM/PM
// We will simulate this with simple lists

function TimeColumn({ items, selectedIndex, onSelect }: { items: string[], selectedIndex: number, onSelect: (idx: number) => void }) {
    return (
        <div className="h-[60px] w-[30px] overflow-hidden relative">
            <div className="flex flex-col items-center transition-transform duration-300" style={{ transform: `translateY(-${(selectedIndex - 1) * 24}px)` }}>
                 {items.map((item, idx) => {
                     const isSelected = idx === selectedIndex;
                     return (
                        <div key={idx} 
                             onClick={() => onSelect(idx)}
                             className={`h-[24px] flex items-center justify-center cursor-pointer ${isSelected ? 'text-[#333] font-normal' : 'text-[#ccc] font-light'} text-[11.435px]`}
                        >
                            {item}
                        </div>
                     )
                 })}
            </div>
        </div>
    )
}

function TimePicker({ hour, setHour, minute, setMinute, ampm, setAmpm }: any) {
    const hours = ['06', '07', '08', '09', '10', '11', '12', '01', '02', '03', '04', '05'];
    const minutes = ['50', '55', '00', '05', '10', '15', '20']; // simplified
    const ampms = ['AM', 'PM'];

    // This is a simplified interaction model compared to a real scroll wheel
    return (
        <div className="relative h-[80px] w-[268px] mt-8 flex justify-center items-center">
            {/* Selection Highlight Bar */}
            <div className="absolute bg-[#9ab0c9] h-[24.3px] opacity-[0.65] rounded-[1.4px] w-[233px] pointer-events-none" />
            
            <div className="flex gap-8 z-10">
                 <TimeColumn items={hours} selectedIndex={hours.indexOf(hour) !== -1 ? hours.indexOf(hour) : 2} onSelect={(idx) => setHour(hours[idx])} />
                 <div className="text-[#333] text-[11px] pt-1">:</div>
                 <TimeColumn items={minutes} selectedIndex={minutes.indexOf(minute) !== -1 ? minutes.indexOf(minute) : 2} onSelect={(idx) => setMinute(minutes[idx])} />
                 <TimeColumn items={ampms} selectedIndex={ampms.indexOf(ampm)} onSelect={(idx) => setAmpm(ampms[idx])} />
            </div>
        </div>
    )
}

function ConfirmButton({ onClick }: { onClick: () => void }) {
    return (
         <div onClick={onClick} className="absolute left-[136px] size-[51px] top-[506px] cursor-pointer hover:scale-105 transition-transform">
             {/* Using SVG from import directly inlined for simplicity as it uses gradients/filters */}
             <svg className="block size-full" fill="none" viewBox="0 0 70.4586 70.4586" style={{ overflow: 'visible', marginLeft: '-10px', marginTop: '-10px' }}>
                <defs>
                    <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="73.5812" id="filter0_dd_4_763" width="70.4586" x="2.38419e-07" y="-3.12264">
                    <feFlood floodOpacity="0" result="BackgroundImageFix" />
                    <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
                    <feMorphology in="SourceAlpha" operator="erode" radius="3.2431" result="effect1_dropShadow_4_763" />
                    <feOffset dy="3.2431" />
                    <feGaussianBlur stdDeviation="2.43232" />
                    <feComposite in2="hardAlpha" operator="out" />
                    <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.1 0" />
                    <feBlend in2="BackgroundImageFix" mode="normal" result="effect1_dropShadow_4_763" />
                    <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
                    <feMorphology in="SourceAlpha" operator="erode" radius="2.43232" result="effect2_dropShadow_4_763" />
                    <feOffset dy="8.10774" />
                    <feGaussianBlur stdDeviation="6.0808" />
                    <feComposite in2="hardAlpha" operator="out" />
                    <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.1 0" />
                    <feBlend in2="effect1_dropShadow_4_763" mode="normal" result="effect2_dropShadow_4_763" />
                    <feBlend in="SourceGraphic" in2="effect2_dropShadow_4_763" mode="normal" result="shape" />
                    </filter>
                    <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_4_763" x1="35.2293" x2="35.2293" y1="1.62155" y2="52.6215">
                    <stop stopColor="#E7D3B5" stopOpacity="0.4" />
                    <stop offset="1" stopColor="#D6BB9A" stopOpacity="0.4" />
                    </linearGradient>
                </defs>
                <g filter="url(#filter0_dd_4_763)">
                     <path d={svgPaths.p1e175800} fill="url(#paint0_linear_4_763)" />
                     <path d={svgPaths.p2c37d200} fill="#AA8559" fillOpacity="0.4" />
                     {/* Checkmark */}
                     <path d={svgPaths.p15eef600} fill="#D7CEC1" />
                </g>
             </svg>
         </div>
    );
}


export function ScheduleModal({ onClose, onScheduleConfirm }: ScheduleModalProps) {
    const [selectedDate, setSelectedDate] = useState(8); // Default to 8th
    const [hour, setHour] = useState('08');
    const [minute, setMinute] = useState('00');
    const [ampm, setAmpm] = useState('AM');

    const handleConfirm = () => {
        // Construct date object (mocking June 2025)
        const date = new Date(2025, 5, selectedDate);
        onScheduleConfirm(date, `${hour}:${minute} ${ampm}`);
        onClose();
    };

    return (
        <div className="absolute inset-0 z-50 flex items-center justify-center pointer-events-none">
            {/* The Modal Card */}
            {/* Using pointer-events-auto to enable clicks inside the modal, while background clicks might be ignored or pass through depending on desired UX */}
            <div className="pointer-events-auto bg-gradient-to-b border border-[#e9e9e9] border-solid from-[rgba(255,255,255,0.95)] h-[540px] rounded-[16.446px] shadow-2xl to-[rgba(239,239,239,0.95)] w-[300px] relative mt-[20px]">
                
                {/* Header Controls */}
                <div className="h-[60px] relative">
                     <StartNowButton onClick={onClose} />
                     <ToggleBar active="schedule" onToggle={() => {}} />
                </div>

                {/* Date & Time Header */}
                <div className="flex flex-col items-center mt-2">
                     <div className="flex items-center gap-4">
                        <div className="-rotate-90 cursor-pointer p-1"><KeyboardArrowUp /></div>
                        <p className="font-['Lora:Medium',sans-serif] font-medium text-[#333] text-[19.91px]">June 2025</p>
                        <div className="rotate-90 cursor-pointer p-1"><KeyboardArrowUp /></div>
                     </div>
                </div>

                {/* Calendar */}
                <CalendarGrid selectedDate={selectedDate} onDateSelect={setSelectedDate} />

                {/* Time Display/Header */}
                 <div className="flex justify-center mt-6 mb-2">
                     <p className="font-['Lora:Medium',sans-serif] font-medium text-[#333] text-[19.91px]">{hour}:{minute} {ampm}</p>
                 </div>

                {/* Time Picker Wheel */}
                <TimePicker 
                    hour={hour} setHour={setHour} 
                    minute={minute} setMinute={setMinute} 
                    ampm={ampm} setAmpm={setAmpm} 
                />

                {/* Confirm Button */}
                <ConfirmButton onClick={handleConfirm} />
            </div>
        </div>
    );
}
