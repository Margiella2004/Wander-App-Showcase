import svgPaths from "@/imports/svg-pzp7cz7l50";

// --- Components from IPhoneSe3.tsx ---

function Container() {
  return (
    <div className="absolute content-stretch flex flex-col h-[49px] items-center justify-center left-[12px] px-px py-[9.223px] rounded-[10.964px] top-[8px] w-[128px]" data-name="Container" style={{ backgroundImage: "linear-gradient(159.053deg, rgba(168, 189, 216, 0.9) 0%, rgba(139, 164, 192, 0.9) 100%)" }}>
      <div aria-hidden="true" className="absolute border border-[rgba(104,125,148,0.6)] border-solid inset-0 pointer-events-none rounded-[10.964px]" />
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[16.406px] not-italic relative shrink-0 text-[10.938px] text-center text-nowrap text-white">Start Now</p>
    </div>
  );
}

function Frame14() {
  return (
    <div className="absolute h-[17px] left-[196px] top-[24px] w-[49px]">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[16.406px] left-[24.5px] not-italic text-[#8ba4c0] text-[10.938px] text-center text-nowrap top-0 translate-x-[-50%]">Schedule</p>
    </div>
  );
}

function Icon() {
  return (
    <div className="absolute left-[173px] size-[15.705px] top-[24px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15.7052 15.7052">
        <g clipPath="url(#clip0_1_342)" id="Icon">
          <path d="M5.23509 1.3082V3.92573" id="Vector" stroke="var(--stroke-0, #8BA4C0)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.30877" />
          <path d="M10.4701 1.3082V3.92573" id="Vector_2" stroke="var(--stroke-0, #8BA4C0)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.30877" />
          <path d={svgPaths.p3f1efc00} id="Vector_3" stroke="var(--stroke-0, #8BA4C0)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.30877" />
          <path d="M1.96317 6.54378H13.7421" id="Vector_4" stroke="var(--stroke-0, #8BA4C0)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.30877" />
        </g>
        <defs>
          <clipPath id="clip0_1_342">
            <rect fill="white" height="15.7052" width="15.7052" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Container1({ onScheduleClick }: { onScheduleClick: () => void }) {
  return (
    <div className="absolute bg-[rgba(255,255,255,0.9)] h-[66px] left-[23px] rounded-[16.446px] shadow-[0px_6.853px_10.279px_-2.056px_rgba(0,0,0,0.1),0px_2.741px_4.112px_-2.741px_rgba(0,0,0,0.1)] top-[152px] w-[274px]" data-name="Container">
      <Container />
      {/* Interactive Schedule Area */}
      <div className="cursor-pointer" onClick={onScheduleClick}>
          <Frame14 />
          <Icon />
      </div>
    </div>
  );
}

function Icon1() {
  return (
    <div className="relative shrink-0 size-[28px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 28 28">
        <g id="Icon">
          <path d={svgPaths.p41ed200} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.33333" />
          <path d={svgPaths.p2c5ba380} id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.33333" />
        </g>
      </svg>
    </div>
  );
}

function Container2() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0.2)] content-stretch flex items-center justify-center left-[121px] rounded-[1.67772e+07px] size-[56px] top-[14px]" data-name="Container">
      <Icon1 />
    </div>
  );
}

function Icon2() {
  return (
    <div className="relative shrink-0 size-[28px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 28 28">
        <g id="Icon">
          <path d={svgPaths.p41ed200} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.33333" />
          <path d={svgPaths.p2c5ba380} id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.33333" />
        </g>
      </svg>
    </div>
  );
}

function Container3() {
  return (
    <div className="absolute bg-gradient-to-b content-stretch flex from-[rgba(145,169,197,0.9)] items-center justify-center left-1/2 p-px rounded-[1.67772e+07px] size-[56px] to-[#72879f] top-[13px] translate-x-[-50%]" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[rgba(104,125,148,0.6)] border-solid inset-0 pointer-events-none rounded-[1.67772e+07px]" />
      <Icon2 />
    </div>
  );
}

