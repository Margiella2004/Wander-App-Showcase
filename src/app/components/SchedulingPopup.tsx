import React, { useState, useEffect, useCallback } from 'react';
import { motion } from "motion/react";
import useEmblaCarousel from 'embla-carousel-react';
import { EmblaCarouselType } from 'embla-carousel';

interface SchedulingPopupProps {
  onClose: () => void;
  onConfirm: (date: number | null, time: string) => void;
}

// Icons
const ChevronLeft = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
    <path d="M15 18L9 12L15 6" stroke="#1D1B20" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const ChevronRight = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
    <path d="M9 18L15 12L9 6" stroke="#1D1B20" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const CalendarIcon = () => (
  <svg width="15.7" height="15.7" viewBox="0 0 15.7 15.7" fill="none">
    <path d="M5.23509 1.3082V3.92573" stroke="#FEFEFE" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.30877" />
    <path d="M10.4701 1.3082V3.92573" stroke="#FEFEFE" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.30877" />
    <path d="M12.4333 2.61751H3.27193C2.54912 2.61751 1.96317 3.20346 1.96317 3.92628V13.0876C1.96317 13.8104 2.54912 14.3964 3.27193 14.3964H12.4333C13.1561 14.3964 13.7421 13.8104 13.7421 13.0876V3.92628C13.7421 3.20346 13.1561 2.61751 12.4333 2.61751Z" stroke="#FEFEFE" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.30877" />
    <path d="M1.96317 6.54378H13.7421" stroke="#FEFEFE" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.30877" />
  </svg>
);

const CheckIcon = () => (
  <svg width="70.5" height="70.5" viewBox="0 0 70.4586 70.4586" className="size-full">
    <defs>
      <filter id="filter0_dd_4_763" x="0" y="-3.12264" width="70.4586" height="73.5812" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
        <feFlood floodOpacity="0" result="BackgroundImageFix"/>
        <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
        <feMorphology radius="3.2431" operator="erode" in="SourceAlpha" result="effect1_dropShadow_4_763"/>
        <feOffset dy="3.2431"/>
        <feGaussianBlur stdDeviation="2.43232"/>
        <feComposite in2="hardAlpha" operator="out"/>
        <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.1 0"/>
        <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_4_763"/>
        <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
        <feMorphology radius="2.43232" operator="erode" in="SourceAlpha" result="effect2_dropShadow_4_763"/>
        <feOffset dy="8.10774"/>
        <feGaussianBlur stdDeviation="6.0808"/>
        <feComposite in2="hardAlpha" operator="out"/>
        <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.1 0"/>
        <feBlend mode="normal" in2="effect1_dropShadow_4_763" result="effect2_dropShadow_4_763"/>
        <feBlend mode="normal" in="SourceGraphic" in2="effect2_dropShadow_4_763" result="shape"/>
      </filter>
      <linearGradient id="paint0_linear_4_763" x1="35.2293" y1="1.62155" x2="35.2293" y2="52.6215" gradientUnits="userSpaceOnUse">
        <stop stopColor="#E7D3B5" stopOpacity="0.4"/>
        <stop offset="1" stopColor="#D6BB9A" stopOpacity="0.4"/>
      </linearGradient>
      <mask id="path-1-inside-1_4_763" fill="white">
        <path d="M9.72929 27.1215C9.72929 13.0383 21.146 1.62155 35.2293 1.62155C49.3125 1.62155 60.7293 13.0383 60.7293 27.1215C60.7293 41.2048 49.3125 52.6215 35.2293 52.6215C21.146 52.6215 9.72929 41.2048 9.72929 27.1215Z"/>
      </mask>
    </defs>
    <g filter="url(#filter0_dd_4_763)">
      <path d="M9.72929 27.1215C9.72929 13.0383 21.146 1.62155 35.2293 1.62155C49.3125 1.62155 60.7293 13.0383 60.7293 27.1215C60.7293 41.2048 49.3125 52.6215 35.2293 52.6215C21.146 52.6215 9.72929 41.2048 9.72929 27.1215Z" fill="url(#paint0_linear_4_763)" shapeRendering="crispEdges"/>
      <path d="M35.2293 52.6215V51.8108C21.5938 51.8108 10.5401 40.757 10.5401 27.1215H9.72929H8.91851C8.91851 41.6526 20.6982 53.4323 35.2293 53.4323V52.6215ZM60.7293 27.1215H59.9185C59.9185 40.757 48.8648 51.8108 35.2293 51.8108V52.6215V53.4323C49.7603 53.4323 61.5401 41.6526 61.5401 27.1215H60.7293ZM35.2293 1.62155V2.43232C48.8648 2.43232 59.9185 13.4861 59.9185 27.1215H60.7293H61.5401C61.5401 12.5905 49.7603 0.810774 35.2293 0.810774V1.62155ZM35.2293 1.62155V0.810774C20.6982 0.810774 8.91851 12.5905 8.91851 27.1215H9.72929H10.5401C10.5401 13.4861 21.5938 2.43232 35.2293 2.43232V1.62155Z" fill="#AA8559" fillOpacity="0.4" mask="url(#path-1-inside-1_4_763)"/>
      <path d="M32.7793 33.0754L27.0793 27.3754L28.5043 25.9504L32.7793 30.2254L41.9543 21.0504L43.3793 22.4754L32.7793 33.0754Z" fill="#D7CEC1"/>
    </g>
  </svg>
);

