import React from "react";
import svgPaths from "./svg-schedule";
import imgFrame24 from "figma:asset/69e50d0a281f70ef9ee51f1b14495d4c8ccada8d.png";
import imgLine4 from "figma:asset/77ac73e584cfb34efe3843a53fdc05b1d7276073.png";
import imgLine5 from "figma:asset/3ddad846b3d16e7ac96fa94c3a98f7e07f51af21.png";
import imgLine6 from "figma:asset/ef9e963ad911095546507a02d5367e48a76aaf7e.png";

interface ScheduleScreenProps {
  onNavigate: (screen: string) => void;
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

function Text() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center px-0 py-px relative w-full">
        <p className="font-['Inter:Regular',sans-serif] font-normal leading-[9.711px] not-italic relative shrink-0 text-[#8c662f] text-[6.798px] text-nowrap">Map view</p>
      </div>
    </div>
  );
}

function Frame15() {
  return (
    <div className="bg-[#e3ceaf] h-[17px] relative rounded-[30px] shrink-0 w-[53px]">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid overflow-clip relative rounded-[inherit] size-full">
        <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[9.711px] left-[12.52px] not-italic text-[#8c662f] text-[6.798px] text-nowrap top-[4.23px]">List view</p>
      </div>
    </div>
  );
}

function Button() {
  return (
    <div className="bg-white h-[25px] relative rounded-[1.12407e+07px] shrink-0 w-[111px]" data-name="Button">
      <div aria-hidden="true" className="absolute border-[#e8eaed] border-[0.67px] border-solid inset-0 pointer-events-none rounded-[1.12407e+07px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[11px] items-center justify-center px-[4.67px] py-[0.67px] relative size-full">
        <Text />
        <Frame15 />
      </div>
    </div>
  );
}

function Container() {
  return (
    <div className="absolute content-stretch flex h-[25.46px] items-center justify-between left-[26px] top-[428px] w-[268px]" data-name="Container">
      <Heading />
      <Button />
    </div>
  );
}

function Icon() {
  return (
    <div className="relative shrink-0 size-[13.705px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.7052 13.7052">
        <g clipPath="url(#clip0_1_370)" id="Icon">
          <path d={svgPaths.p788e00} id="Vector" stroke="var(--stroke-0, #D4B896)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.1421" />
          <path d={svgPaths.p1d577c0} id="Vector_2" stroke="var(--stroke-0, #D4B896)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.1421" />
        </g>
        <defs>
          <clipPath id="clip0_1_370">
            <rect fill="white" height="13.7052" width="13.7052" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Text1() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0 w-[39.509px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[19.187px] left-0 not-italic text-[#3a3a42] text-[12.335px] text-nowrap top-0">20 min</p>
      </div>
    </div>
  );
}

function Text2() {
  return (
    <div className="h-[10.964px] relative shrink-0 w-[32.239px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[10.964px] left-0 not-italic text-[#7a7a85] text-[8.223px] text-nowrap top-[0.34px]">duration</p>
      </div>
    </div>
  );
}

function Container1() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[5.482px] h-[65.785px] items-center left-0 px-0 py-[8.223px] rounded-[10.964px] top-0 w-[74.918px]" data-name="Container" style={{ backgroundImage: "linear-gradient(138.714deg, rgba(232, 213, 183, 0.2) 0%, rgba(212, 184, 150, 0.1) 100%)" }}>
      <Icon />
      <Text1 />
      <Text2 />
    </div>
  );
}

function Icon1() {
  return (
    <div className="relative shrink-0 size-[13.705px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.7052 13.7052">
        <g clipPath="url(#clip0_1_360)" id="Icon">
          <path d={svgPaths.p2eba70c0} id="Vector" stroke="var(--stroke-0, #8BA4C0)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.1421" />
          <path d={svgPaths.p3c6ad370} id="Vector_2" stroke="var(--stroke-0, #8BA4C0)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.1421" />
        </g>
        <defs>
          <clipPath id="clip0_1_360">
            <rect fill="white" height="13.7052" width="13.7052" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Text3() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0 w-[7.5px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[19.187px] left-0 not-italic text-[#3a3a42] text-[12.335px] text-nowrap top-0">5</p>
      </div>
    </div>
  );
}

function Text4() {
  return (
    <div className="h-[10.964px] relative shrink-0 w-[21.457px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[10.964px] left-0 not-italic text-[#7a7a85] text-[8.223px] text-nowrap top-[0.34px]">stops</p>
      </div>
    </div>
  );
}

function Container2() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[5.482px] h-[65.785px] items-center left-[83.14px] px-0 py-[8.223px] rounded-[10.964px] top-0 w-[74.923px]" data-name="Container" style={{ backgroundImage: "linear-gradient(138.716deg, rgba(168, 189, 216, 0.2) 0%, rgba(139, 164, 192, 0.1) 100%)" }}>
      <Icon1 />
      <Text3 />
      <Text4 />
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

function Text5() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0 w-[37.025px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[19.187px] left-0 not-italic text-[#3a3a42] text-[12.335px] text-nowrap top-0">1.3 km</p>
      </div>
    </div>
  );
}

function Text6() {
  return (
    <div className="h-[10.964px] relative shrink-0 w-[33.176px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[10.964px] left-0 not-italic text-[#7a7a85] text-[8.223px] text-nowrap top-[0.34px]">distance</p>
      </div>
    </div>
  );
}

function Container3() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[5.482px] h-[65.785px] items-center left-[166.29px] px-0 py-[8.223px] rounded-[10.964px] top-0 w-[74.923px]" data-name="Container" style={{ backgroundImage: "linear-gradient(138.716deg, rgba(212, 226, 240, 0.4) 0%, rgba(168, 189, 216, 0.1) 100%)" }}>
      <MdiWalking />
      <Text5 />
      <Text6 />
    </div>
  );
}

function ConfirmationScreen() {
  return (
    <div className="h-[65.785px] relative shrink-0 w-full" data-name="ConfirmationScreen">
      <Container1 />
      <Container2 />
      <Container3 />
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

function Frame14() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0">
      <Frame5 />
    </div>
  );
}

function Frame1() {
  return (
    <div className="basis-0 content-stretch flex grow items-center justify-center min-h-px min-w-px relative shrink-0">
      <Frame14 />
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

function Frame16() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[9.711px] not-italic relative shrink-0 text-[#8c662f] text-[6.798px] text-nowrap">Serene</p>
    </div>
  );
}

function Frame17() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0">
      <Frame16 />
    </div>
  );
}