function MobileProfileScreenDesign({ onScheduleClick }: { onScheduleClick: () => void }) {
  return (
    <div className="absolute h-[568px] left-0 top-0 w-[320px]" data-name="Mobile Profile Screen Design" style={{ backgroundImage: "linear-gradient(rgb(250, 248, 245) 0%, rgb(245, 243, 240) 50%, rgb(212, 226, 240) 100%), linear-gradient(90deg, rgb(250, 248, 245) 0%, rgb(250, 248, 245) 100%)" }}>
      <Container1 onScheduleClick={onScheduleClick} />
      <p className="absolute font-['Lora:Medium',sans-serif] font-medium leading-[21px] left-1/2 text-[20px] text-[rgba(36,36,70,0.69)] text-center text-nowrap top-[75.28px] tracking-[-1px] translate-x-[-50%]">Your Gentle Journey</p>
      <Container2 />
      <Container3 />
    </div>
  );
}

function Group() {
  return (
    <div className="absolute inset-[15%_14%]" data-name="Group">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 195 91.0001">
        <g id="Group" opacity="0.3">
          <path d="M0 13.0001H195" id="Vector" stroke="var(--stroke-0, #B8BFC8)" strokeWidth="0.975" />
          <path d="M0 45.5001H195" id="Vector_2" stroke="var(--stroke-0, #B8BFC8)" strokeWidth="0.975" />
          <path d="M0 78.0001H195" id="Vector_3" stroke="var(--stroke-0, #B8BFC8)" strokeWidth="0.975" />
          <path d="M32.5 0V91" id="Vector_4" stroke="var(--stroke-0, #B8BFC8)" strokeWidth="0.975" />
          <path d="M97.5 0V91" id="Vector_5" stroke="var(--stroke-0, #B8BFC8)" strokeWidth="0.975" />
          <path d="M162.5 0V91" id="Vector_6" stroke="var(--stroke-0, #B8BFC8)" strokeWidth="0.975" />
        </g>
      </svg>
    </div>
  );
}

