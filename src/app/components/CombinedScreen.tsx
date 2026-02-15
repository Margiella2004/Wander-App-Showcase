import React, { useState, useEffect, useCallback } from "react";
import { AnimatePresence, motion } from "motion/react";
import useEmblaCarousel from 'embla-carousel-react';
import { EmblaCarouselType } from 'embla-carousel';
import svgPaths from "./svg-home";
import svgPathsSchedule from "./svg-schedule";
import svgPathsConfirm from "../../imports/svg-am2ev5s5cq";
import imgFrame24 from "../../assets/69e50d0a281f70ef9ee51f1b14495d4c8ccada8d.png";
import imgLine4 from "../../assets/77ac73e584cfb34efe3843a53fdc05b1d7276073.png";
import imgLine5 from "../../assets/3ddad846b3d16e7ac96fa94c3a98f7e07f51af21.png";
import imgLine6 from "../../assets/ef9e963ad911095546507a02d5367e48a76aaf7e.png";
import imgHomeIcon from "../../assets/b590677fe763b28b69bf3ebc1b93a173b030911c.png";

// --- Scheduling Components ---

const ChevronDown = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-[#5A6B7C]">
    <path d="M6 9L12 15L18 9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const ChevronUp = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-[#5A6B7C]">
    <path d="M18 15L12 9L6 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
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
        <div className="w-full px-4 pb-4">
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
                                 onClick={(e) => { e.stopPropagation(); onDateClick(day as number); }}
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
        <div className="w-full h-[61px] relative overflow-hidden mb-4">
            {/* Highlight Bar */}
            <div className="absolute top-[19px] left-1/2 -translate-x-1/2 w-[200px] h-[24px] bg-[#9AB0C9] opacity-[0.65] rounded-[1.5px] pointer-events-none z-0" />
            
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

// --- Collapsible Card ---
function CollapsibleCard({ title, value, isOpen, onToggle, children }: any) {
    return (
        <div className="w-[274px] bg-[rgba(255,255,255,0.9)] rounded-[16px] shadow-[0px_6px_10px_-2px_rgba(0,0,0,0.1)] overflow-hidden transition-all duration-300">
            <div 
                className="flex items-center justify-between p-4 cursor-pointer hover:bg-black/5 transition-colors"
                onClick={onToggle}
            >
                <div className="flex flex-col">
                    <span className="text-[11px] text-[#7a7a85] font-['Inter',sans-serif] uppercase tracking-wider">{title}</span>
                    <span className="text-[14px] text-[#3a3a42] font-['Lora',serif] font-medium">{value}</span>
                </div>
                <div>
                    {isOpen ? <ChevronUp /> : <ChevronDown />}
                </div>
            </div>
            <AnimatePresence initial={false}>
                {isOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                        {children}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

// --- Shared / Utility Components ---

function Heading3() {
  return (
    <div className="h-[18.76px] relative shrink-0 w-[110.602px]" data-name="Heading 3">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Lora',serif] font-semibold leading-[18.76px] left-0 text-[#5a6b7c] text-[12.06px] text-nowrap top-[-0.34px] tracking-[-1px]">Wander created</p>
      </div>
    </div>
  );
}

function ViewToggle() {
  return (
    <div className="bg-white h-[25px] relative rounded-[1.12407e+07px] shrink-0 w-[111px]" data-name="Button">
      <div aria-hidden="true" className="absolute border-[#e8eaed] border-[0.67px] border-solid inset-0 pointer-events-none rounded-[1.12407e+07px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[11px] items-center justify-end px-[4.67px] py-[0.67px] relative size-full">
         <div className="bg-[#e3ceaf] h-[17px] relative rounded-[30px] shrink-0 w-[53px]">
          <div className="bg-clip-padding border-0 border-[transparent] border-solid overflow-clip relative rounded-[inherit] size-full">
            <p className="absolute font-['Inter',sans-serif] font-normal leading-[9.711px] left-[12.52px] not-italic text-[#8c662f] text-[6.798px] text-nowrap top-[4.23px]">Map view</p>
          </div>
        </div>
        <div className="basis-0 grow h-[13.4px] min-h-px min-w-px relative shrink-0" data-name="Text">
          <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
            <p className="absolute font-['Inter',sans-serif] font-normal leading-[9.711px] left-[-1.67px] not-italic text-[#8c662f] text-[6.798px] text-nowrap top-[1.97px]">List view</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function SectionHeader() {
  return (
    <div className="content-stretch flex h-[25.46px] items-center justify-between w-[268px]" data-name="Container">
      <Heading3 />
      <ViewToggle />
    </div>
  );
}

// --- Toggle Bar (Start Now / Schedule) ---
function ToggleBar({ mode, onModeChange }: { mode: 'start' | 'schedule', onModeChange: (m: 'start' | 'schedule') => void }) {
  return (
    <div className="bg-[rgba(255,255,255,0.9)] h-[66px] rounded-[16.446px] shadow-[0px_6.853px_10.279px_-2.056px_rgba(0,0,0,0.1),0px_2.741px_4.112px_-2.741px_rgba(0,0,0,0.1)] w-[274px] relative flex items-center justify-between px-[12px]">
      
      {/* Start Now Button */}
      <div 
        className={`relative content-stretch flex flex-col h-[49px] items-center justify-center px-px py-[9.223px] rounded-[10.964px] w-[120px] transition-all duration-300 cursor-pointer ${mode === 'start' ? '' : 'hover:bg-black/5'}`}
        style={mode === 'start' ? { backgroundImage: "linear-gradient(159.053deg, rgba(168, 189, 216, 0.9) 0%, rgba(139, 164, 192, 0.9) 100%)" } : {}}
        onClick={() => onModeChange('start')}
      >
        {mode === 'start' && <div aria-hidden="true" className="absolute border border-[rgba(104,125,148,0.6)] border-solid inset-0 pointer-events-none rounded-[10.964px]" />}
        
        {/* Icon */}
        {mode === 'start' ? (
             <p className="font-['Inter',sans-serif] font-normal leading-[16.406px] not-italic relative shrink-0 text-[10.938px] text-center text-nowrap text-white">Start Now</p>
        ) : (
             <div className="flex items-center gap-2">
                 <div className="size-[14px]">
                    <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15.7052 15.7052">
                      <g clipPath="url(#clip0_1_342_toggle_inactive)">
                        <path d="M5.23509 1.3082V3.92573" stroke="#8BA4C0" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.30877" />
                        <path d="M10.4701 1.3082V3.92573" stroke="#8BA4C0" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.30877" />
                        <path d={svgPaths.p3f1efc00} stroke="#8BA4C0" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.30877" />
                        <path d="M1.96317 6.54378H13.7421" stroke="#8BA4C0" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.30877" />
                      </g>
                    </svg>
                 </div>
                 <p className="font-['Inter',sans-serif] font-normal leading-[16.406px] not-italic text-[#8ba4c0] text-[10.938px] text-center text-nowrap">Start Now</p>
             </div>
        )}
      </div>

       {/* Schedule Button */}
      <div 
        className={`relative content-stretch flex flex-col h-[49px] items-center justify-center px-px py-[9.223px] rounded-[10.964px] w-[120px] transition-all duration-300 cursor-pointer ${mode === 'schedule' ? '' : 'hover:bg-black/5'}`}
        style={mode === 'schedule' ? { backgroundImage: "linear-gradient(159.053deg, rgba(168, 189, 216, 0.9) 0%, rgba(139, 164, 192, 0.9) 100%)" } : {}}
        onClick={() => onModeChange('schedule')}
      >
        {mode === 'schedule' && <div aria-hidden="true" className="absolute border border-[rgba(104,125,148,0.6)] border-solid inset-0 pointer-events-none rounded-[10.964px]" />}
        
        {mode === 'schedule' ? (
             <p className="font-['Inter',sans-serif] font-normal leading-[16.406px] not-italic relative shrink-0 text-[10.938px] text-center text-nowrap text-white">Schedule</p>
        ) : (
             <p className="font-['Inter',sans-serif] font-normal leading-[16.406px] not-italic text-[#8ba4c0] text-[10.938px] text-center text-nowrap">Schedule</p>
        )}
      </div>
    </div>
  );
}

// --- Stats & Moods Card ---
function StatsMoodsCard() {
  // Sub-components for StatsMoodsCard
  const Icon5 = () => (
    <div className="relative shrink-0 size-[13.705px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.7052 13.7052">
        <g clipPath="url(#clip0_1_291_s)" id="Icon">
          <path d={svgPaths.p788e00} id="Vector" stroke="var(--stroke-0, #D4B896)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.1421" />
          <path d={svgPaths.p1d577c0} id="Vector_2" stroke="var(--stroke-0, #D4B896)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.1421" />
        </g>
        <defs>
          <clipPath id="clip0_1_291_s">
            <rect fill="white" height="13.7052" width="13.7052" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );

  const StatBox1 = () => (
    <div className="content-stretch flex flex-col gap-[5.482px] h-[65.785px] items-center px-0 py-[8.223px] rounded-[10.964px] w-[74.918px]" data-name="Container" style={{ backgroundImage: "linear-gradient(138.714deg, rgba(232, 213, 183, 0.2) 0%, rgba(212, 184, 150, 0.1) 100%)" }}>
      <Icon5 />
      <div className="basis-0 grow min-h-px min-w-px relative shrink-0 w-[39.509px]">
        <p className="absolute font-['Inter',sans-serif] font-normal leading-[19.187px] left-0 not-italic text-[#3a3a42] text-[12.335px] text-nowrap top-0">20 min</p>
      </div>
      <div className="h-[10.964px] relative shrink-0 w-[32.239px]">
        <p className="absolute font-['Inter',sans-serif] font-normal leading-[10.964px] left-0 not-italic text-[#7a7a85] text-[8.223px] text-nowrap top-[0.34px]">duration</p>
      </div>
    </div>
  );

  const Icon6 = () => (
    <div className="relative shrink-0 size-[13.705px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.7052 13.7052">
        <g clipPath="url(#clip0_1_319_s)" id="Icon">
          <path d={svgPaths.p2eba70c0} id="Vector" stroke="var(--stroke-0, #8BA4C0)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.1421" />
          <path d={svgPaths.p3c6ad370} id="Vector_2" stroke="var(--stroke-0, #8BA4C0)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.1421" />
        </g>
        <defs>
          <clipPath id="clip0_1_319_s">
            <rect fill="white" height="13.7052" width="13.7052" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );

  const StatBox2 = () => (
    <div className="content-stretch flex flex-col gap-[5.482px] h-[65.785px] items-center px-0 py-[8.223px] rounded-[10.964px] w-[74.923px]" data-name="Container" style={{ backgroundImage: "linear-gradient(138.716deg, rgba(168, 189, 216, 0.2) 0%, rgba(139, 164, 192, 0.1) 100%)" }}>
      <Icon6 />
      <div className="basis-0 grow min-h-px min-w-px relative shrink-0 w-[7.5px]">
        <p className="absolute font-['Inter',sans-serif] font-normal leading-[19.187px] left-0 not-italic text-[#3a3a42] text-[12.335px] text-nowrap top-0">5</p>
      </div>
      <div className="h-[10.964px] relative shrink-0 w-[21.457px]">
        <p className="absolute font-['Inter',sans-serif] font-normal leading-[10.964px] left-0 not-italic text-[#7a7a85] text-[8.223px] text-nowrap top-[0.34px]">stops</p>
      </div>
    </div>
  );

  const MdiWalking = () => (
    <div className="relative shrink-0 size-[14px]" data-name="mdi:walking">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g id="mdi:walking">
          <path d={svgPaths.p36827980} fill="var(--fill-0, #8BA4C0)" id="Vector" />
        </g>
      </svg>
    </div>
  );

  const StatBox3 = () => (
    <div className="content-stretch flex flex-col gap-[5.482px] h-[65.785px] items-center px-0 py-[8.223px] rounded-[10.964px] w-[74.923px]" data-name="Container" style={{ backgroundImage: "linear-gradient(138.716deg, rgba(212, 226, 240, 0.4) 0%, rgba(168, 189, 216, 0.1) 100%)" }}>
      <MdiWalking />
      <div className="basis-0 grow min-h-px min-w-px relative shrink-0 w-[37.025px]">
        <p className="absolute font-['Inter',sans-serif] font-normal leading-[19.187px] left-0 not-italic text-[#3a3a42] text-[12.335px] text-nowrap top-0">1.3 km</p>
      </div>
      <div className="h-[10.964px] relative shrink-0 w-[33.176px]">
        <p className="absolute font-['Inter',sans-serif] font-normal leading-[10.964px] left-0 not-italic text-[#7a7a85] text-[8.223px] text-nowrap top-[0.34px]">distance</p>
      </div>
    </div>
  );

  const MoodTag = ({ text, bg, color }: { text: string, bg: string, color: string }) => (
    <div className={`bg-[${bg}] content-stretch flex h-[22px] items-center justify-center overflow-clip pl-[2.697px] pr-0 py-[6.293px] rounded-[5px] w-[64px]`}>
       <div className="content-stretch flex items-center justify-center relative shrink-0">
          <div className="content-stretch flex items-center justify-center relative shrink-0">
             <div className="basis-0 content-stretch flex grow items-center justify-center min-h-px min-w-px relative shrink-0">
                <div className="content-stretch flex items-center justify-center relative shrink-0">
                   <p className={`font-['Inter',sans-serif] font-normal leading-[9.711px] not-italic relative shrink-0 text-[${color}] text-[6.798px] text-nowrap`}>{text}</p>
                </div>
             </div>
          </div>
       </div>
    </div>
  );

  return (
    <div className="bg-[rgba(255,255,255,0.9)] content-stretch flex flex-col gap-[13.705px] h-[172px] items-start pb-0 pt-[16.446px] px-[16.446px] rounded-[16.446px] shadow-[0px_6.853px_10.279px_-2.056px_rgba(0,0,0,0.1),0px_2.741px_4.112px_-2.741px_rgba(0,0,0,0.1)] w-[274.104px]" data-name="Container">
      <div className="h-[65.785px] relative shrink-0 w-full flex gap-[5px] justify-between">
        <StatBox1 />
        <StatBox2 />
        <StatBox3 />
      </div>
      <div className="content-stretch flex flex-col gap-[8.223px] h-[59.618px] items-start pb-0 pt-[11.649px] px-0 relative shrink-0 w-full" data-name="ConfirmationScreen">
        <div aria-hidden="true" className="absolute border-[#e8eaed] border-[0.685px_0px_0px] border-solid inset-0 pointer-events-none" />
        <div className="h-[10.964px] relative shrink-0 w-full" data-name="Paragraph">
          <p className="absolute font-['Inter',sans-serif] font-normal leading-[10.964px] left-[120.95px] not-italic text-[#7a7a85] text-[8.223px] text-center text-nowrap top-[0.34px] translate-x-[-50%]">Your journey moods</p>
        </div>
        <div className="h-[28.781px] relative shrink-0 w-full flex gap-1 justify-center" data-name="Container">
           <MoodTag text="Reflective" bg="#e3ceaf" color="#8c662f" />
           <MoodTag text="Calming" bg="#e3ceaf" color="#8c662f" />
           <MoodTag text="Serene" bg="#e3ceaf" color="#8c662f" />
            <div className="h-[22px] w-[24px]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 22">
                <g id="Frame 23">
                  <rect fill="#E3CEAF" height="22" rx="5" width="24" />
                  <path d={svgPaths.p17f03b40} fill="#8C662F" id="Vector" />
                </g>
              </svg>
            </div>
        </div>
      </div>
    </div>
  );
}

// --- Loop Card (1.3 km loop) ---
function LoopCard() {
    const Icon3 = () => (
    <div className="absolute h-[130px] left-[-1px] overflow-clip top-[-1px] w-[270.833px]" data-name="Icon">
      {/* Background Graphic */}
      <div className="absolute inset-[15%_14%]" data-name="Group">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 195 91.0001">
          <g id="Group" opacity="0.3">
            <path d="M0 13.0001H195" id="Vector" stroke="#B8BFC8" strokeWidth="0.975" />
            <path d="M0 45.5001H195" id="Vector_2" stroke="#B8BFC8" strokeWidth="0.975" />
            <path d="M0 78.0001H195" id="Vector_3" stroke="#B8BFC8" strokeWidth="0.975" />
            <path d="M32.5 0V91" id="Vector_4" stroke="#B8BFC8" strokeWidth="0.975" />
            <path d="M97.5 0V91" id="Vector_5" stroke="#B8BFC8" strokeWidth="0.975" />
            <path d="M162.5 0V91" id="Vector_6" stroke="#B8BFC8" strokeWidth="0.975" />
          </g>
        </svg>
      </div>
      {/* Abstract Shapes */}
      <div className="absolute inset-[35%_62%_40%_21.2%]">
          <svg className="block size-full" fill="none" viewBox="0 0 45.5 32.5"><path d={svgPaths.p12a68100} fill="#D4E2F0" opacity="0.4" /></svg>
      </div>
       <div className="absolute bottom-1/4 left-[62%] right-[23.6%] top-[55%]">
          <svg className="block size-full" fill="none" viewBox="0 0 39 26"><path d={svgPaths.p3db3ce80} fill="#D4E2F0" opacity="0.4" /></svg>
      </div>
      <div className="absolute bottom-1/4 left-[21.2%] right-[16.4%] top-[45.5%]">
          <svg className="block size-full" fill="none" viewBox="0 0 172.251 41.6002"><path d={svgPaths.p132e6440} opacity="0.5" stroke="#8BA4C0" strokeLinecap="round" strokeWidth="3.25" /></svg>
      </div>
      {/* Points */}
      <div className="absolute inset-[51.5%_72.32%_41.5%_24.32%]">
         <svg className="block size-full" fill="none" viewBox="0 0 10.4 10.4"><g><path d={svgPaths.pfc7bd00} fill="#5A6B7C" stroke="white" strokeWidth="1.3" /><path d={svgPaths.p36692a00} fill="white" /></g></svg>
      </div>
       {/* More Points */}
       <div className="absolute inset-[64%_33.92%_29%_62.72%]">
          <svg className="block size-full" fill="none" viewBox="0 0 10.4 10.4"><path d={svgPaths.pfc7bd00} fill="#D4B896" stroke="white" strokeWidth="1.3" /></svg>
       </div>
    </div>
  );

  return (
    <div className="relative border border-[rgba(123,145,168,0.28)] border-solid h-[152px] overflow-clip rounded-[16.25px] shadow-[0px_6.771px_10.156px_-2.031px_rgba(0,0,0,0.1),0px_2.708px_4.063px_-2.708px_rgba(0,0,0,0.1)] w-[271px] shrink-0" data-name="ConfirmationScreen" style={{ backgroundImage: "linear-gradient(150.713deg, rgb(212, 226, 240) 0%, rgb(232, 234, 237) 50%, rgba(168, 189, 216, 0.3) 100%), linear-gradient(90deg, rgba(255, 255, 255, 0.8) 0%, rgba(255, 255, 255, 0.8) 100%)" }}>
      <Icon3 />
      {/* Info Tag */}
      <div className="absolute bg-[rgba(255,255,255,0.9)] h-[18.958px] left-[7.13px] rounded-full shadow-[0px_0.677px_2.031px_0px_rgba(0,0,0,0.1)] top-[7.13px] w-auto flex items-center px-[8.125px]">
         <div className="flex gap-[4.063px] items-center relative shrink-0">
            <svg className="size-[8.125px]" viewBox="0 0 8.125 8.125" fill="none"><path d={svgPaths.p714c100} stroke="#5A6B7C" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.677" /></svg>
            <p className="font-['Inter',sans-serif] font-normal text-[#5a6b7c] text-[8.125px] whitespace-nowrap">1.3 km loop</p>
         </div>
      </div>
      {/* Badge */}
      <div className="absolute bg-[rgba(255,255,255,0.95)] border-[0.677px] border-[rgba(168,189,216,0.3)] border-solid h-[25.729px] left-[81.11px] rounded-[1.13596e+07px] shadow-[0px_2.708px_4.063px_-0.677px_rgba(0,0,0,0.1)] top-[95.15px] w-[106.609px] flex items-center px-2">
         <p className="font-['Inter',sans-serif] font-normal text-[#3a3a42] text-[10.833px]">🌊</p>
      </div>
    </div>
  );
}

// --- Timeline Card (Generated Route) ---
function TimelineCard({ scheduledTime }: { scheduledTime: string | null }) {
    const LocationOn = () => (
    <div className="absolute left-[-0.11px] size-[13.98px] top-[0.89px]" data-name="location_on">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.9805 13.9805">
        <g id="location_on">
          <path d={svgPathsSchedule.p3fbe7980} fill="#DEC6A6" id="icon" />
        </g>
      </svg>
    </div>
  );
  
  const TimelineItem = ({ top, label }: { top: number, label: string }) => (
    <div className={`absolute border border-[rgba(79,52,14,0.18)] border-solid h-[50px] left-[24px] overflow-clip rounded-[10px] w-[244px]`} style={{ top: `${top}px` }}>
        <div className="absolute left-[10px] rounded-[5px] size-[33px] top-[7px]">
            <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none rounded-[5px] size-full" src={imgFrame24} />
        </div>
        <div className="absolute bg-[#e3dacd] content-stretch flex items-center justify-center left-[187px] px-[10px] py-px rounded-[5px] top-[7px]">
            <div aria-hidden="true" className="absolute border border-[#ccc7c0] border-solid inset-0 pointer-events-none rounded-[5px]" />
            <p className="font-['Inter',sans-serif] font-normal leading-[13.892px] not-italic relative shrink-0 text-[#8d806e] text-[8px] text-nowrap tracking-[-0.48px]">details</p>
        </div>
        <p className="absolute font-['Inter',sans-serif] font-normal leading-[16.22px] left-[48px] not-italic text-[#3a3a42] text-[10.813px] text-nowrap top-[6px]">{label}</p>
    </div>
  );

  return (
    <div className="bg-[rgba(255,255,255,0.9)] h-[421px] rounded-[16.22px] shadow-[0px_2.703px_4.055px_-0.676px_rgba(0,0,0,0.1),0px_1.352px_2.703px_-1.352px_rgba(0,0,0,0.1)] w-[286px] shrink-0 relative" data-name="Card">
       {/* Header */}
       <div className="absolute content-stretch flex gap-[8.11px] h-[30px] items-center left-[16px] top-[16px] w-[183px]" data-name="AIChatScreen">
          <div className="bg-[rgba(232,213,183,0.3)] relative rounded-[10.813px] shrink-0 size-[29.737px]">
             <div className="relative size-full pt-[8.11px] px-[8.11px]"><div className="h-[13.517px] relative w-full"><LocationOn /></div></div>
          </div>
          <div className="h-[29.737px] relative shrink-0 w-[134.084px]">
             <div className="flex flex-col items-start relative size-full">
                <div className="h-[16.22px] relative w-full"><p className="absolute font-['Inter',sans-serif] font-normal leading-[16.22px] text-[#3a3a42] text-[10.813px] top-[-0.46px]">Generated route</p></div>
                <div className="h-[13.517px] relative w-full"><p className="absolute font-['Inter',sans-serif] font-normal leading-[13.517px] text-[#7a7a85] text-[9.462px] top-[0.56px]">
                    {scheduledTime ? `Scheduled for ${scheduledTime}` : 'Adjust the time that feels right'}
                </p></div>
             </div>
          </div>
       </div>

       {/* Edit Icon */}
       <div className="absolute left-[239px] size-[28.524px] top-[17px]">
         <svg className="block size-full" fill="none" viewBox="0 0 28.5237 28.5237">
            <rect fill="#CECECE" height="28.5237" rx="14.2618" width="28.5237" />
            <path d={svgPathsSchedule.pd9c8900} stroke="#636262" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.06147" />
         </svg>
       </div>

       {/* Timeline Lines */}
        <div className="absolute left-[31px] top-[85px] h-[19px] flex items-center justify-center"><img src={imgLine4} className="rotate-90 w-[19px] h-[0.874px]" /></div>
        <div className="absolute left-[31px] top-[155px] h-[14px] flex items-center justify-center"><img src={imgLine5} className="rotate-90 w-[14px] h-[0.874px]" /></div>
        <div className="absolute left-[31px] top-[218px] h-[20px] flex items-center justify-center"><img src={imgLine6} className="rotate-90 w-[20px] h-[0.874px]" /></div>
        <div className="absolute left-[31px] top-[288px] h-[20px] flex items-center justify-center"><img src={imgLine6} className="rotate-90 w-[20px] h-[0.874px]" /></div>
        
       {/* List Items */}
       <div className="absolute border border-[rgba(79,52,14,0.18)] border-solid h-[25px] left-[24px] overflow-clip rounded-[5px] top-[60px] w-[54px]">
          <div className="absolute left-[5px] top-[50%] -translate-y-1/2 w-[13px] h-[13px]">
             <img src={imgHomeIcon} className="w-full h-full object-contain opacity-60" alt="" />
          </div>
          <p className="absolute font-['Inter',sans-serif] font-normal leading-[13.892px] left-[22px] text-[#8d806e] text-[9.724px] top-[6px] tracking-[-0.58px]">home</p>
       </div>
       <TimelineItem top={104} label="Generated route" />
       <TimelineItem top={168} label="Generated route" />
       <TimelineItem top={238} label="Generated route" />
       <div className="absolute border border-[rgba(79,52,14,0.18)] border-solid h-[50px] left-[24px] overflow-clip rounded-[10px] top-[302px] w-[226px]">
          <div className="absolute left-[10px] rounded-[5px] size-[33px] top-[7px]"><img src={imgFrame24} className="absolute inset-0 rounded-[5px] size-full object-cover" /></div>
          <div className="absolute bg-[#e3dacd] flex items-center justify-center left-[176px] px-[10px] py-px rounded-[5px] top-[7px]"><p className="text-[#8d806e] text-[8px]">details</p></div>
          <p className="absolute font-['Inter',sans-serif] font-normal leading-[16.22px] left-[48px] text-[#3a3a42] text-[10.813px] top-[6px]">Generated route</p>
       </div>
       <div className="absolute border border-[rgba(79,52,14,0.18)] border-solid h-[25px] left-[22px] overflow-clip rounded-[5px] top-[368px] w-[54px]">
          <div className="absolute left-[5px] top-[50%] -translate-y-1/2 w-[13px] h-[13px]">
             <img src={imgHomeIcon} className="w-full h-full object-contain opacity-60" alt="" />
          </div>
          <p className="absolute font-['Inter',sans-serif] font-normal leading-[13.892px] left-[22px] text-[#8d806e] text-[9.724px] top-[6px] tracking-[-0.58px]">home</p>
       </div>

       {/* Distances */}
       <p className="absolute text-[#7a7a85] text-[8px] top-[87px] left-[38px]">0.4 km</p>
       <p className="absolute text-[#7a7a85] text-[8px] top-[155px] left-[38px]">0.4 km</p>
       <p className="absolute text-[#7a7a85] text-[8px] top-[221px] left-[38px]">0.4 km</p>
       <p className="absolute text-[#7a7a85] text-[8px] top-[290px] left-[38px]">0.4 km</p>
       <p className="absolute text-[#7a7a85] text-[8px] top-[354px] left-[38px]">0.4 km</p>
    </div>
  );
}

// --- Floating Feedback Component ---
function FeedbackToast({ message, onClose }: { message: string, onClose: () => void }) {
    useEffect(() => {
        const timer = setTimeout(onClose, 3000);
        return () => clearTimeout(timer);
    }, [onClose]);

    return (
        <motion.div 
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-[100px] left-1/2 -translate-x-1/2 z-[60]"
        >
            <div className="backdrop-blur-[10px] bg-gradient-to-b from-[rgba(255,255,255,0.9)] to-[rgba(240,240,240,0.85)] border border-white/50 rounded-[20px] px-6 py-4 shadow-[0_8px_32px_rgba(0,0,0,0.12)] flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-[#E7D3B5] flex items-center justify-center text-white">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                </div>
                <div className="flex flex-col">
                    <span className="font-['Lora',serif] text-[#3a3a42] text-[14px] font-medium">Journey Scheduled</span>
                    <span className="font-['Inter',sans-serif] text-[#7a7a85] text-[11px]">{message}</span>
                </div>
            </div>
        </motion.div>
    );
}

// --- Floating Bottom Button ---
function FloatingButton({ label = "Start Wander", onClick }: { label?: string, onClick?: () => void }) {
    return (
        <div className="absolute bottom-0 left-0 w-full h-[80px] flex items-center justify-center z-[40] pointer-events-none">
            {/* Blur/Gradient Background Layer */}
            <div className="absolute inset-0 bg-gradient-to-t from-[rgba(255,255,255,0.9)] via-[rgba(255,255,255,0.5)] to-transparent backdrop-blur-[2px] pointer-events-auto" />
            
            {/* The Actual Button */}
            <div 
                className="relative pointer-events-auto cursor-pointer hover:scale-105 active:scale-95 transition-transform duration-200"
                onClick={onClick}
            >
                <div className="backdrop-blur-[4px] bg-gradient-to-b from-[#e7d3b5] to-[#d6bb9a] flex gap-[8px] h-[48px] items-center justify-center px-[32px] rounded-[24px] shadow-[0px_4px_12px_rgba(214,187,154,0.4)] border border-[#aa8559]/30 min-w-[160px]">
                    <div className="size-[14px]">
                       <svg className="block size-full" fill="none" viewBox="0 0 14.93 16.3605"><path d={svgPaths.p2b222900} fill="white" /></svg>
                    </div>
                    <p className="font-['Inter',sans-serif] font-semibold text-[13px] text-white tracking-wide">{label}</p>
                </div>
            </div>
        </div>
    );
}

// --- Journey Confirmation Screen (Figma Design) ---
function JourneyConfirmationScreen({ onComplete }: { onComplete: () => void }) {
    const [viewMode, setViewMode] = useState<'map' | 'list'>('list');

    return (
        <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ duration: 0.6, ease: [0.32, 0.72, 0, 1] }}
            className="absolute inset-0 z-[100] overflow-y-auto"
            style={{ backgroundImage: "linear-gradient(rgb(168, 181, 199) 0%, rgb(212, 226, 240) 30%, rgb(245, 243, 240) 70%, rgb(250, 248, 245) 100%)" }}
        >
            {/* Header Section */}
            <p className="absolute font-['Lora',serif] font-medium leading-[21px] left-1/2 text-[20px] text-[rgba(36,36,70,0.69)] text-center text-nowrap top-[80px] tracking-[-1px] translate-x-[-50%]">
                Your Gentle Journey
            </p>
            <p className="absolute font-['Inter',sans-serif] font-normal leading-[14px] left-1/2 not-italic text-[#767680] text-[11.544px] text-center top-[105.96px] translate-x-[-50%] w-[240px]">
                Your gentle journey is ready to begin right now
            </p>

            {/* Top Center Icon Button - Location Pin */}
            <div className="absolute left-1/2 top-[13px] translate-x-[-50%] bg-gradient-to-b from-[rgba(145,169,197,0.9)] to-[#72879f] p-px rounded-full size-[56px] flex items-center justify-center">
                <div className="absolute border border-[rgba(104,125,148,0.6)] inset-0 rounded-full pointer-events-none" />
                <svg width="20" height="20" viewBox="0 0 13.9805 13.9805" fill="none">
                    <path d={svgPathsConfirm.p3fbe7980} fill="white" />
                </svg>
            </div>

            {/* Mode Toggle Bar - Scheduled */}
            <div className="absolute bg-[rgba(255,255,255,0.9)] h-[66px] left-[24px] rounded-[16.446px] shadow-[0px_6.853px_10.279px_-2.056px_rgba(0,0,0,0.1),0px_2.741px_4.112px_-2.741px_rgba(0,0,0,0.1)] top-[152px] w-[274px]">
                <div className="absolute flex flex-col h-[49px] items-center justify-center left-[12px] px-0 py-[8.223px] rounded-[10.964px] top-[8px] w-[72px]">
                    <p className="font-['Inter',sans-serif] font-normal leading-[16.406px] not-italic text-[#9fb4cd] text-[10.938px] text-center text-nowrap">Start Now</p>
                </div>
                <div className="absolute flex gap-[5.482px] h-[49px] items-center justify-center left-[101px] px-px py-[9.223px] rounded-[10.964px] top-[8px] w-[155px]" style={{ backgroundImage: "linear-gradient(162.457deg, rgba(168, 189, 216, 0.9) 0%, rgba(139, 164, 192, 0.9) 100%)" }}>
                    <div className="absolute border border-[rgba(104,125,148,0.6)] inset-0 pointer-events-none rounded-[10.964px]" />
                    <svg width="15.7052" height="15.7052" viewBox="0 0 15.7052 15.7052" fill="none">
                        <path d="M5.23509 1.3082V3.92573" stroke="#FEFEFE" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.30877" />
                        <path d="M10.4701 1.3082V3.92573" stroke="#FEFEFE" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.30877" />
                        <path d={svgPathsConfirm.p3f1efc00} stroke="#FEFEFE" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.30877" />
                        <path d="M1.96317 6.54378H13.7421" stroke="#FEFEFE" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.30877" />
                    </svg>
                    <p className="font-['Inter',sans-serif] font-normal leading-[16.406px] not-italic text-[#fefefe] text-[10.938px] text-center text-nowrap">6/08/2025</p>
                    <div className="bg-white rounded-full size-[4px]" />
                    <p className="font-['Inter',sans-serif] font-normal leading-[16.406px] not-italic text-[#fefefe] text-[10.938px] text-center text-nowrap">8:00 AM</p>
                </div>
            </div>

            {/* Stats & Moods Card */}
            <div className="absolute bg-[rgba(255,255,255,0.9)] flex flex-col gap-[13.705px] h-[172px] items-start left-[23px] pb-0 pt-[16.446px] px-[16.446px] rounded-[16.446px] shadow-[0px_6.853px_10.279px_-2.056px_rgba(0,0,0,0.1),0px_2.741px_4.112px_-2.741px_rgba(0,0,0,0.1)] top-[228px] w-[274.104px]">
                {/* Stats Row */}
                <div className="h-[65.785px] relative w-full">
                    {/* Duration */}
                    <div className="absolute flex flex-col gap-[5.482px] h-[65.785px] items-center left-0 px-0 py-[8.223px] rounded-[10.964px] top-0 w-[74.918px]" style={{ backgroundImage: "linear-gradient(138.714deg, rgba(232, 213, 183, 0.2) 0%, rgba(212, 184, 150, 0.1) 100%)" }}>
                        <svg width="13.7052" height="13.7052" viewBox="0 0 13.7052 13.7052" fill="none">
                            <path d={svgPathsConfirm.p788e00} stroke="#D4B896" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.1421" />
                            <path d={svgPathsConfirm.p1d577c0} stroke="#D4B896" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.1421" />
                        </svg>
                        <p className="font-['Inter',sans-serif] font-normal leading-[19.187px] not-italic text-[#3a3a42] text-[12.335px] text-nowrap">20 min</p>
                        <p className="font-['Inter',sans-serif] font-normal leading-[10.964px] not-italic text-[#7a7a85] text-[8.223px] text-nowrap">duration</p>
                    </div>
                    {/* Stops */}
                    <div className="absolute flex flex-col gap-[5.482px] h-[65.785px] items-center left-[83.14px] px-0 py-[8.223px] rounded-[10.964px] top-0 w-[74.923px]" style={{ backgroundImage: "linear-gradient(138.716deg, rgba(168, 189, 216, 0.2) 0%, rgba(139, 164, 192, 0.1) 100%)" }}>
                        <svg width="13.7052" height="13.7052" viewBox="0 0 13.7052 13.7052" fill="none">
                            <path d={svgPathsConfirm.p2eba70c0} stroke="#8BA4C0" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.1421" />
                            <path d={svgPathsConfirm.p3c6ad370} stroke="#8BA4C0" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.1421" />
                        </svg>
                        <p className="font-['Inter',sans-serif] font-normal leading-[19.187px] not-italic text-[#3a3a42] text-[12.335px] text-nowrap">5</p>
                        <p className="font-['Inter',sans-serif] font-normal leading-[10.964px] not-italic text-[#7a7a85] text-[8.223px] text-nowrap">stops</p>
                    </div>
                    {/* Distance */}
                    <div className="absolute flex flex-col gap-[5.482px] h-[65.785px] items-center left-[166.29px] px-0 py-[8.223px] rounded-[10.964px] top-0 w-[74.923px]" style={{ backgroundImage: "linear-gradient(138.716deg, rgba(212, 226, 240, 0.4) 0%, rgba(168, 189, 216, 0.1) 100%)" }}>
                        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                            <path d={svgPathsConfirm.p36827980} fill="#8BA4C0" />
                        </svg>
                        <p className="font-['Inter',sans-serif] font-normal leading-[19.187px] not-italic text-[#3a3a42] text-[12.335px] text-nowrap">1.3 km</p>
                        <p className="font-['Inter',sans-serif] font-normal leading-[10.964px] not-italic text-[#7a7a85] text-[8.223px] text-nowrap">distance</p>
                    </div>
                </div>

                {/* Moods Section */}
                <div className="flex flex-col gap-[8.223px] h-[59.618px] items-start pb-0 pt-[11.649px] px-0 relative w-full border-t border-[#e8eaed]">
                    <p className="font-['Inter',sans-serif] font-normal leading-[10.964px] not-italic text-[#7a7a85] text-[8.223px] text-center w-full">Your journey moods</p>
                    <div className="h-[28.781px] relative w-full">
                        <div className="absolute bg-[#e3ceaf] flex h-[22px] items-center justify-center left-[1.55px] pl-[2.697px] pr-0 py-[6.293px] rounded-[5px] top-[3.23px] w-[64px]">
                            <p className="font-['Inter',sans-serif] font-normal leading-[9.711px] not-italic text-[#8c662f] text-[6.798px] text-nowrap">Reflective</p>
                        </div>
                        <div className="absolute bg-[#e3ceaf] flex h-[22px] items-center justify-center left-[71.55px] pl-[2.697px] pr-0 py-[6.293px] rounded-[5px] top-[3.23px] w-[64px]">
                            <p className="font-['Inter',sans-serif] font-normal leading-[9.711px] not-italic text-[#8c662f] text-[6.798px] text-nowrap">Calming</p>
                        </div>
                        <div className="absolute bg-[#e3ceaf] flex h-[22px] items-center justify-center left-[139.55px] pl-[2.697px] pr-0 py-[6.293px] rounded-[5px] top-[3.23px] w-[64px]">
                            <p className="font-['Inter',sans-serif] font-normal leading-[9.711px] not-italic text-[#8c662f] text-[6.798px] text-nowrap">Serene</p>
                        </div>
                        <div className="absolute h-[22px] left-[206.55px] top-[3.23px] w-[24px]">
                            <svg width="24" height="22" viewBox="0 0 24 22" fill="none">
                                <rect fill="#E3CEAF" height="22" rx="5" width="24" />
                                <path d={svgPathsConfirm.p17f03b40} fill="#8C662F" />
                            </svg>
                        </div>
                    </div>
                </div>
            </div>

            {/* "Wander created" Header */}
            <div className="absolute flex h-[25.46px] items-center justify-between left-[26px] top-[428px] w-[268px]">
                <p className="font-['Lora',serif] font-semibold leading-[18.76px] text-[#5a6b7c] text-[12.06px] tracking-[-1px]">Wander created</p>
                <div className="bg-white h-[25px] rounded-full w-[111px] border border-[#e8eaed] flex gap-[11px] items-center justify-center px-[4.67px] py-[0.67px]">
                    <button
                        onClick={() => setViewMode('map')}
                        className={`font-['Inter',sans-serif] font-normal leading-[9.711px] not-italic text-[6.798px] text-nowrap px-2 py-1 rounded-full transition-colors ${
                            viewMode === 'map' ? 'bg-[#e3ceaf] text-[#8c662f]' : 'text-[#8c662f]'
                        }`}
                    >
                        Map view
                    </button>
                    <button
                        onClick={() => setViewMode('list')}
                        className={`font-['Inter',sans-serif] font-normal leading-[9.711px] not-italic text-[6.798px] text-nowrap px-2 py-1 rounded-full transition-colors ${
                            viewMode === 'list' ? 'bg-[#e3ceaf] text-[#8c662f]' : 'text-[#8c662f]'
                        }`}
                    >
                        List view
                    </button>
                </div>
            </div>

            {/* Map or Route Timeline Card */}
            {viewMode === 'map' ? (
                // Map View
                <div className="absolute border border-[rgba(123,145,168,0.28)] h-[152px] left-[22px] overflow-clip rounded-[16.25px] shadow-[0px_6.771px_10.156px_-2.031px_rgba(0,0,0,0.1),0px_2.708px_4.063px_-2.708px_rgba(0,0,0,0.1)] top-[464px] w-[271px]" style={{ backgroundImage: "linear-gradient(150.713deg, rgb(212, 226, 240) 0%, rgb(232, 234, 237) 50%, rgba(168, 189, 216, 0.3) 100%), linear-gradient(90deg, rgba(255, 255, 255, 0.8) 0%, rgba(255, 255, 255, 0.8) 100%)" }}>
                    {/* Map SVG - Grid */}
                    <div className="absolute inset-[15%_14%]">
                        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 195 91.0001">
                            <g opacity="0.3">
                                <path d="M0 13.0001H195" stroke="#B8BFC8" strokeWidth="0.975" />
                                <path d="M0 45.5001H195" stroke="#B8BFC8" strokeWidth="0.975" />
                                <path d="M0 78.0001H195" stroke="#B8BFC8" strokeWidth="0.975" />
                                <path d="M32.5 0V91" stroke="#B8BFC8" strokeWidth="0.975" />
                                <path d="M97.5 0V91" stroke="#B8BFC8" strokeWidth="0.975" />
                                <path d="M162.5 0V91" stroke="#B8BFC8" strokeWidth="0.975" />
                            </g>
                        </svg>
                    </div>

                    {/* Background shapes */}
                    <div className="absolute inset-[35%_62%_40%_21.2%]">
                        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 45.5 32.5">
                            <path d={svgPaths.p12a68100} fill="#D4E2F0" opacity="0.4" />
                        </svg>
                    </div>
                    <div className="absolute bottom-1/4 left-[62%] right-[23.6%] top-[55%]">
                        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 39 26">
                            <path d={svgPaths.p3db3ce80} fill="#D4E2F0" opacity="0.4" />
                        </svg>
                    </div>

                    {/* Route paths */}
                    <div className="absolute bottom-1/4 left-[21.2%] right-[16.4%] top-[45.5%]">
                        <div className="absolute inset-[-4.24%_-0.96%]">
                            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 172.251 41.6002">
                                <path d={svgPaths.p132e6440} opacity="0.5" stroke="#8BA4C0" strokeLinecap="round" strokeWidth="3.25" />
                            </svg>
                        </div>
                    </div>
                    <div className="absolute inset-[47.5%_35.6%_32.5%_26%]">
                        <div className="absolute inset-[-4.01%_-0.94%_-3.75%_-0.94%]">
                            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 105.951 28.0166">
                                <path d={svgPaths.p15115800} stroke="#5A6B7C" strokeDasharray="1.3 1.95" strokeLinecap="round" strokeWidth="1.95" />
                            </svg>
                        </div>
                    </div>

                    {/* Waypoint markers */}
                    <div className="absolute inset-[51.5%_72.32%_41.5%_24.32%]">
                        <div className="absolute inset-[-7.14%]">
                            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.4 10.4">
                                <path d={svgPaths.pfc7bd00} fill="#5A6B7C" stroke="white" strokeWidth="1.3" />
                                <path d={svgPaths.p36692a00} fill="white" />
                            </svg>
                        </div>
                    </div>
                    <div className="absolute bottom-1/2 left-[34.4%] right-[63.2%] top-[45%]">
                        <div className="absolute inset-[-10%]">
                            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.8 7.8">
                                <path d={svgPaths.pa8d07f2} fill="#5A6B7C" stroke="white" strokeWidth="1.3" />
                            </svg>
                        </div>
                    </div>
                    <div className="absolute inset-[52.5%_53.6%_42.5%_44%]">
                        <div className="absolute inset-[-10%]">
                            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.8 7.8">
                                <path d={svgPaths.pa8d07f2} fill="#5A6B7C" stroke="white" strokeWidth="1.3" />
                            </svg>
                        </div>
                    </div>
                    <div className="absolute inset-[57.5%_44%_37.5%_53.6%]">
                        <div className="absolute inset-[-10%]">
                            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.8 7.8">
                                <path d={svgPaths.pa8d07f2} fill="#5A6B7C" stroke="white" strokeWidth="1.3" />
                            </svg>
                        </div>
                    </div>
                    <div className="absolute inset-[64%_33.92%_29%_62.72%]">
                        <div className="absolute inset-[-7.14%]">
                            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.4 10.4">
                                <path d={svgPaths.pfc7bd00} fill="#D4B896" stroke="white" strokeWidth="1.3" />
                            </svg>
                        </div>
                    </div>

                    {/* Compass */}
                    <div className="absolute inset-[7.5%_8%_77.5%_84.8%]">
                        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19.5 19.5">
                            <path d={svgPaths.p18c95e00} fill="white" opacity="0.9" />
                        </svg>
                    </div>
                    <p className="absolute inset-[7%_10.96%_86.85%_87.19%] font-['Inter',sans-serif] font-normal leading-[normal] not-italic text-[#5a6b7c] text-[6.5px] text-center text-nowrap">N</p>
                    <div className="absolute inset-[10.5%_11.12%_84%_87.92%]">
                        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2.6 7.15">
                            <path d={svgPaths.p12bb9500} fill="#5A6B7C" />
                        </svg>
                    </div>

                    {/* "1.3 km loop" label */}
                    <div className="absolute bg-[rgba(255,255,255,0.9)] flex items-center gap-[4.063px] h-[18.958px] left-[7.13px] pb-0 pt-[4.063px] px-[8.125px] rounded-[1.13596e+07px] shadow-[0px_0.677px_2.031px_0px_rgba(0,0,0,0.1),0px_0.677px_1.354px_-0.677px_rgba(0,0,0,0.1)] top-[7.13px] w-[71.691px]">
                        <svg width="8.125" height="8.125" viewBox="0 0 8.125 8.125" fill="none">
                            <path d={svgPaths.p714c100} stroke="#5A6B7C" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.677083" />
                        </svg>
                        <p className="font-['Inter',sans-serif] font-normal leading-[10.833px] not-italic text-[#5a6b7c] text-[8.125px]">1.3 km loop</p>
                    </div>
                </div>
            ) : (
                // List View (Route Timeline)
                <div className="absolute bg-[rgba(255,255,255,0.9)] h-[421px] left-[17px] rounded-[16.22px] shadow-[0px_2.703px_4.055px_-0.676px_rgba(0,0,0,0.1),0px_1.352px_2.703px_-1.352px_rgba(0,0,0,0.1)] top-[464px] w-[286px]">
                    {/* Header */}
                    <div className="absolute flex gap-[8.11px] h-[30px] items-center left-[16px] top-[16px]">
                        <div className="bg-[rgba(232,213,183,0.3)] rounded-[10.813px] size-[29.737px] flex items-center justify-center">
                            <svg width="13.98" height="13.98" viewBox="0 0 13.9805 13.9805" fill="none">
                                <path d={svgPathsConfirm.p3fbe7980} fill="#DEC6A6" />
                            </svg>
                        </div>
                        <div>
                            <p className="font-['Inter',sans-serif] font-normal leading-[16.22px] not-italic text-[#3a3a42] text-[10.813px] text-nowrap">Generated route</p>
                            <p className="font-['Inter',sans-serif] font-normal leading-[13.517px] not-italic text-[#7a7a85] text-[9.462px] text-nowrap">Adjust the time that feels right</p>
                        </div>
                    </div>

                    {/* Start home marker */}
                    <div className="absolute border border-[rgba(79,52,14,0.18)] h-[25px] left-[24px] rounded-[5px] top-[60px] w-[54px] flex items-center justify-center">
                        <p className="font-['Inter',sans-serif] font-normal leading-[13.892px] not-italic text-[#8d806e] text-[9.724px] tracking-[-0.5834px]">home</p>
                    </div>
                    <p className="absolute font-['Inter',sans-serif] font-normal leading-[13.892px] left-[38px] not-italic text-[#7a7a85] text-[8px] text-nowrap top-[87px]">0.4 km</p>

                    {/* Waypoints */}
                    {[104, 168, 238, 302].map((top, idx) => (
                        <div key={idx}>
                            <div className="absolute border border-[rgba(79,52,14,0.18)] h-[50px] left-[24px] rounded-[10px] w-[244px]" style={{ top: `${top}px` }}>
                                <img alt="" className="absolute left-[10px] rounded-[5px] size-[33px] top-[7px] object-cover" src={imgFrame24} />
                                <p className="font-['Inter',sans-serif] font-normal leading-[16.22px] left-[48px] not-italic text-[#3a3a42] text-[10.813px] text-nowrap top-[6px]">Generated route</p>
                                <div className="absolute bg-[#e3dacd] flex items-center justify-center left-[187px] px-[10px] py-px rounded-[5px] top-[7px] border border-[#ccc7c0]">
                                    <p className="font-['Inter',sans-serif] font-normal leading-[13.892px] not-italic text-[#8d806e] text-[8px] text-nowrap tracking-[-0.48px]">details</p>
                                </div>
                            </div>
                            <p className="absolute font-['Inter',sans-serif] font-normal leading-[13.892px] left-[38px] not-italic text-[#7a7a85] text-[8px] text-nowrap" style={{ top: `${top + 51}px` }}>0.4 km</p>
                        </div>
                    ))}

                    {/* End home marker */}
                    <div className="absolute border border-[rgba(79,52,14,0.18)] h-[25px] left-[22px] rounded-[5px] top-[368px] w-[54px] flex items-center justify-center">
                        <p className="font-['Inter',sans-serif] font-normal leading-[13.892px] not-italic text-[#8d806e] text-[9.724px] tracking-[-0.5834px]">home</p>
                    </div>

                    {/* Close Button */}
                    <button
                        onClick={onComplete}
                        className="absolute left-[239px] size-[28.524px] top-[17px] rounded-full bg-[#CECECE] flex items-center justify-center"
                    >
                        <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
                            <path d={svgPathsConfirm.pd9c8900} stroke="#636262" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.06147" />
                        </svg>
                    </button>
                </div>
            )}
        </motion.div>
    );
}

export function CombinedScreen() {
  const [mode, setMode] = useState<'start' | 'schedule'>('start');
  const [calendarOpen, setCalendarOpen] = useState(true);
  const [timeOpen, setTimeOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState<number | null>(8);
  const [hour, setHour] = useState("08");
  const [minute, setMinute] = useState("00");
  const [period, setPeriod] = useState("AM");
  
  const [scheduledTime, setScheduledTime] = useState<string | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [showStartOverlay, setShowStartOverlay] = useState(false);

  // --- Auto-Play Demo Logic ---
  useEffect(() => {
    let timeouts: NodeJS.Timeout[] = [];
    
    const runDemo = () => {
        // Reset everything
        setMode('start');
        setCalendarOpen(true);
        setTimeOpen(false);
        setSelectedDate(8);
        setHour("08");
        setMinute("00");
        setScheduledTime(null);
        setShowFeedback(false);
        setShowStartOverlay(false);

        // 1. Switch to Schedule Mode
        timeouts.push(setTimeout(() => {
            setMode('schedule');
        }, 1500));

        // 2. Select Date (simulates click)
        timeouts.push(setTimeout(() => {
            setSelectedDate(15);
            // Simulate the auto-advance logic
            setTimeout(() => {
                setCalendarOpen(false);
                setTimeOpen(true);
            }, 400);
        }, 3000));

        // 3. Change Time
        timeouts.push(setTimeout(() => {
            setHour("09");
            setMinute("30");
        }, 4500));

        // 4. Click "Schedule Wander"
        timeouts.push(setTimeout(() => {
            const timeStr = "09:30 AM";
            setScheduledTime(timeStr);
            setMode('start'); 
            setShowFeedback(true);
            // Reset cards for next time
            setCalendarOpen(true);
            setTimeOpen(false);
        }, 6000));

        // 5. Click "Start Wander"
        timeouts.push(setTimeout(() => {
            setShowFeedback(false); // Hide toast if still there
            setShowStartOverlay(true);
        }, 9000));

        // 6. Reset/Loop (handled by the Overlay's internal timer calling resetDemo, but we need to restart the loop)
    };

    runDemo();

    // The Overlay component calls `resetDemo` after 4s. 
    // We need to catch that reset and restart the loop.
    // Since we can't easily hook into that from here without complex state, 
    // let's just make the loop cycle explicit here.

    const loopInterval = setInterval(() => {
        runDemo();
    }, 14000); // 9000ms (last action) + 4000ms (overlay duration) + buffer

    return () => {
        timeouts.forEach(clearTimeout);
        clearInterval(loopInterval);
    };
  }, []); // Empty dependency array = runs on mount and loops

  // Auto-sequence for "walkthrough" feel when selecting date (User interaction override)
  const handleDateSelect = (day: number) => {
      setSelectedDate(day);
      // Automatically close calendar and open time picker after a short delay
      setTimeout(() => {
          setCalendarOpen(false);
          setTimeOpen(true);
      }, 400);
  };

  const handleScheduleConfirm = () => {
      const timeStr = `${hour}:${minute} ${period}`;
      setScheduledTime(timeStr);
      setMode('start'); 
      setShowFeedback(true);
      // Reset cards for next time
      setCalendarOpen(true);
      setTimeOpen(false);
  };
  
  const handleStartConfirm = () => {
      setShowStartOverlay(true);
  };

  const resetDemo = () => {
      // This is now handled by the useEffect loop primarily, 
      // but keeping it for manual interactions
      setShowStartOverlay(false);
      setMode('start');
      setScheduledTime(null);
      setCalendarOpen(true);
      setTimeOpen(false);
  };

  return (
    <div className="relative size-full overflow-hidden bg-white rounded-[30px]">
       {/* Fixed Background */}
       <div className="absolute inset-0 w-full h-full pointer-events-none z-0" style={{ backgroundImage: "linear-gradient(rgb(250, 248, 245) 0%, rgb(245, 243, 240) 50%, rgb(212, 226, 240) 100%), linear-gradient(90deg, rgb(250, 248, 245) 0%, rgb(250, 248, 245) 100%)" }}>
           {/* Top Title */}
           <p className="absolute font-['Lora',serif] font-medium leading-[21px] left-1/2 text-[20px] text-[rgba(36,36,70,0.69)] text-center text-nowrap top-[75.28px] tracking-[-1px] translate-x-[-50%]">Your Gentle Journey</p>
           {/* Decorative Icons */}
           <div className="absolute bg-[rgba(255,255,255,0.2)] content-stretch flex items-center justify-center left-[121px] rounded-[1.67772e+07px] size-[56px] top-[14px]">
               <div className="relative shrink-0 size-[28px]"><svg className="block size-full" fill="none" viewBox="0 0 28 28"><path d={svgPaths.p41ed200} stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.33" /><path d={svgPaths.p2c5ba380} stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.33" /></svg></div>
           </div>
           <div className="absolute bg-gradient-to-b content-stretch flex from-[rgba(145,169,197,0.9)] items-center justify-center left-1/2 p-px rounded-[1.67772e+07px] size-[56px] to-[#72879f] top-[13px] translate-x-[-50%]">
             <div className="relative shrink-0 size-[28px]"><svg className="block size-full" fill="none" viewBox="0 0 28 28"><path d={svgPaths.p41ed200} stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.33" /><path d={svgPaths.p2c5ba380} stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.33" /></svg></div>
           </div>
           {/* Subtitle */}
            <p className="absolute font-['Inter',sans-serif] font-normal h-[16.085px] leading-[14px] left-[162.5px] not-italic text-[#767680] text-[11.544px] text-center top-[104.96px] translate-x-[-50%] w-[240.383px]">Your gentle journey is ready to begin right now</p>
       </div>

       {/* Scrollable Content */}
       <div className="relative w-full h-full overflow-y-auto no-scrollbar z-10 pt-[152px] pb-[100px]">
           <div className="flex flex-col items-center w-full gap-[15px]">
               
               {/* Toggle Bar */}
               <ToggleBar mode={mode} onModeChange={setMode} />

               <AnimatePresence mode="wait">
                   {mode === 'start' ? (
                       <motion.div 
                            key="start"
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            transition={{ duration: 0.3 }}
                            className="flex flex-col items-center gap-[15px] w-full"
                       >
                           <StatsMoodsCard />
                           <div className="flex flex-col items-center gap-2">
                               <SectionHeader />
                               <LoopCard />
                           </div>
                           <TimelineCard scheduledTime={scheduledTime} />
                       </motion.div>
                   ) : (
                       <motion.div 
                            key="schedule"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 20 }}
                            transition={{ duration: 0.3 }}
                            className="flex flex-col items-center gap-[15px] w-full"
                       >
                            <CollapsibleCard 
                                title="Date" 
                                value={`June ${selectedDate || '-'}`} 
                                isOpen={calendarOpen} 
                                onToggle={() => setCalendarOpen(!calendarOpen)}
                            >
                                <Calendar selectedDate={selectedDate} onDateClick={handleDateSelect} />
                            </CollapsibleCard>

                            <CollapsibleCard 
                                title="Time" 
                                value={`${hour}:${minute} ${period}`} 
                                isOpen={timeOpen} 
                                onToggle={() => setTimeOpen(!timeOpen)}
                            >
                                <TimePicker 
                                    hour={hour} setHour={setHour} 
                                    minute={minute} setMinute={setMinute} 
                                    period={period} setPeriod={setPeriod} 
                                />
                            </CollapsibleCard>

                            <TimelineCard scheduledTime={`${hour}:${minute} ${period}`} />
                       </motion.div>
                   )}
               </AnimatePresence>
               
               {/* Spacer for floating button */}
               <div className="h-4"></div>
           </div>
       </div>
       
       {/* Floating Button */}
       <FloatingButton 
            label={mode === 'start' ? "Start Wander" : "Schedule Wander"} 
            onClick={mode === 'start' ? handleStartConfirm : handleScheduleConfirm}
       />

       <AnimatePresence>
         {showFeedback && (
             <FeedbackToast 
                message={`Scheduled for ${scheduledTime}`} 
                onClose={() => setShowFeedback(false)} 
             />
         )}
         {showStartOverlay && (
             <JourneyConfirmationScreen onComplete={resetDemo} />
         )}
       </AnimatePresence>
    </div>
  );
}