function Frame2() {
  return (
    <div className="basis-0 content-stretch flex grow items-center justify-center min-h-px min-w-px relative shrink-0">
      <Frame17 />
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

function Frame18() {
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

function Container4() {
  return (
    <div className="h-[28.781px] relative shrink-0 w-full" data-name="Container">
      <Frame6 />
      <Frame7 />
      <Frame8 />
      <Frame18 />
    </div>
  );
}

function ConfirmationScreen1() {
  return (
    <div className="content-stretch flex flex-col gap-[8.223px] h-[59.618px] items-start pb-0 pt-[11.649px] px-0 relative shrink-0 w-full" data-name="ConfirmationScreen">
      <div aria-hidden="true" className="absolute border-[#e8eaed] border-[0.685px_0px_0px] border-solid inset-0 pointer-events-none" />
      <Paragraph />
      <Container4 />
    </div>
  );
}

function Container5() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0.9)] content-stretch flex flex-col gap-[13.705px] h-[172px] items-start left-[23px] pb-0 pt-[16.446px] px-[16.446px] rounded-[16.446px] shadow-[0px_6.853px_10.279px_-2.056px_rgba(0,0,0,0.1),0px_2.741px_4.112px_-2.741px_rgba(0,0,0,0.1)] top-[228px] w-[274.104px]" data-name="Container">
      <ConfirmationScreen />
      <ConfirmationScreen1 />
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

function Container6() {
  return (
    <div className="absolute bg-gradient-to-b content-stretch flex from-[rgba(145,169,197,0.9)] items-center justify-center left-1/2 p-px rounded-[1.67772e+07px] size-[56px] to-[#72879f] top-[13px] translate-x-[-50%]" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[rgba(104,125,148,0.6)] border-solid inset-0 pointer-events-none rounded-[1.67772e+07px]" />
      <Icon2 />
    </div>
  );
}

function MobileProfileScreenDesign() {
  return (
    <div className="absolute h-[568px] left-0 top-0 w-[320px]" data-name="Mobile Profile Screen Design" style={{ backgroundImage: "linear-gradient(rgb(250, 248, 245) 0%, rgb(245, 243, 240) 50%, rgb(212, 226, 240) 100%), linear-gradient(90deg, rgb(250, 248, 245) 0%, rgb(250, 248, 245) 100%)" }}>
      <Container />
      <Container5 />
      <p className="absolute font-['Lora:Medium',sans-serif] font-medium leading-[21px] left-[calc(50%-2px)] text-[20px] text-[rgba(36,36,70,0.69)] text-center text-nowrap top-[80px] tracking-[-1px] translate-x-[-50%]">Your Gentle Journey</p>
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal h-[16.085px] leading-[14px] left-[calc(50%+0.19px)] not-italic text-[#767680] text-[11.544px] text-center top-[105.96px] translate-x-[-50%] w-[240.383px]">Your gentle journey is ready to begin right now</p>
      <Container6 />
    </div>
  );
}

function Container7({ onBackClick }: { onBackClick?: () => void }) {
  return (
    <div className="absolute content-stretch flex flex-col h-[49px] items-center justify-center left-[12px] px-0 py-[8.223px] rounded-[10.964px] top-[8px] w-[72px] cursor-pointer" onClick={onBackClick} data-name="Container">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[16.406px] not-italic relative shrink-0 text-[#9fb4cd] text-[10.938px] text-center text-nowrap">Start Now</p>
    </div>
  );
}

function Icon3() {
  return (
    <div className="relative shrink-0 size-[15.705px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15.7052 15.7052">
        <g clipPath="url(#clip0_1_374)" id="Icon">
          <path d="M5.23509 1.3082V3.92573" id="Vector" stroke="var(--stroke-0, #FEFEFE)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.30877" />
          <path d="M10.4701 1.3082V3.92573" id="Vector_2" stroke="var(--stroke-0, #FEFEFE)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.30877" />
          <path d={svgPaths.p3f1efc00} id="Vector_3" stroke="var(--stroke-0, #FEFEFE)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.30877" />
          <path d="M1.96317 6.54378H13.7421" id="Vector_4" stroke="var(--stroke-0, #FEFEFE)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.30877" />
        </g>
        <defs>
          <clipPath id="clip0_1_374">
            <rect fill="white" height="15.7052" width="15.7052" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Frame29() {
  return (
    <div className="relative shrink-0">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[5px] items-center relative">
        <Icon3 />
        <p className="font-['Inter:Regular',sans-serif] font-normal leading-[16.406px] not-italic relative shrink-0 text-[#fefefe] text-[10.938px] text-center text-nowrap">6/08/2025</p>
      </div>
    </div>
  );
}

function Frame30() {
  return <div className="bg-white rounded-[40px] shrink-0 size-[4px]" />;
}

function Container8() {
  return (
    <div className="absolute content-stretch flex gap-[5.482px] h-[49px] items-center justify-center left-[101px] px-px py-[9.223px] rounded-[10.964px] top-[8px] w-[155px]" data-name="Container" style={{ backgroundImage: "linear-gradient(162.457deg, rgba(168, 189, 216, 0.9) 0%, rgba(139, 164, 192, 0.9) 100%)" }}>
      <div aria-hidden="true" className="absolute border border-[rgba(104,125,148,0.6)] border-solid inset-0 pointer-events-none rounded-[10.964px]" />
      <Frame29 />
      <Frame30 />
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[16.406px] not-italic relative shrink-0 text-[#fefefe] text-[10.938px] text-center text-nowrap">8:00 AM</p>
    </div>
  );
}

function Container9({ onBackClick }: { onBackClick: () => void }) {
  return (
    <div className="absolute bg-[rgba(255,255,255,0.9)] h-[66px] left-[24px] rounded-[16.446px] shadow-[0px_6.853px_10.279px_-2.056px_rgba(0,0,0,0.1),0px_2.741px_4.112px_-2.741px_rgba(0,0,0,0.1)] top-[152px] w-[274px]" data-name="Container">
      <Container7 onBackClick={onBackClick} />
      <Container8 />
    </div>
  );
}

function LocationOn() {
  return (
    <div className="absolute left-[-0.11px] size-[13.98px] top-[0.89px]" data-name="location_on">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.9805 13.9805">
        <g id="location_on">
          <path d={svgPaths.p3fbe7980} fill="var(--fill-0, #DEC6A6)" id="icon" />
        </g>
      </svg>
    </div>
  );
}

function Icon4() {
  return (
    <div className="h-[13.517px] overflow-clip relative shrink-0 w-full" data-name="Icon">
      <LocationOn />
    </div>
  );
}

function Container10() {
  return (
    <div className="bg-[rgba(232,213,183,0.3)] relative rounded-[10.813px] shrink-0 size-[29.737px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-0 pt-[8.11px] px-[8.11px] relative size-full">
        <Icon4 />
      </div>
    </div>
  );
}

function Heading1() {
  return (
    <div className="h-[16.22px] relative shrink-0 w-full" data-name="Heading 4">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[16.22px] left-[0.22px] not-italic text-[#3a3a42] text-[10.813px] text-nowrap top-[-0.46px]">Generated route</p>
    </div>
  );
}

function Paragraph1() {
  return (
    <div className="h-[13.517px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[13.517px] left-[0.22px] not-italic text-[#7a7a85] text-[9.462px] text-nowrap top-[0.56px]">Adjust the time that feels right</p>
    </div>
  );
}

function Container11() {
  return (
    <div className="h-[29.737px] relative shrink-0 w-[134.084px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Heading1 />
        <Paragraph1 />
      </div>
    </div>
  );
}

function AiChatScreen() {
  return (
    <div className="absolute content-stretch flex gap-[8.11px] h-[30px] items-center left-[16px] top-[16px] w-[183px]" data-name="AIChatScreen">
      <Container10 />
      <Container11 />
    </div>
  );
}

function Frame19() {
  return (
    <div className="absolute border border-[rgba(79,52,14,0.18)] border-solid h-[25px] left-[24px] overflow-clip rounded-[5px] top-[60px] w-[54px]">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[13.892px] left-[22px] not-italic text-[#8d806e] text-[9.724px] text-nowrap top-[6px] tracking-[-0.5834px]">home</p>
    </div>
  );
}

function Frame12() {
  return (
    <div className="absolute border border-[rgba(79,52,14,0.18)] border-solid h-[25px] left-[22px] overflow-clip rounded-[5px] top-[368px] w-[54px]">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[13.892px] left-[22px] not-italic text-[#8d806e] text-[9.724px] text-nowrap top-[6px] tracking-[-0.5834px]">home</p>
      <div className="absolute inset-[calc(42.82%-1px)_calc(68.88%-1px)_calc(23.85%-1px)_calc(13.97%-1px)]" data-name="Vector">
        <div className="absolute inset-[-7.41%_-6.67%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.4946 9.5686">
            <path d={svgPaths.p3baf1200} id="Vector" stroke="var(--stroke-0, #8D806E)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.23466" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[calc(28%-1px)_calc(66.02%-1px)_calc(52.25%-1px)_calc(11.11%-1px)]" data-name="Vector">
        <div className="absolute inset-[-12.5%_-5%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.5813 6.17331">
            <path d={svgPaths.p367cf828} id="Vector" stroke="var(--stroke-0, #8D806E)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.23466" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[calc(53.93%-1px)_calc(74.6%-1px)_calc(23.85%-1px)_calc(19.68%-1px)]" data-name="Vector">
        <div className="absolute inset-[-11.11%_-20%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4.3213 6.79062">
            <path d={svgPaths.p1daa8380} id="Vector" stroke="var(--stroke-0, #8D806E)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.23466" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Group() {
  return (
    <div className="absolute inset-[15.68%_85.89%_81.46%_9.79%]" data-name="Group">
      <div className="absolute inset-[-5.13%_-5%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.5813 13.273">
          <g id="Group">
            <path d="M2.16061 12.6552H11.4205" id="Vector" stroke="var(--stroke-0, #8D806E)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.23466" />
            <path d={svgPaths.p23b62580} id="Vector_2" stroke="var(--stroke-0, #8D806E)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.23466" />
            <path d={svgPaths.p367cf828} id="Vector_3" stroke="var(--stroke-0, #8D806E)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.23466" />
            <path d={svgPaths.p100403c0} id="Vector_4" stroke="var(--stroke-0, #8D806E)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.23466" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function Frame9() {
  return (
    <div className="absolute left-[10px] rounded-[5px] size-[33px] top-[7px]">
      <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none rounded-[5px] size-full" src={imgFrame24} />
    </div>
  );
}

function Frame10() {
  return (
    <div className="absolute bg-[#e3dacd] content-stretch flex items-center justify-center left-[187px] px-[10px] py-px rounded-[5px] top-[7px]">
      <div aria-hidden="true" className="absolute border border-[#ccc7c0] border-solid inset-0 pointer-events-none rounded-[5px]" />
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[13.892px] not-italic relative shrink-0 text-[#8d806e] text-[8px] text-nowrap tracking-[-0.48px]">details</p>
    </div>
  );
}

function Frame20() {
  return (
    <div className="absolute border border-[rgba(79,52,14,0.18)] border-solid h-[50px] left-[24px] overflow-clip rounded-[10px] top-[104px] w-[244px]">
      <Frame9 />
      <Frame10 />
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[16.22px] left-[48px] not-italic text-[#3a3a42] text-[10.813px] text-nowrap top-[6px]">Generated route</p>
    </div>
  );
}

function Frame21() {
  return (
    <div className="absolute left-[10px] rounded-[5px] size-[33px] top-[7px]">
      <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none rounded-[5px] size-full" src={imgFrame24} />
    </div>
  );
}

function Frame22() {
  return (
    <div className="absolute bg-[#e3dacd] content-stretch flex items-center justify-center left-[187px] px-[10px] py-px rounded-[5px] top-[7px]">
      <div aria-hidden="true" className="absolute border border-[#ccc7c0] border-solid inset-0 pointer-events-none rounded-[5px]" />
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[13.892px] not-italic relative shrink-0 text-[#8d806e] text-[8px] text-nowrap tracking-[-0.48px]">details</p>
    </div>
  );
}

function Frame23() {
  return (
    <div className="absolute border border-[rgba(79,52,14,0.18)] border-solid h-[50px] left-[24px] overflow-clip rounded-[10px] top-[168px] w-[244px]">
      <Frame21 />
      <Frame22 />
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[16.22px] left-[48px] not-italic text-[#3a3a42] text-[10.813px] text-nowrap top-[5px]">Generated route</p>
    </div>
  );
}

function Frame24() {
  return (
    <div className="absolute left-[10px] rounded-[5px] size-[33px] top-[7px]">
      <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none rounded-[5px] size-full" src={imgFrame24} />
    </div>
  );
}

function Frame25() {
  return (
    <div className="absolute bg-[#e3dacd] content-stretch flex items-center justify-center left-[187px] px-[10px] py-px rounded-[5px] top-[7px]">
      <div aria-hidden="true" className="absolute border border-[#ccc7c0] border-solid inset-0 pointer-events-none rounded-[5px]" />
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[13.892px] not-italic relative shrink-0 text-[#8d806e] text-[8px] text-nowrap tracking-[-0.48px]">details</p>
    </div>
  );
}

function Frame26() {
  return (
    <div className="absolute border border-[rgba(79,52,14,0.18)] border-solid h-[50px] left-[24px] overflow-clip rounded-[10px] top-[238px] w-[244px]">
      <Frame24 />
      <Frame25 />
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[16.22px] left-[48px] not-italic text-[#3a3a42] text-[10.813px] text-nowrap top-[5px]">Generated route</p>
    </div>
  );
}

function Frame27() {
  return (
    <div className="absolute left-[10px] rounded-[5px] size-[33px] top-[7px]">
      <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none rounded-[5px] size-full" src={imgFrame24} />
    </div>
  );
}

function Frame28() {
  return (
    <div className="absolute bg-[#e3dacd] content-stretch flex items-center justify-center left-[176px] px-[10px] py-px rounded-[5px] top-[7px]">
      <div aria-hidden="true" className="absolute border border-[#ccc7c0] border-solid inset-0 pointer-events-none rounded-[5px]" />
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[13.892px] not-italic relative shrink-0 text-[#8d806e] text-[8px] text-nowrap tracking-[-0.48px]">details</p>
    </div>
  );
}

function Frame11() {
  return (
    <div className="absolute border border-[rgba(79,52,14,0.18)] border-solid h-[50px] left-[24px] overflow-clip rounded-[10px] top-[302px] w-[226px]">
      <Frame27 />
      <Frame28 />
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[16.22px] left-[48px] not-italic text-[#3a3a42] text-[10.813px] text-nowrap top-[6px]">Generated route</p>
    </div>
  );
}

function Frame13() {
  return (
    <div className="absolute left-[239px] size-[28.524px] top-[17px]">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 28.5237 28.5237">
        <g id="Frame 28">
          <rect fill="var(--fill-0, #CECECE)" height="28.5237" rx="14.2618" width="28.5237" />
          <path d={svgPaths.pd9c8900} id="Icon" stroke="var(--stroke-0, #636262)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.06147" />
        </g>
      </svg>
    </div>
  );
}

function Group1() {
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
      <Group1 />
    </div>
  );
}

function Container12() {
  return (
    <div className="absolute backdrop-blur-[2px] backdrop-filter bg-gradient-to-b content-stretch flex from-[#e7d3b5] gap-[7px] h-[40px] items-center justify-center left-[7px] pb-[11.72px] pt-[11.621px] px-[17.09px] rounded-[1.14688e+07px] to-[#d6bb9a] top-[47px] w-[276px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#aa8559] border-[0.684px] border-solid inset-0 pointer-events-none rounded-[1.14688e+07px] shadow-[0px_6.836px_10.254px_-2.051px_rgba(0,0,0,0.1),0px_2.734px_4.102px_-2.734px_rgba(0,0,0,0.1)]" />
      <MingcuteAiFill />
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[16.406px] not-italic relative shrink-0 text-[10.938px] text-center text-nowrap text-white">Schedule Wander</p>
    </div>
  );
}

function Card() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0.9)] h-[421px] left-[17px] rounded-[16.22px] shadow-[0px_2.703px_4.055px_-0.676px_rgba(0,0,0,0.1),0px_1.352px_2.703px_-1.352px_rgba(0,0,0,0.1)] top-[464px] w-[286px]" data-name="Card">
      <AiChatScreen />
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[13.892px] left-[38px] not-italic text-[#7a7a85] text-[8px] text-nowrap top-[87px]">0.4 km</p>
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[13.892px] left-[38px] not-italic text-[#7a7a85] text-[8px] text-nowrap top-[354px]">0.4 km</p>
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[13.892px] left-[38px] not-italic text-[#7a7a85] text-[8px] text-nowrap top-[290px]">0.4 km</p>
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[13.892px] left-[38px] not-italic text-[#7a7a85] text-[8px] text-nowrap top-[221px]">0.4 km</p>
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[13.892px] left-[38px] not-italic text-[#7a7a85] text-[8px] text-nowrap top-[155px]">0.4 km</p>
      <Frame19 />
      <Frame12 />
      <Group />
      <Frame20 />
      <Frame23 />
      <Frame26 />
      <Frame11 />
      <Frame13 />
      <div className="absolute flex h-[19px] items-center justify-center left-[31px] top-[85px] w-0" style={{ "--transform-inner-width": "0", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="flex-none rotate-[90deg]">
          <div className="h-0 relative w-[19px]">
            <div className="absolute inset-[-0.87px_0_0_0]">
              <img alt="" className="block max-w-none size-full" height="0.874" src={imgLine4} width="19" />
            </div>
          </div>
        </div>
      </div>
      <div className="absolute flex h-[14px] items-center justify-center left-[31px] top-[155px] w-0" style={{ "--transform-inner-width": "0", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="flex-none rotate-[90deg]">
          <div className="h-0 relative w-[14px]">
            <div className="absolute inset-[-0.87px_0_0_0]">
              <img alt="" className="block max-w-none size-full" height="0.874" src={imgLine5} width="14" />
            </div>
          </div>
        </div>
      </div>
      <div className="absolute flex h-[20px] items-center justify-center left-[31px] top-[218px] w-0" style={{ "--transform-inner-width": "0", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="flex-none rotate-[90deg]">
          <div className="h-0 relative w-[20px]">
            <div className="absolute inset-[-0.87px_0_0_0]">
              <img alt="" className="block max-w-none size-full" height="0.874" src={imgLine6} width="20" />
            </div>
          </div>
        </div>
      </div>
      <div className="absolute flex h-[20px] items-center justify-center left-[31px] top-[288px] w-0" style={{ "--transform-inner-width": "0", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="flex-none rotate-[90deg]">
          <div className="h-0 relative w-[20px]">
            <div className="absolute inset-[-0.87px_0_0_0]">
              <img alt="" className="block max-w-none size-full" height="0.874" src={imgLine6} width="20" />
            </div>
          </div>
        </div>
      </div>
      <Container12 />
    </div>
  );
}

export function ScheduleScreen({ onNavigate }: ScheduleScreenProps) {
  return (
    <div className="bg-white relative size-full" data-name="iPhone SE - 4">
      <MobileProfileScreenDesign />
      <Container9 onBackClick={() => onNavigate('home')} />
      <Card />
    </div>
  );
}