function Group1() {
  return (
    <div className="absolute inset-[51.5%_72.32%_41.5%_24.32%]" data-name="Group">
      <div className="absolute inset-[-7.14%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.4 10.4">
          <g id="Group">
            <path d={svgPaths.pfc7bd00} fill="var(--fill-0, #5A6B7C)" id="Vector" stroke="var(--stroke-0, white)" strokeWidth="1.3" />
            <path d={svgPaths.p36692a00} fill="var(--fill-0, white)" id="Vector_2" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function Group2() {
  return (
    <div className="absolute bottom-1/2 left-[34.4%] right-[63.2%] top-[45%]" data-name="Group">
      <div className="absolute inset-[-10%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.8 7.8">
          <g id="Group">
            <path d={svgPaths.pa8d07f2} fill="var(--fill-0, #5A6B7C)" id="Vector" stroke="var(--stroke-0, white)" strokeWidth="1.3" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function Group3() {
  return (
    <div className="absolute inset-[52.5%_53.6%_42.5%_44%]" data-name="Group">
      <div className="absolute inset-[-10%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.8 7.8">
          <g id="Group">
            <path d={svgPaths.pa8d07f2} fill="var(--fill-0, #5A6B7C)" id="Vector" stroke="var(--stroke-0, white)" strokeWidth="1.3" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function Group4() {
  return (
    <div className="absolute inset-[57.5%_44%_37.5%_53.6%]" data-name="Group">
      <div className="absolute inset-[-10%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.8 7.8">
          <g id="Group">
            <path d={svgPaths.pa8d07f2} fill="var(--fill-0, #5A6B7C)" id="Vector" stroke="var(--stroke-0, white)" strokeWidth="1.3" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function Group5() {
  return (
    <div className="absolute inset-[64%_33.92%_29%_62.72%]" data-name="Group">
      <div className="absolute inset-[-7.14%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.4 10.4">
          <g id="Group">
            <path d={svgPaths.pfc7bd00} fill="var(--fill-0, #D4B896)" id="Vector" stroke="var(--stroke-0, white)" strokeWidth="1.3" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function Group6() {
  return (
    <div className="absolute contents inset-[7%_8%_77.5%_84.8%]" data-name="Group">
      <div className="absolute inset-[7.5%_8%_77.5%_84.8%]" data-name="Vector">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19.5 19.5">
          <path d={svgPaths.p18c95e00} fill="var(--fill-0, white)" id="Vector" opacity="0.9" />
        </svg>
      </div>
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal inset-[7%_10.96%_86.85%_87.19%] leading-[normal] not-italic text-[#5a6b7c] text-[6.5px] text-center text-nowrap">N</p>
      <div className="absolute inset-[10.5%_11.12%_84%_87.92%]" data-name="Vector">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2.6 7.15">
          <path d={svgPaths.p12bb9500} fill="var(--fill-0, #5A6B7C)" id="Vector" />
        </svg>
      </div>
    </div>
  );
}

function Icon3() {
  return (
    <div className="absolute h-[130px] left-[-1px] overflow-clip top-[-1px] w-[270.833px]" data-name="Icon">
      <Group />
      <div className="absolute inset-[35%_62%_40%_21.2%]" data-name="Vector">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 45.5 32.5">
          <path d={svgPaths.p12a68100} fill="var(--fill-0, #D4E2F0)" id="Vector" opacity="0.4" />
        </svg>
      </div>
      <div className="absolute bottom-1/4 left-[62%] right-[23.6%] top-[55%]" data-name="Vector">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 39 26">
          <path d={svgPaths.p3db3ce80} fill="var(--fill-0, #D4E2F0)" id="Vector" opacity="0.4" />
        </svg>
      </div>
      <div className="absolute bottom-1/4 left-[21.2%] right-[16.4%] top-[45.5%]" data-name="Vector">
        <div className="absolute inset-[-4.24%_-0.96%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 172.251 41.6002">
            <path d={svgPaths.p132e6440} id="Vector" opacity="0.5" stroke="var(--stroke-0, #8BA4C0)" strokeLinecap="round" strokeWidth="3.25" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[47.5%_35.6%_32.5%_26%]" data-name="Vector">
        <div className="absolute inset-[-4.01%_-0.94%_-3.75%_-0.94%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 105.951 28.0166">
            <path d={svgPaths.p15115800} id="Vector" stroke="var(--stroke-0, #5A6B7C)" strokeDasharray="1.3 1.95" strokeLinecap="round" strokeWidth="1.95" />
          </svg>
        </div>
      </div>
      <Group1 />
      <Group2 />
      <Group3 />
      <Group4 />
      <Group5 />
      <Group6 />
    </div>
  );
}

function Icon4() {
  return (
    <div className="relative shrink-0 size-[8.125px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.125 8.125">
        <g id="Icon">
          <path d={svgPaths.p714c100} id="Vector" stroke="var(--stroke-0, #5A6B7C)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.677083" />
        </g>
      </svg>
    </div>
  );
}

function Text() {
  return (
    <div className="basis-0 grow h-[10.833px] min-h-px min-w-px relative shrink-0" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[10.833px] left-0 not-italic text-[#5a6b7c] text-[8.125px] top-[0.34px] w-[43.333px]">1.3 km loop</p>
      </div>
    </div>
  );
}

function Container4() {
  return (
    <div className="content-stretch flex gap-[4.063px] h-[10.833px] items-center relative shrink-0 w-full" data-name="Container">
      <Icon4 />
      <Text />
    </div>
  );
}

function Container5() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0.9)] content-stretch flex flex-col h-[18.958px] items-start left-[7.13px] pb-0 pt-[4.063px] px-[8.125px] rounded-[1.13596e+07px] shadow-[0px_0.677px_2.031px_0px_rgba(0,0,0,0.1),0px_0.677px_1.354px_-0.677px_rgba(0,0,0,0.1)] top-[7.13px] w-[71.691px]" data-name="Container">
      <Container4 />
    </div>
  );
}

function Text1() {
  return (
    <div className="absolute h-[16.25px] left-[8.13px] top-[4.06px] w-[10.833px]" data-name="Text">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[16.25px] left-0 not-italic text-[#3a3a42] text-[10.833px] text-nowrap top-[-0.68px]">🌊</p>
    </div>
  );
}

function Text2() {
  return <div className="absolute h-[13.542px] left-[24.38px] top-[5.42px] w-[72.755px]" data-name="Text" />;
}

function Container6() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0.95)] border-[0.677px] border-[rgba(168,189,216,0.3)] border-solid h-[25.729px] left-[81.11px] rounded-[1.13596e+07px] shadow-[0px_2.708px_4.063px_-0.677px_rgba(0,0,0,0.1),0px_1.354px_2.708px_-1.354px_rgba(0,0,0,0.1)] top-[95.15px] w-[106.609px]" data-name="Container">
      <Text1 />
      <Text2 />
    </div>
  );
}

function ConfirmationScreen() {
  return (
    <div className="absolute border border-[rgba(123,145,168,0.28)] border-solid h-[152px] left-[22px] overflow-clip rounded-[16.25px] shadow-[0px_6.771px_10.156px_-2.031px_rgba(0,0,0,0.1),0px_2.708px_4.063px_-2.708px_rgba(0,0,0,0.1)] top-[462px] w-[271px]" data-name="ConfirmationScreen" style={{ backgroundImage: "linear-gradient(150.713deg, rgb(212, 226, 240) 0%, rgb(232, 234, 237) 50%, rgba(168, 189, 216, 0.3) 100%), linear-gradient(90deg, rgba(255, 255, 255, 0.8) 0%, rgba(255, 255, 255, 0.8) 100%)" }}>
      <Icon3 />
      <Container5 />
      <Container6 />
    </div>
  );
}

function Heading() {
  return (
    <div className="h-[18.76px] relative shrink-0 w-[110.602px]" data-name="Heading 3">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Lora:SemiBold',sans-serif] font-semibold leading-[18.76px] left-0 text-[#5a6b7c] text-[12.06px] text-nowrap top-[-0.34px] tracking-[-1px]">Wander created</p>
      </div>
    </div>
  );
}

function Frame13() {
  return (
    <div className="bg-[#e3ceaf] h-[17px] relative rounded-[30px] shrink-0 w-[53px]">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid overflow-clip relative rounded-[inherit] size-full">
        <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[9.711px] left-[12.52px] not-italic text-[#8c662f] text-[6.798px] text-nowrap top-[4.23px]">Map view</p>
      </div>
    </div>
  );
}

function Text3() {
  return (
    <div className="basis-0 grow h-[13.4px] min-h-px min-w-px relative shrink-0" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[9.711px] left-[-1.67px] not-italic text-[#8c662f] text-[6.798px] text-nowrap top-[1.97px]">List view</p>
      </div>
    </div>
  );
}

function Button() {
  return (
    <div className="bg-white h-[25px] relative rounded-[1.12407e+07px] shrink-0 w-[111px]" data-name="Button">
      <div aria-hidden="true" className="absolute border-[#e8eaed] border-[0.67px] border-solid inset-0 pointer-events-none rounded-[1.12407e+07px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[11px] items-center justify-end px-[4.67px] py-[0.67px] relative size-full">
        <Frame13 />
        <Text3 />
      </div>
    </div>
  );
}

function Container7() {
  return (
    <div className="absolute content-stretch flex h-[25.46px] items-center justify-between left-[25px] top-[428px] w-[268px]" data-name="Container">
      <Heading />
      <Button />
    </div>
  );
}

function Icon5() {
  return (
    <div className="relative shrink-0 size-[13.705px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.7052 13.7052">
        <g clipPath="url(#clip0_1_291)" id="Icon">
          <path d={svgPaths.p788e00} id="Vector" stroke="var(--stroke-0, #D4B896)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.1421" />
          <path d={svgPaths.p1d577c0} id="Vector_2" stroke="var(--stroke-0, #D4B896)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.1421" />
        </g>
        <defs>
          <clipPath id="clip0_1_291">
            <rect fill="white" height="13.7052" width="13.7052" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Text4() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0 w-[39.509px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[19.187px] left-0 not-italic text-[#3a3a42] text-[12.335px] text-nowrap top-0">20 min</p>
      </div>
    </div>
  );
}

function Text5() {
  return (
    <div className="h-[10.964px] relative shrink-0 w-[32.239px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[10.964px] left-0 not-italic text-[#7a7a85] text-[8.223px] text-nowrap top-[0.34px]">duration</p>
      </div>
    </div>
  );
}

function Container8() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[5.482px] h-[65.785px] items-center left-0 px-0 py-[8.223px] rounded-[10.964px] top-0 w-[74.918px]" data-name="Container" style={{ backgroundImage: "linear-gradient(138.714deg, rgba(232, 213, 183, 0.2) 0%, rgba(212, 184, 150, 0.1) 100%)" }}>
      <Icon5 />
      <Text4 />
      <Text5 />
    </div>
  );
}

function Icon6() {
  return (
    <div className="relative shrink-0 size-[13.705px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.7052 13.7052">
        <g clipPath="url(#clip0_1_319)" id="Icon">
          <path d={svgPaths.p2eba70c0} id="Vector" stroke="var(--stroke-0, #8BA4C0)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.1421" />
          <path d={svgPaths.p3c6ad370} id="Vector_2" stroke="var(--stroke-0, #8BA4C0)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.1421" />
        </g>
        <defs>
          <clipPath id="clip0_1_319">
            <rect fill="white" height="13.7052" width="13.7052" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Text6() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0 w-[7.5px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[19.187px] left-0 not-italic text-[#3a3a42] text-[12.335px] text-nowrap top-0">5</p>
      </div>
    </div>
  );
}

function Text7() {
  return (
    <div className="h-[10.964px] relative shrink-0 w-[21.457px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[10.964px] left-0 not-italic text-[#7a7a85] text-[8.223px] text-nowrap top-[0.34px]">stops</p>
      </div>
    </div>
  );
}

function Container9() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[5.482px] h-[65.785px] items-center left-[83.14px] px-0 py-[8.223px] rounded-[10.964px] top-0 w-[74.923px]" data-name="Container" style={{ backgroundImage: "linear-gradient(138.716deg, rgba(168, 189, 216, 0.2) 0%, rgba(139, 164, 192, 0.1) 100%)" }}>
      <Icon6 />
      <Text6 />
      <Text7 />
    </div>
  );
}

function MdiWalking() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="mdi:walking">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g id="mdi:walking">
          <path d={svgPaths.p36827980} fill="var(--fill-0, #8BA4C0)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Text8() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0 w-[37.025px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[19.187px] left-0 not-italic text-[#3a3a42] text-[12.335px] text-nowrap top-0">1.3 km</p>
      </div>
    </div>
  );
}

function Text9() {
  return (
    <div className="h-[10.964px] relative shrink-0 w-[33.176px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[10.964px] left-0 not-italic text-[#7a7a85] text-[8.223px] text-nowrap top-[0.34px]">distance</p>
      </div>
    </div>
  );
}

function Container10() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[5.482px] h-[65.785px] items-center left-[166.29px] px-0 py-[8.223px] rounded-[10.964px] top-0 w-[74.923px]" data-name="Container" style={{ backgroundImage: "linear-gradient(138.716deg, rgba(212, 226, 240, 0.4) 0%, rgba(168, 189, 216, 0.1) 100%)" }}>
      <MdiWalking />
      <Text8 />
      <Text9 />
    </div>
  );
}

function ConfirmationScreen1() {
  return (
    <div className="h-[65.785px] relative shrink-0 w-full" data-name="ConfirmationScreen">
      <Container8 />
      <Container9 />
      <Container10 />
    </div>
  );
}

function Paragraph() {
  return (
    <div className="h-[10.964px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[10.964px] left-[120.95px] not-italic text-[#7a7a85] text-[8.223px] text-center text-nowrap top-[0.34px] translate-x-[-50%]">Your journey moods</p>
    </div>
  );
}

function Frame4() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[9.711px] not-italic relative shrink-0 text-[#8c662f] text-[6.798px] text-nowrap">Reflective</p>
    </div>
  );
}

function Frame3() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0">
      <Frame4 />
    </div>
  );
}