// --- Calendar Component ---
function Calendar({ selectedDate, onDateClick }: { selectedDate: number | null, onDateClick: (day: number) => void }) {
    const weekDays = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'];
    
    // Grid generation
    const days = [];
    for (let i = 0; i < 3; i++) days.push(null);
    for (let i = 1; i <= 31; i++) days.push(i);

    return (
        <div className="absolute top-[113px] left-[35px] w-[242px]">
             <div className="grid grid-cols-7 gap-y-[10px] justify-items-center">
                 {/* Header */}
                 {weekDays.map(d => (
                     <div key={d} className="font-['Inter',sans-serif] font-medium text-[13.2px] text-[#333] mb-2 w-5 text-center">
                         {d}
                     </div>
                 ))}
                 
                 {/* Days */}
                 {days.map((day, idx) => {
                     if (day === null) return <div key={`empty-${idx}`} className="w-[31px] h-[31px]" />;
                     const isSelected = selectedDate === day;
                     return (
                         <div key={day} className="relative flex items-center justify-center w-[31px] h-[31px]">
                             {isSelected && (
                                <div className="absolute inset-0 rounded-full bg-[#9AB0C9]"></div>
                             )}
                             <button 
                                 onClick={() => onDateClick(day as number)}
                                 className={`
                                     relative z-10 w-full h-full flex items-center justify-center rounded-full text-[13.2px] font-['Inter',sans-serif] font-medium transition-all
                                     ${isSelected ? 'text-white' : 'text-[#666] hover:bg-black/5'}
                                 `}
                             >
                                 {day}
                             </button>
                         </div>
                     );
                 })}
             </div>
        </div>
    );
}

// --- Wheel Component ---
const HOURS = Array.from({ length: 12 }, (_, i) => (i + 1).toString().padStart(2, '0'));
const MINUTES = Array.from({ length: 60 }, (_, i) => i.toString().padStart(2, '0'));
const PERIODS = ['AM', 'PM'];

interface WheelProps {
  items: string[];
  initValue: string;
  onChange: (val: string) => void;
  loop?: boolean;
}

function Wheel({ items, initValue, onChange, loop = false }: WheelProps) {
  const [emblaRef, emblaApi] = useEmblaCarousel({ 
    axis: 'y', 
    loop, 
    align: 'center',
    dragFree: false,
    containScroll: false
  });
  
  const [selectedIndex, setSelectedIndex] = useState(() => items.indexOf(initValue));

  const onSelect = useCallback((api: EmblaCarouselType) => {
    const idx = api.selectedScrollSnap();
    setSelectedIndex(idx);
    onChange(items[idx]);
  }, [items, onChange]);

  useEffect(() => {
    if (!emblaApi) return;
    emblaApi.on('select', onSelect);
    emblaApi.on('reInit', onSelect);
    
    const initIdx = items.indexOf(initValue);
    if(initIdx !== -1) emblaApi.scrollTo(initIdx, true);
    
  }, [emblaApi, onSelect, items, initValue]);

  return (
    <div className="h-full overflow-hidden select-none relative cursor-grab active:cursor-grabbing touch-pan-y" ref={emblaRef}>
       <div className="flex flex-col items-center">
         {items.map((item, index) => {
             const isSelected = index === selectedIndex;
             // We use Nunito for Hours in the import, but sticking to Inter/system for now as requested/safe
             // Style matches Frame19 in import: font-light text-[11.4px] text-[#333]
             return (
               <div 
                 key={index} 
                 className={`h-[24px] w-full flex items-center justify-center shrink-0 transition-opacity duration-200
                   ${isSelected 
                     ? 'opacity-100 font-normal text-[#333]' 
                     : 'opacity-40 font-light text-[#333]'
                   }`}
                 style={{ 
                     fontFamily: "Inter, sans-serif",
                     fontSize: "11.4px",
                     letterSpacing: "0.034px"
                 }}
               >
                 {item}
               </div>
             )
         })}
       </div>
    </div>
  );
}