function Frame() {
  return (
    <div className="basis-0 content-stretch flex grow items-center justify-center min-h-px min-w-px relative shrink-0">
      <Frame3 />
    </div>
  );
}

function Frame6() {
  return (
    <div className="absolute bg-[#e3ceaf] content-stretch flex h-[22px] items-center justify-center left-[1.55px] overflow-clip pl-[2.697px] pr-0 py-[6.293px] rounded-[5px] top-[3.23px] w-[64px]">
      <Frame />
    </div>
  );
}

function Frame5() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[9.711px] not-italic relative shrink-0 text-[#8c662f] text-[6.798px] text-nowrap">Calming</p>
    </div>
  );
}

function Frame9() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0">
      <Frame5 />
    </div>
  );
}

function Frame1() {
  return (
    <div className="basis-0 content-stretch flex grow items-center justify-center min-h-px min-w-px relative shrink-0">
      <Frame9 />
    </div>
  );
}

function Frame7() {
  return (
    <div className="absolute bg-[#e3ceaf] content-stretch flex h-[22px] items-center justify-center left-[71.55px] overflow-clip pl-[2.697px] pr-0 py-[6.293px] rounded-[5px] top-[3.23px] w-[64px]">
      <Frame1 />
    </div>
  );
}

function Frame10() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[9.711px] not-italic relative shrink-0 text-[#8c662f] text-[6.798px] text-nowrap">Serene</p>
    </div>
  );
}

function Frame11() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0">
      <Frame10 />
    </div>
  );
}

function Frame2() {
  return (
    <div className="basis-0 content-stretch flex grow items-center justify-center min-h-px min-w-px relative shrink-0">
      <Frame11 />
    </div>
  );
}

function Frame8() {
  return (
    <div className="absolute bg-[#e3ceaf] content-stretch flex h-[22px] items-center justify-center left-[139.55px] overflow-clip pl-[2.697px] pr-0 py-[6.293px] rounded-[5px] top-[3.23px] w-[64px]">
      <Frame2 />
    </div>
  );
}

function Frame12() {
  return (
    <div className="absolute h-[22px] left-[206.55px] top-[3.23px] w-[24px]">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 22">
        <g id="Frame 23">
          <rect fill="var(--fill-0, #E3CEAF)" height="22" rx="5" width="24" />
          <path d={svgPaths.p17f03b40} fill="var(--fill-0, #8C662F)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Container11() {
  return (
    <div className="h-[28.781px] relative shrink-0 w-full" data-name="Container">
      <Frame6 />
      <Frame7 />
      <Frame8 />
      <Frame12 />
    </div>
  );
}

function ConfirmationScreen2() {
  return (
    <div className="content-stretch flex flex-col gap-[8.223px] h-[59.618px] items-start pb-0 pt-[11.649px] px-0 relative shrink-0 w-full" data-name="ConfirmationScreen">
      <div aria-hidden="true" className="absolute border-[#e8eaed] border-[0.685px_0px_0px] border-solid inset-0 pointer-events-none" />
      <Paragraph />
      <Container11 />
    </div>
  );
}

function Container12() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0.9)] content-stretch flex flex-col gap-[13.705px] h-[172px] items-start left-[22px] pb-0 pt-[16.446px] px-[16.446px] rounded-[16.446px] shadow-[0px_6.853px_10.279px_-2.056px_rgba(0,0,0,0.1),0px_2.741px_4.112px_-2.741px_rgba(0,0,0,0.1)] top-[228px] w-[274.104px]" data-name="Container">
      <ConfirmationScreen1 />
      <ConfirmationScreen2 />
    </div>
  );
}