// --- Time Picker Component ---
function TimePicker({ hour, setHour, minute, setMinute, period, setPeriod }: any) {
    return (
        <div className="absolute top-[430px] left-[29px] w-[268px] h-[61px] overflow-hidden">
            {/* Highlight Bar */}
            <div className="absolute top-[19px] left-[17px] w-[234px] h-[24px] bg-[#9AB0C9] opacity-[0.65] rounded-[1.5px] pointer-events-none z-0" />
            
            {/* Wheels Container */}
            <div className="absolute inset-0 flex justify-center items-center gap-[15px] z-10">
                {/* Hours */}
                <div className="w-[34px] h-[60px]">
                    <Wheel items={HOURS} initValue={hour} onChange={setHour} loop={true} />
                </div>
                
                {/* Colon separator */}
                <div className="flex items-center justify-center h-[24px] pb-1">
                    <span className="text-[#333] text-[11.4px] font-light">:</span>
                </div>

                {/* Minutes */}
                <div className="w-[34px] h-[60px]">
                    <Wheel items={MINUTES} initValue={minute} onChange={setMinute} loop={true} />
                </div>

                {/* AM/PM */}
                <div className="w-[26px] h-[60px]">
                    <Wheel items={PERIODS} initValue={period} onChange={setPeriod} loop={false} />
                </div>
            </div>
        </div>
    );
}

// --- Main Popup Component ---
export function SchedulingPopup({ onClose, onConfirm }: SchedulingPopupProps) {
  const [selectedDate, setSelectedDate] = useState<number | null>(8);
  const [hour, setHour] = useState("08");
  const [minute, setMinute] = useState("00");
  const [period, setPeriod] = useState("AM");

  const handleConfirm = () => {
      onConfirm(selectedDate, `${hour}:${minute} ${period}`);
  };

  return (
    <motion.div 
      initial={{ y: "100%" }}
      animate={{ y: 0 }}
      exit={{ y: "100%" }}
      transition={{ type: "spring", damping: 25, stiffness: 200 }}
      className="absolute bottom-0 left-[10px] w-[300px] h-[540px] z-50 rounded-[16.4px] shadow-[0px_6.8px_10.2px_-2px_rgba(0,0,0,0.1)] border border-[#e9e9e9]"
      style={{
          background: "linear-gradient(180deg, rgba(255,255,255,0.8) 0%, rgba(239,239,239,0.8) 100%)",
          backdropFilter: "blur(10px)"
      }}
    >
       {/* Top Bar */}
       {/* Cancel Button */}
       <div className="absolute top-[18px] left-[20px] w-[32px] h-[32px] cursor-pointer rounded-full bg-white/40 flex items-center justify-center backdrop-blur-sm shadow-sm" onClick={onClose}>
           <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
               <path d="M9 3L3 9" stroke="#5A6B7C" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
               <path d="M3 3L9 9" stroke="#5A6B7C" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
           </svg>
       </div>

       {/* Schedule Button */}
       <div className="absolute top-[6px] left-[148px] w-[128px] h-[49px] flex items-center justify-center gap-[5px] rounded-[11px]"
            style={{ backgroundImage: "linear-gradient(159deg, rgba(168, 189, 216, 0.9) 0%, rgba(139, 164, 192, 0.9) 100%)" }}
       >
           <div className="w-[15.7px] h-[15.7px] relative shrink-0">
               <CalendarIcon />
           </div>
           <p className="font-['Inter',sans-serif] text-[10.9px] text-[#FEFEFE] text-center">Schedule</p>
       </div>

       {/* Month Title */}
       <div className="absolute top-[68px] w-full text-center">
           <p className="font-['Lora',serif] font-medium text-[20px] text-[#333]">June 2025</p>
       </div>
       
       {/* Arrows */}
       <div className="absolute top-[43px] left-[40px] w-[24px] h-[24px] flex items-center justify-center -rotate-90">
           <ChevronLeft />
       </div>
       <div className="absolute top-[74px] left-[211px] w-[24px] h-[24px] flex items-center justify-center rotate-90">
           <ChevronRight />
       </div>

       {/* Calendar Grid */}
       <Calendar selectedDate={selectedDate} onDateClick={setSelectedDate} />

       {/* Big Time Display */}
       <div className="absolute top-[376px] w-full text-center">
           <p className="font-['Lora',serif] font-medium text-[20px] text-[#333]">
               {hour}:{minute} {period}
           </p>
       </div>

       {/* Time Picker Wheels */}
       <TimePicker 
         hour={hour} setHour={setHour} 
         minute={minute} setMinute={setMinute} 
         period={period} setPeriod={setPeriod} 
       />

       {/* Check Button */}
       <div className="absolute bottom-[20px] left-1/2 -translate-x-1/2 w-[70px] h-[70px]" onClick={handleConfirm}>
           <div className="w-full h-full cursor-pointer hover:scale-105 transition-transform active:scale-95">
               <CheckIcon />
           </div>
       </div>
    </motion.div>
  );
}