function Button1() {
  return <div className="absolute h-[39.648px] left-[21px] top-[513px] w-[233.105px]" data-name="Button" />;
}

function Group7() {
  return (
    <div className="absolute inset-[8.33%_8.33%_0.77%_8.73%]" data-name="Group">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.93 16.3605">
        <g id="Group">
          <g id="Vector"></g>
          <path d={svgPaths.p2b222900} fill="var(--fill-0, white)" id="Vector_2" />
        </g>
      </svg>
    </div>
  );
}

function MingcuteAiFill() {
  return (
    <div className="overflow-clip relative shrink-0 size-[18px]" data-name="mingcute:ai-fill">
      <Group7 />
    </div>
  );
}

function Container13() {
  return (
    <div className="absolute backdrop-blur-[2px] backdrop-filter bg-gradient-to-b content-stretch flex from-[#e7d3b5] gap-[7px] h-[40px] items-center justify-center left-[21px] pb-[11.72px] pt-[11.621px] px-[17.09px] rounded-[1.14688e+07px] to-[#d6bb9a] top-[511px] w-[276px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#aa8559] border-[0.684px] border-solid inset-0 pointer-events-none rounded-[1.14688e+07px] shadow-[0px_6.836px_10.254px_-2.051px_rgba(0,0,0,0.1),0px_2.734px_4.102px_-2.734px_rgba(0,0,0,0.1)]" />
      <MingcuteAiFill />
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[16.406px] not-italic relative shrink-0 text-[10.938px] text-center text-nowrap text-white">Start Wander</p>
    </div>
  );
}

interface StartScreenProps {
  onScheduleClick: () => void;
}

export function StartScreen({ onScheduleClick }: StartScreenProps) {
  return (
    <div className="bg-transparent relative size-full" data-name="iPhone SE - 3">
      <MobileProfileScreenDesign onScheduleClick={onScheduleClick} />
      <ConfirmationScreen />
      <Container7 />
      <Container12 />
      <Button1 />
      <Container13 />
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal h-[16.085px] leading-[14px] left-[162.5px] not-italic text-[#767680] text-[11.544px] text-center top-[104.96px] translate-x-[-50%] w-[240.383px]">Your gentle journey is ready to begin right now</p>
    </div>
  );
}
