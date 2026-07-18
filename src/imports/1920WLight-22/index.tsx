import svgPaths from "./svg-worynkdyay";
import imgDirtyCoinsVietnameseStreetwearBrand from "./972f8e66236e5cc518470462fe2a3f89875bcdad.png";
import imgAoSMiDirtyCoinsBluestarCheckShirt from "./aa9d36e6feb00db24fa4ec57578591c6e68ec0c9.png";
import imgAoSMiBaseballBlackStriped from "./3a9cc0c3941d57c5e0230387e28575997488bbe1.png";
import imgAoSMiBaseballWhiteStriped from "./de73421b438dc99a31f8d3986dca2cb1215a4378.png";
import imgAoSMi from "./9de65115d2ad5fa9c1bfad26102ec7d61dd12f0d.png";
import imgAoSMiLettersMonogramDenimJerseyShirt from "./0cab82f7557f225811a9e1f08e4e832c54895698.png";
import imgBCongThng from "./7f064b4d7601fa3a16b6761434752f00b49707a6.png";
import imgBannerWeeb05Png from "./c4c30ee9307e341f6644a9fede16e985f8e9ddca.png";

function Span() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="span">
      <a className="[word-break:break-word] flex flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[0px] text-black tracking-[0.196px] uppercase whitespace-nowrap" href="https://dirtycoins.vn/collections/shop" target="_blank">
        <p className="cursor-pointer leading-[80px] text-[14px]">Shop</p>
      </a>
    </div>
  );
}

function LiMenuItemMega() {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0" data-name="li.menu-item--mega">
      <div className="content-stretch flex items-center relative shrink-0" data-name="Component 1">
        <Span />
      </div>
    </div>
  );
}

function Span1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="span">
      <a className="[word-break:break-word] flex flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[0px] text-black tracking-[0.196px] uppercase whitespace-nowrap" href="https://dirtycoins.vn/collections/shop" target="_blank">
        <p className="cursor-pointer leading-[80px] text-[14px]">The Rolling Stones</p>
      </a>
    </div>
  );
}

function LiMenuItemDropdown() {
  return (
    <div className="content-stretch flex items-start justify-center relative self-stretch shrink-0" data-name="li.menu-item--dropdown">
      <div className="content-stretch flex h-full items-center relative shrink-0" data-name="Component 1">
        <Span1 />
      </div>
    </div>
  );
}

function Span2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="span">
      <a className="[word-break:break-word] flex flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[0px] text-black tracking-[0.196px] uppercase whitespace-nowrap" href="https://dirtycoins.vn/collections/shop" target="_blank">
        <p className="cursor-pointer leading-[80px] text-[14px]">Collections</p>
      </a>
    </div>
  );
}

function LiMenuItemMega1() {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0" data-name="li.menu-item--mega">
      <div className="content-stretch flex items-center relative shrink-0" data-name="Component 1">
        <Span2 />
      </div>
    </div>
  );
}

function UlMenuListTop() {
  return (
    <div className="content-stretch flex gap-[30px] h-[80px] items-start relative shrink-0 w-full" data-name="ul.menu-list--top">
      <LiMenuItemMega />
      <LiMenuItemDropdown />
      <LiMenuItemMega1 />
    </div>
  );
}

function NavMainNavMenu() {
  return (
    <div className="content-stretch flex flex-col items-start min-w-[785px] relative shrink-0 w-[785px]" data-name="nav.main-nav-menu">
      <UlMenuListTop />
    </div>
  );
}

function DivMainHeaderLeft() {
  return (
    <div className="content-stretch flex flex-col items-start max-w-[785px] relative shrink-0" data-name="div.main-header--left">
      <NavMainNavMenu />
    </div>
  );
}

function DirtyCoinsVietnameseStreetwearBrand() {
  return (
    <div className="aspect-[250/39.060001373291016] relative shrink-0 w-full" data-name="DirtyCoins | VIETNAMESE STREETWEAR BRAND">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute h-full left-[0.61%] max-w-none top-0 w-[98.78%]" src={imgDirtyCoinsVietnameseStreetwearBrand} />
      </div>
    </div>
  );
}

function A() {
  return (
    <div className="content-stretch flex flex-col items-start justify-center relative shrink-0 w-full" data-name="a">
      <DirtyCoinsVietnameseStreetwearBrand />
    </div>
  );
}

function DivMainHeaderLogo() {
  return (
    <div className="content-stretch flex flex-col items-start justify-center py-[22px] relative shrink-0 w-[250px]" data-name="div.main-header--logo">
      <A />
    </div>
  );
}

function DivMainHeaderMid() {
  return (
    <div className="content-stretch flex flex-col items-start max-w-[250px] relative shrink-0" data-name="div.main-header--mid">
      <DivMainHeaderLogo />
    </div>
  );
}

function Span3() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="span">
      <a className="[word-break:break-word] flex flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[0px] text-black tracking-[0.196px] uppercase whitespace-nowrap" href="https://dirtycoins.vn/collections/shop" target="_blank">
        <p className="cursor-pointer leading-[80px] text-[14px]">News</p>
      </a>
    </div>
  );
}

function LiMenuItemDropdown1() {
  return (
    <div className="content-stretch flex items-start justify-center relative self-stretch shrink-0" data-name="li.menu-item--dropdown">
      <div className="content-stretch flex h-full items-center relative shrink-0" data-name="Component 1">
        <Span3 />
      </div>
    </div>
  );
}

function Span4() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="span">
      <a className="[word-break:break-word] flex flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[0px] text-black tracking-[0.196px] uppercase whitespace-nowrap" href="https://dirtycoins.vn/collections/shop" target="_blank">
        <p className="cursor-pointer leading-[80px] text-[14px]">Contact</p>
      </a>
    </div>
  );
}

function LiMenuItemDropdown2() {
  return (
    <div className="content-stretch flex items-start justify-center relative self-stretch shrink-0" data-name="li.menu-item--dropdown">
      <div className="content-stretch flex h-full items-center relative shrink-0" data-name="Component 1">
        <Span4 />
      </div>
    </div>
  );
}

function Span5() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="span">
      <a className="[word-break:break-word] flex flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[0px] text-black tracking-[0.196px] uppercase whitespace-nowrap" href="https://dirtycoins.vn/collections/shop" target="_blank">
        <p className="cursor-pointer leading-[80px] text-[14px]">About us</p>
      </a>
    </div>
  );
}

function LiMenuItemDropdown3() {
  return (
    <div className="content-stretch flex items-start justify-center relative self-stretch shrink-0" data-name="li.menu-item--dropdown">
      <div className="content-stretch flex h-full items-center relative shrink-0" data-name="Component 1">
        <Span5 />
      </div>
    </div>
  );
}

function UlMenuListTop1() {
  return (
    <div className="content-stretch flex gap-[30px] h-[80px] items-start relative shrink-0 w-full" data-name="ul.menu-list--top">
      <LiMenuItemDropdown1 />
      <LiMenuItemDropdown2 />
      <LiMenuItemDropdown3 />
    </div>
  );
}

function NavMainNavMenu1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[252px]" data-name="nav.main-nav-menu">
      <UlMenuListTop1 />
    </div>
  );
}

function DivMainHeaderMenu() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="div.main-header--menu">
      <NavMainNavMenu1 />
    </div>
  );
}

function SpanIcon() {
  return (
    <div className="content-stretch flex items-start relative shrink-0" data-name="span.icon">
      <div className="overflow-clip relative shrink-0 size-[18px]" data-name="Component 2">
        <div className="absolute inset-[8.33%_7.23%_5.33%_8.33%]" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15.1985 15.5413">
            <path clipRule="evenodd" d={svgPaths.p39024800} fill="var(--fill-0, black)" fillRule="evenodd" id="Vector" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function A1() {
  return (
    <a className="content-stretch cursor-pointer flex items-center justify-center py-[11px] relative shrink-0 w-[40px]" href="https://dirtycoins.vn/collections/shirts" target="_blank" data-name="a">
      <SpanIcon />
    </a>
  );
}

function DivMainHeaderIcon() {
  return (
    <div className="relative shrink-0" data-name="div.main-header--icon">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <A1 />
      </div>
    </div>
  );
}

function SpanIcon1() {
  return (
    <div className="content-stretch flex items-start relative shrink-0" data-name="span.icon">
      <div className="overflow-clip relative shrink-0 size-[18px]" data-name="Component 2">
        <div className="absolute bottom-1/2 left-[29.17%] right-[29.17%] top-[8.33%]" data-name="Vector">
          <div className="absolute inset-[-6.67%]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.5 8.5">
              <path d={svgPaths.p2e200500} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </div>
        <div className="absolute inset-[62.5%_14.21%_8.33%_14.21%]" data-name="Vector">
          <div className="absolute inset-[-9.52%_-3.88%]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.885 6.25">
              <path d={svgPaths.p2c5d3500} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function A2() {
  return (
    <a className="content-stretch cursor-pointer flex items-center justify-center py-[11px] relative shrink-0 w-[40px]" href="https://dirtycoins.vn/account/login" target="_blank" data-name="a">
      <SpanIcon1 />
    </a>
  );
}

function DivMainHeaderIcon1() {
  return (
    <div className="relative shrink-0" data-name="div.main-header--icon">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <A2 />
      </div>
    </div>
  );
}

function SpanIcon2() {
  return (
    <div className="content-stretch flex items-start relative shrink-0" data-name="span.icon">
      <div className="overflow-clip relative shrink-0 size-[18px]" data-name="Component 2">
        <div className="absolute inset-[11.11%_32.81%_72.03%_33.41%]" data-name="Vector">
          <div className="absolute inset-[-16.48%_-8.22%]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.08123 4.03406">
              <path d={svgPaths.pccd8c80} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </div>
        <div className="absolute inset-[27.78%_16.67%_5.56%_16.67%]" data-name="Vector">
          <div className="absolute inset-[-4.17%]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13 13">
              <path d={svgPaths.p80e9100} id="Vector" stroke="var(--stroke-0, black)" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function SpanCount() {
  return (
    <div className="absolute bg-black content-stretch flex items-center justify-center pb-px right-[3px] rounded-[100px] size-[16px] top-[4px]" data-name="span.count">
      <div className="[word-break:break-word] flex flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[0px] text-center text-white whitespace-nowrap" role="link" tabIndex="0">
        <p className="cursor-pointer leading-[18px] text-[12px]">0</p>
      </div>
    </div>
  );
}

function A3() {
  return (
    <a className="content-stretch cursor-pointer flex items-center justify-center py-[11px] relative shrink-0 w-[40px]" href="https://dirtycoins.vn/collections/shirts" target="_blank" data-name="a">
      <SpanIcon2 />
      <SpanCount />
    </a>
  );
}

function DivMainHeaderIcon2() {
  return (
    <div className="relative shrink-0" data-name="div.main-header--icon">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <A3 />
      </div>
    </div>
  );
}

function DivMainHeaderActionList() {
  return (
    <div className="bg-[rgba(0,0,0,0.1)] content-stretch flex items-center px-[29px] py-px relative rounded-[9990px] shrink-0" data-name="div.main-header--action-list">
      <div aria-hidden className="absolute border border-black border-solid inset-0 pointer-events-none rounded-[9990px]" />
      <DivMainHeaderIcon />
      <DivMainHeaderIcon1 />
      <DivMainHeaderIcon2 />
    </div>
  );
}

function DivMainHeaderRight() {
  return (
    <div className="content-stretch flex gap-[16px] items-center justify-end max-w-[785px] pl-[340.28px] relative shrink-0" data-name="div.main-header--right">
      <DivMainHeaderMenu />
      <DivMainHeaderActionList />
    </div>
  );
}

function DivMainHeaderGrid() {
  return (
    <div className="relative shrink-0 w-full" data-name="div.main-header--grid">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-between relative size-full">
        <DivMainHeaderLeft />
        <DivMainHeaderMid />
        <DivMainHeaderRight />
      </div>
    </div>
  );
}

function HeaderMainHeader() {
  return (
    <div className="bg-white max-w-[1920px] min-h-[83.0625px] relative shrink-0 w-full" data-name="header.main-header">
      <div aria-hidden className="absolute border-[#231f20] border-b border-solid inset-0 pointer-events-none" />
      <div className="content-stretch flex flex-col items-start max-w-[inherit] min-h-[inherit] pb-px px-[40px] relative size-full">
        <DivMainHeaderGrid />
      </div>
    </div>
  );
}

function A4() {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0" data-name="a">
      <a className="[word-break:break-word] flex flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#71706c] text-[0px] whitespace-nowrap" href="https://dirtycoins.vn/" target="_blank">
        <p className="cursor-pointer leading-[19.5px] text-[13px]">Trang chủ</p>
      </a>
    </div>
  );
}

function Li() {
  return (
    <div className="content-stretch flex h-[20px] items-start relative shrink-0" data-name="li">
      <A4 />
    </div>
  );
}

function BeforeCssTransform() {
  return (
    <div className="content-stretch flex flex-col h-[19.5px] items-start justify-center pb-[4.547px] pt-[4.55px] relative shrink-0" data-name="::before:css-transform">
      <div className="flex h-[10.403px] items-center justify-center relative shrink-0 w-[7.702px]">
        <div className="flex-none rotate-35">
          <div className="bg-[#c1c1c1] h-[12px] relative w-px" data-name="::before" />
        </div>
      </div>
    </div>
  );
}

function A5() {
  return (
    <div className="relative self-stretch shrink-0 w-[33.75px]" data-name="a">
      <a className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] left-0 text-[#71706c] text-[0px] top-[9px] w-[34.102px]" href="https://dirtycoins.vn/collections/shop" target="_blank">
        <p className="cursor-pointer leading-[19.5px] text-[13px]">Shop</p>
      </a>
    </div>
  );
}

function Li1() {
  return (
    <div className="content-stretch flex gap-[1.641px] items-start pl-[1.657px] relative shrink-0" data-name="li">
      <BeforeCssTransform />
      <A5 />
    </div>
  );
}

function BeforeCssTransform1() {
  return (
    <div className="content-stretch flex flex-col h-[19.5px] items-start justify-center pb-[4.547px] pt-[4.55px] relative shrink-0" data-name="::before:css-transform">
      <div className="flex h-[10.403px] items-center justify-center relative shrink-0 w-[7.702px]">
        <div className="flex-none rotate-35">
          <div className="bg-[#c1c1c1] h-[12px] relative w-px" data-name="::before" />
        </div>
      </div>
    </div>
  );
}

function A6() {
  return (
    <div className="relative self-stretch shrink-0 w-[30.06px]" data-name="a">
      <a className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] left-0 text-[#71706c] text-[0px] top-[9px] w-[31.159px]" href="https://dirtycoins.vn/collections/tops" target="_blank">
        <p className="cursor-pointer leading-[19.5px] text-[13px]">Tops</p>
      </a>
    </div>
  );
}

function Li2() {
  return (
    <div className="content-stretch flex gap-[1.641px] items-start pl-[1.657px] relative shrink-0" data-name="li">
      <BeforeCssTransform1 />
      <A6 />
    </div>
  );
}

function BeforeCssTransform2() {
  return (
    <div className="content-stretch flex flex-col h-[19.5px] items-start justify-center pb-[4.547px] pt-[4.55px] relative shrink-0" data-name="::before:css-transform">
      <div className="flex h-[10.403px] items-center justify-center relative shrink-0 w-[7.702px]">
        <div className="flex-none rotate-35">
          <div className="bg-[#c1c1c1] h-[12px] relative w-px" data-name="::before" />
        </div>
      </div>
    </div>
  );
}

function Span6() {
  return (
    <div className="relative self-stretch shrink-0 w-[37.31px]" data-name="span">
      <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] left-0 text-[#231f20] text-[13px] top-[9px] w-[38.106px]">
        <p className="leading-[19.5px]">Shirts</p>
      </div>
    </div>
  );
}

function LiActive() {
  return (
    <div className="content-stretch flex gap-[1.651px] items-start pl-[1.647px] relative shrink-0" data-name="li.active">
      <BeforeCssTransform2 />
      <Span6 />
    </div>
  );
}

function OlBreadcrumb() {
  return (
    <div className="content-center flex flex-wrap gap-0 items-center overflow-clip pb-[16px] pt-[21px] relative shrink-0 w-full" data-name="ol.breadcrumb">
      <Li />
      <Li1 />
      <Li2 />
      <LiActive />
    </div>
  );
}

function DivContainerFluid() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-0 px-[40px] right-0 top-0" data-name="div.container-fluid">
      <OlBreadcrumb />
    </div>
  );
}

function H() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="h1">
      <div className="[word-break:break-word] flex flex-col font-['Montserrat:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#231f20] text-[30px] tracking-[-0.72px] w-full">
        <p className="leading-[39px]">Shirts</p>
      </div>
    </div>
  );
}

function DivCollectionTitle() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-0 pt-[12px] px-[40px] right-0 top-[57.5px]" data-name="div.collection-title">
      <H />
    </div>
  );
}

function Span7() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="span">
      <div className="[word-break:break-word] flex flex-col font-['Montserrat:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#231f20] text-[0px] text-left whitespace-nowrap" role="link" tabIndex="0">
        <p className="cursor-pointer leading-[24px] text-[16px]">Bộ lọc</p>
      </div>
    </div>
  );
}

function ABtnFilter() {
  return (
    <a className="content-stretch cursor-pointer flex gap-[10px] items-center justify-center relative shrink-0" href="https://dirtycoins.vn/collections/shirts" target="_blank" data-name="a.btn-filter">
      <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Component 2">
        <div className="absolute inset-[16.67%_14.58%_17.08%_12.5%]" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17.4999 15.9">
            <path clipRule="evenodd" d={svgPaths.pcee6200} fill="var(--fill-0, black)" fillRule="evenodd" id="Vector" />
          </svg>
        </div>
      </div>
      <Span7 />
    </a>
  );
}

function DivCountWrapper() {
  return (
    <div className="content-stretch flex flex-col items-end relative shrink-0" data-name="div.count-wrapper">
      <div className="[word-break:break-word] flex flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#949494] text-[16px] text-right whitespace-nowrap">
        <p className="leading-[24px]">5 Sản phẩm</p>
      </div>
    </div>
  );
}

function DivActionWrapper() {
  return (
    <div className="content-stretch flex items-center justify-between pt-[16px] relative shrink-0 w-full" data-name="div.action-wrapper">
      <ABtnFilter />
      <DivCountWrapper />
    </div>
  );
}

function DivContainerFluid1() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-0 px-[40px] right-0 top-[148.5px]" data-name="div.container-fluid">
      <DivActionWrapper />
    </div>
  );
}

function DivBox() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="div.box">
      <a href="/collections/t-shirts" className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Montserrat:Medium',sans-serif] font-medium justify-center leading-[0] min-w-px relative text-[#949494] text-[0px] tracking-[-0.78px] cursor-pointer">
        <p className="leading-[24px] text-[16px]">{`T-shirts & Polo Shirts`}</p>
      </a>
    </div>
  );
}

function DivCatemenu() {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0 w-[149.42px]" data-name="div.catemenu">
      <DivBox />
    </div>
  );
}

function DivBox1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="div.box">
      <a href="/collections/jerseys" className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Montserrat:Medium',sans-serif] font-medium justify-center leading-[0] min-w-px relative text-[#949494] text-[0px] tracking-[-0.78px] cursor-pointer">
        <p className="leading-[24px] text-[16px]">Jerseys</p>
      </a>
    </div>
  );
}

function DivCatemenu1() {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0 w-[53.73px]" data-name="div.catemenu">
      <DivBox1 />
    </div>
  );
}

function DivBox2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="div.box">
      <a className="content-stretch cursor-pointer flex items-start relative shrink-0 w-full" href="https://dirtycoins.vn/collections/shirts" target="_blank" data-name="Component 4">
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Montserrat:Medium',sans-serif] font-medium justify-center leading-[0] min-w-px relative text-[#231f20] text-[0px] text-left tracking-[-0.78px]">
          <p className="leading-[24px] text-[16px]">Shirts</p>
        </div>
      </a>
    </div>
  );
}

function DivCatemenu2() {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0 w-[42.07px]" data-name="div.catemenu">
      <DivBox2 />
    </div>
  );
}

function DivBox3() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="div.box">
      <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="Component 4">
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Montserrat:Medium',sans-serif] font-medium justify-center leading-[0] min-w-px relative text-[#949494] text-[0px] tracking-[-0.78px]">
          <p className="leading-[24px] text-[16px]">{`Sweaters & Cardigans`}</p>
        </div>
      </div>
    </div>
  );
}

function DivCatemenu3() {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0 w-[159.87px]" data-name="div.catemenu">
      <DivBox3 />
    </div>
  );
}

function DivBox4() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="div.box">
      <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="Component 4">
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Montserrat:Medium',sans-serif] font-medium justify-center leading-[0] min-w-px relative text-[#949494] text-[0px] tracking-[-0.78px]">
          <p className="leading-[24px] text-[16px]">{`Sweatshirts & Hoodies`}</p>
        </div>
      </div>
    </div>
  );
}

function DivCatemenu4() {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0 w-[164.2px]" data-name="div.catemenu">
      <DivBox4 />
    </div>
  );
}

function DivBox5() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="div.box">
      <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="Component 4">
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Montserrat:Medium',sans-serif] font-medium justify-center leading-[0] min-w-px relative text-[#949494] text-[0px] tracking-[-0.78px]">
          <p className="leading-[24px] text-[16px]">Outerwear</p>
        </div>
      </div>
    </div>
  );
}

function DivCatemenu5() {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0 w-[80.01px]" data-name="div.catemenu">
      <DivBox5 />
    </div>
  );
}

function DivCateMenuList() {
  return (
    <div className="h-[48px] relative shrink-0 w-full" data-name="div.cate-menu--list">
      <div className="flex flex-row justify-center size-full">
        <div className="content-stretch flex gap-[16px] items-start justify-center pr-[1110.77px] relative size-full">
          <DivCatemenu />
          <DivCatemenu1 />
          <DivCatemenu2 />
          <DivCatemenu3 />
          <DivCatemenu4 />
          <DivCatemenu5 />
        </div>
      </div>
    </div>
  );
}

function DivCateMenu() {
  return (
    <div className="content-stretch flex flex-col items-start justify-center overflow-auto pt-[16px] relative shrink-0 w-full" data-name="div.cate-menu">
      <DivCateMenuList />
    </div>
  );
}

function DivContainerFluid2() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-0 overflow-clip px-[40px] right-0 top-[108.5px]" data-name="div.container-fluid">
      <DivCateMenu />
    </div>
  );
}

function AoSMiDirtyCoinsBluestarCheckShirt() {
  return (
    <div className="h-[452.09px] relative shrink-0 w-[361.59px]" data-name="Áo Sơ Mi DirtyCoins Bluestar Check Shirt">
      <div aria-hidden className="absolute inset-0 pointer-events-none">
        <div className="absolute bg-white inset-0" />
        <div className="absolute inset-0 overflow-hidden">
          <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgAoSMiDirtyCoinsBluestarCheckShirt} />
        </div>
      </div>
    </div>
  );
}

function DivProductLoopImg() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="div.product-loop--img">
      <AoSMiDirtyCoinsBluestarCheckShirt />
    </div>
  );
}

function Span8() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="span">
      <div className="[word-break:break-word] flex flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#272727] text-[14px] text-center whitespace-nowrap">
        <p className="leading-[21px]">S</p>
      </div>
    </div>
  );
}

function Span9() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="span">
      <div className="[word-break:break-word] flex flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#272727] text-[14px] text-center whitespace-nowrap">
        <p className="leading-[21px]">M</p>
      </div>
    </div>
  );
}

function Span10() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="span">
      <div className="[word-break:break-word] flex flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#272727] text-[14px] text-center whitespace-nowrap">
        <p className="leading-[21px]">L</p>
      </div>
    </div>
  );
}

function Span11() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="span">
      <div className="[word-break:break-word] flex flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#272727] text-[14px] text-center whitespace-nowrap">
        <p className="leading-[21px]">XL</p>
      </div>
    </div>
  );
}

function DivProductLoopSwatch() {
  return (
    <div className="h-full relative shrink-0" data-name="div.product-loop--swatch">
      <div className="overflow-auto rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[8px] items-start p-[6px] relative size-full">
          <div className="aspect-[35/35] content-stretch flex items-center justify-center min-w-[35px] pl-[13.18px] pr-[13.19px] py-[7px] relative shrink-0" data-name="Component 3">
            <Span8 />
          </div>
          <div className="aspect-[35/35] content-stretch flex items-center justify-center min-w-[35px] px-[10.81px] py-[7px] relative shrink-0" data-name="Component 3">
            <Span9 />
          </div>
          <div className="aspect-[35/35] content-stretch flex items-center justify-center min-w-[35px] pl-[13.37px] pr-[13.38px] py-[7px] relative shrink-0" data-name="Component 3">
            <Span10 />
          </div>
          <div className="aspect-[35/35] content-stretch flex items-center justify-center min-w-[35px] px-[8.92px] py-[7px] relative shrink-0" data-name="Component 3">
            <Span11 />
          </div>
        </div>
      </div>
    </div>
  );
}

function XemSize() {
  return (
    <div className="bg-white content-stretch flex items-center justify-center relative rounded-[24px] shrink-0" data-name="Xem Size">
      <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Component 2">
        <div className="absolute inset-1/4" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
            <path d={svgPaths.pc713b80} fill="var(--fill-0, black)" id="Vector" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function DivProductLoopBtn() {
  return (
    <div className="absolute content-stretch flex items-center justify-center right-0 size-[35px] top-[-35px]" data-name="div.product-loop--btn">
      <XemSize />
    </div>
  );
}

function DivProductLoopAction() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0.6)] bottom-[-13.05%] content-stretch flex items-start justify-center left-0 py-[6px] right-0 top-full" data-name="div.product-loop--action">
      <DivProductLoopSwatch />
      <DivProductLoopBtn />
    </div>
  );
}

function DivProductLoopHead() {
  return (
    <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-name="div.product-loop--head">
      <DivProductLoopImg />
      <DivProductLoopAction />
    </div>
  );
}

function DivPriceCurrent() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative" data-name="div.price-current">
      <div className="[word-break:break-word] flex flex-col font-['Montserrat:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#231f20] text-[14px] w-full">
        <p className="leading-[21px]">630.000 VND</p>
      </div>
    </div>
  );
}

function DivProductLoopPrices() {
  return (
    <div className="content-center flex flex-wrap items-center relative shrink-0 w-full" data-name="div.product-loop--prices">
      <DivPriceCurrent />
    </div>
  );
}

function DivSwatchItem() {
  return (
    <div className="bg-white content-stretch flex items-start justify-center p-px relative rounded-[20px] shrink-0 size-[20px]" data-name="div.swatch-item">
      <div aria-hidden className="absolute border border-black border-solid inset-0 pointer-events-none rounded-[20px]" />
      <div className="bg-[#bc3943] flex-[1_0_0] h-full min-w-px relative rounded-[18px]" data-name="span.swatch-bg--color" />
    </div>
  );
}

function DivProductLoopSwatch1() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="div.product-loop--swatch">
      <DivSwatchItem />
    </div>
  );
}

function DivProductLoopBody() {
  return (
    <div className="content-stretch flex flex-col gap-[6px] items-start relative shrink-0 w-full" data-name="div.product-loop--body">
      <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-name="Component 4">
        <a className="[word-break:break-word] flex flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#231f20] text-[14px] tracking-[-0.78px] w-full" href="https://dirtycoins.vn/products/ao-so-mi-dirtycoins-bluestar-check-shirt" target="_blank">
          <p className="cursor-pointer leading-[18.2px]">Áo Sơ Mi DirtyCoins Bluestar Check Shirt</p>
        </a>
      </div>
      <DivProductLoopPrices />
      <DivProductLoopSwatch1 />
    </div>
  );
}

function DivProductLoopWrap() {
  return (
    <div className="content-stretch flex flex-col gap-[8.01px] items-start relative shrink-0 w-[361.59px]" data-name="div.product-loop--wrap">
      <DivProductLoopHead />
      <DivProductLoopBody />
    </div>
  );
}

function DivProductTile() {
  return (
    <div className="content-stretch flex flex-col items-start max-w-[361.6000061035156px] relative self-stretch shrink-0" data-name="div.product-tile">
      <DivProductLoopWrap />
    </div>
  );
}

function AoSMiBaseballBlackStriped() {
  return (
    <div className="h-[452.09px] relative shrink-0 w-[361.59px]" data-name="Áo Sơ Mi Baseball Black Striped">
      <div aria-hidden className="absolute inset-0 pointer-events-none">
        <div className="absolute bg-white inset-0" />
        <div className="absolute inset-0 overflow-hidden">
          <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgAoSMiBaseballBlackStriped} />
        </div>
      </div>
    </div>
  );
}

function DivProductLoopImg1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="div.product-loop--img">
      <AoSMiBaseballBlackStriped />
    </div>
  );
}

function Span12() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="span">
      <div className="[word-break:break-word] flex flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#272727] text-[14px] text-center whitespace-nowrap">
        <p className="leading-[21px]">S</p>
      </div>
    </div>
  );
}

function Span13() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="span">
      <div className="[word-break:break-word] flex flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#272727] text-[14px] text-center whitespace-nowrap">
        <p className="leading-[21px]">M</p>
      </div>
    </div>
  );
}

function Span14() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="span">
      <div className="[word-break:break-word] flex flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#272727] text-[14px] text-center whitespace-nowrap">
        <p className="leading-[21px]">L</p>
      </div>
    </div>
  );
}

function Span15() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="span">
      <div className="[word-break:break-word] flex flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#272727] text-[14px] text-center whitespace-nowrap">
        <p className="leading-[21px]">XL</p>
      </div>
    </div>
  );
}

function DivProductLoopSwatch2() {
  return (
    <div className="h-full relative shrink-0" data-name="div.product-loop--swatch">
      <div className="overflow-auto rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[8px] items-start p-[6px] relative size-full">
          <div className="aspect-[35/35] content-stretch flex items-center justify-center min-w-[35px] pl-[13.19px] pr-[13.18px] py-[7px] relative shrink-0" data-name="Component 3">
            <Span12 />
          </div>
          <div className="aspect-[35/35] content-stretch flex items-center justify-center min-w-[35px] px-[10.81px] py-[7px] relative shrink-0" data-name="Component 3">
            <Span13 />
          </div>
          <div className="aspect-[35/35] content-stretch flex items-center justify-center min-w-[35px] pl-[13.38px] pr-[13.37px] py-[7px] relative shrink-0" data-name="Component 3">
            <Span14 />
          </div>
          <div className="aspect-[35/35] content-stretch flex items-center justify-center min-w-[35px] px-[8.92px] py-[7px] relative shrink-0" data-name="Component 3">
            <Span15 />
          </div>
        </div>
      </div>
    </div>
  );
}

function XemSize1() {
  return (
    <div className="bg-white content-stretch flex items-center justify-center relative rounded-[24px] shrink-0" data-name="Xem Size">
      <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Component 2">
        <div className="absolute inset-1/4" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
            <path d={svgPaths.pc713b80} fill="var(--fill-0, black)" id="Vector" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function DivProductLoopBtn1() {
  return (
    <div className="absolute content-stretch flex items-center justify-center right-[-0.01px] size-[35px] top-[-35px]" data-name="div.product-loop--btn">
      <XemSize1 />
    </div>
  );
}

function DivProductLoopAction1() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0.6)] bottom-[-13.05%] content-stretch flex items-start justify-center left-0 py-[6px] right-0 top-full" data-name="div.product-loop--action">
      <DivProductLoopSwatch2 />
      <DivProductLoopBtn1 />
    </div>
  );
}

function DivProductLoopHead1() {
  return (
    <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-name="div.product-loop--head">
      <DivProductLoopImg1 />
      <DivProductLoopAction1 />
    </div>
  );
}

function DivPriceCurrent1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative" data-name="div.price-current">
      <div className="[word-break:break-word] flex flex-col font-['Montserrat:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#231f20] text-[14px] w-full">
        <p className="leading-[21px]">679.000 VND</p>
      </div>
    </div>
  );
}

function DivProductLoopPrices1() {
  return (
    <div className="content-center flex flex-wrap items-center relative shrink-0 w-full" data-name="div.product-loop--prices">
      <DivPriceCurrent1 />
    </div>
  );
}

function DivSwatchItem1() {
  return (
    <div className="bg-white content-stretch flex items-start justify-center p-px relative rounded-[20px] shrink-0 size-[20px]" data-name="div.swatch-item">
      <div aria-hidden className="absolute border border-black border-solid inset-0 pointer-events-none rounded-[20px]" />
      <div className="bg-white flex-[1_0_0] h-full min-w-px relative rounded-[18px]" data-name="span.swatch-bg--color" />
    </div>
  );
}

function DivProductLoopSwatch3() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="div.product-loop--swatch">
      <DivSwatchItem1 />
    </div>
  );
}

function DivProductLoopBody1() {
  return (
    <div className="content-stretch flex flex-col gap-[6px] items-start relative shrink-0 w-full" data-name="div.product-loop--body">
      <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-name="Component 4">
        <a className="[word-break:break-word] flex flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#231f20] text-[0px] tracking-[-0.78px] w-full" href="https://dirtycoins.vn/products/ao-so-mi-dirtycoins-bluestar-check-shirt" target="_blank">
          <p className="cursor-pointer leading-[18.2px] text-[14px]" role="link" tabIndex="0">
            Áo Sơ Mi Baseball Black Striped
          </p>
        </a>
      </div>
      <DivProductLoopPrices1 />
      <DivProductLoopSwatch3 />
    </div>
  );
}

function DivProductLoopWrap1() {
  return (
    <div className="content-stretch flex flex-col gap-[8.01px] items-start relative shrink-0 w-[361.59px]" data-name="div.product-loop--wrap">
      <DivProductLoopHead1 />
      <DivProductLoopBody1 />
    </div>
  );
}

function DivProductTile1() {
  return (
    <div className="content-stretch flex flex-col items-start max-w-[361.6000061035156px] relative self-stretch shrink-0" data-name="div.product-tile">
      <DivProductLoopWrap1 />
    </div>
  );
}

function AoSMiBaseballWhiteStriped() {
  return (
    <div className="h-[452.09px] relative shrink-0 w-[361.59px]" data-name="Áo Sơ Mi Baseball White Striped">
      <div aria-hidden className="absolute inset-0 pointer-events-none">
        <div className="absolute bg-white inset-0" />
        <div className="absolute inset-0 overflow-hidden">
          <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgAoSMiBaseballWhiteStriped} />
        </div>
      </div>
    </div>
  );
}

function DivProductLoopImg2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="div.product-loop--img">
      <AoSMiBaseballWhiteStriped />
    </div>
  );
}

function Span16() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="span">
      <div className="[word-break:break-word] flex flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#767676] text-[14px] text-center whitespace-nowrap">
        <p className="leading-[21px]">S</p>
      </div>
    </div>
  );
}

function Span17() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="span">
      <div className="[word-break:break-word] flex flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#767676] text-[14px] text-center whitespace-nowrap">
        <p className="leading-[21px]">M</p>
      </div>
    </div>
  );
}

function Span18() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="span">
      <div className="[word-break:break-word] flex flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#767676] text-[14px] text-center whitespace-nowrap">
        <p className="leading-[21px]">L</p>
      </div>
    </div>
  );
}

function Span19() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="span">
      <div className="[word-break:break-word] flex flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#767676] text-[14px] text-center whitespace-nowrap">
        <p className="leading-[21px]">XL</p>
      </div>
    </div>
  );
}

function DivProductLoopSwatch4() {
  return (
    <div className="h-full relative shrink-0" data-name="div.product-loop--swatch">
      <div className="overflow-auto rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[8px] items-start p-[6px] relative size-full">
          <div className="aspect-[35/35] content-stretch flex items-center justify-center min-w-[35px] pl-[13.19px] pr-[13.18px] py-[7px] relative shrink-0" data-name="Component 3">
            <Span16 />
          </div>
          <div className="aspect-[35/35] content-stretch flex items-center justify-center min-w-[35px] pl-[10.82px] pr-[10.8px] py-[7px] relative shrink-0" data-name="Component 3">
            <Span17 />
          </div>
          <div className="aspect-[35/35] content-stretch flex items-center justify-center min-w-[35px] pl-[13.38px] pr-[13.37px] py-[7px] relative shrink-0" data-name="Component 3">
            <Span18 />
          </div>
          <div className="aspect-[35/35] content-stretch flex items-center justify-center min-w-[35px] pl-[8.93px] pr-[8.91px] py-[7px] relative shrink-0" data-name="Component 3">
            <Span19 />
          </div>
        </div>
      </div>
    </div>
  );
}

function XemSize2() {
  return (
    <div className="bg-white content-stretch flex items-center justify-center relative rounded-[24px] shrink-0" data-name="Xem Size">
      <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Component 2">
        <div className="absolute inset-1/4" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
            <path d={svgPaths.pc713b80} fill="var(--fill-0, black)" id="Vector" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function DivProductLoopBtn2() {
  return (
    <div className="absolute content-stretch flex items-center justify-center right-0 size-[35px] top-[-35px]" data-name="div.product-loop--btn">
      <XemSize2 />
    </div>
  );
}

function DivProductLoopAction2() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0.6)] bottom-[-13.05%] content-stretch flex items-start justify-center left-0 py-[6px] right-0 top-full" data-name="div.product-loop--action">
      <DivProductLoopSwatch4 />
      <DivProductLoopBtn2 />
    </div>
  );
}

function DivProductLoopHead2() {
  return (
    <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-name="div.product-loop--head">
      <DivProductLoopImg2 />
      <DivProductLoopAction2 />
    </div>
  );
}

function DivPriceCurrent2() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative" data-name="div.price-current">
      <div className="[word-break:break-word] flex flex-col font-['Montserrat:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#231f20] text-[14px] w-full">
        <p className="leading-[21px]">590.000 VND</p>
      </div>
    </div>
  );
}

function DivProductLoopPrices2() {
  return (
    <div className="content-center flex flex-wrap items-center relative shrink-0 w-full" data-name="div.product-loop--prices">
      <DivPriceCurrent2 />
    </div>
  );
}

function DivSwatchItem2() {
  return (
    <div className="bg-white content-stretch flex items-start justify-center p-px relative rounded-[20px] shrink-0 size-[20px]" data-name="div.swatch-item">
      <div aria-hidden className="absolute border border-black border-solid inset-0 pointer-events-none rounded-[20px]" />
      <div className="bg-[#bc3943] flex-[1_0_0] h-full min-w-px relative rounded-[18px]" data-name="span.swatch-bg--color" />
    </div>
  );
}

function DivSwatchItem3() {
  return (
    <div className="bg-white content-stretch flex items-start justify-center p-px relative rounded-[20px] shrink-0 size-[20px]" data-name="div.swatch-item">
      <div aria-hidden className="absolute border border-[#dbdbdb] border-solid inset-0 pointer-events-none rounded-[20px]" />
      <div className="bg-black flex-[1_0_0] h-full min-w-px relative rounded-[18px]" data-name="span.swatch-bg--color" />
    </div>
  );
}

function DivProductLoopSwatch5() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0 w-full" data-name="div.product-loop--swatch">
      <DivSwatchItem2 />
      <DivSwatchItem3 />
    </div>
  );
}

function DivProductLoopBody2() {
  return (
    <div className="content-stretch flex flex-col gap-[6px] items-start relative shrink-0 w-full" data-name="div.product-loop--body">
      <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-name="Component 4">
        <a className="[word-break:break-word] flex flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#231f20] text-[0px] tracking-[-0.78px] w-full" href="https://dirtycoins.vn/products/ao-so-mi-dirtycoins-bluestar-check-shirt" target="_blank">
          <p className="cursor-pointer leading-[18.2px] text-[14px]" role="link" tabIndex="0">
            Áo Sơ Mi Baseball White Striped
          </p>
        </a>
      </div>
      <DivProductLoopPrices2 />
      <DivProductLoopSwatch5 />
    </div>
  );
}

function DivProductLoopWrap2() {
  return (
    <div className="content-stretch flex flex-col gap-[8.01px] items-start relative shrink-0 w-[361.59px]" data-name="div.product-loop--wrap">
      <DivProductLoopHead2 />
      <DivProductLoopBody2 />
    </div>
  );
}

function DivProductTile2() {
  return (
    <div className="content-stretch flex flex-col items-start max-w-[361.6000061035156px] relative self-stretch shrink-0" data-name="div.product-tile">
      <DivProductLoopWrap2 />
    </div>
  );
}

function AoSMi() {
  return (
    <div className="h-[452.09px] relative shrink-0 w-[361.59px]" data-name="Áo Sơ Mi">
      <div aria-hidden className="absolute inset-0 pointer-events-none">
        <div className="absolute bg-white inset-0" />
        <div className="absolute inset-0 overflow-hidden">
          <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgAoSMi} />
        </div>
      </div>
    </div>
  );
}

function DivProductLoopImg3() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="div.product-loop--img">
      <AoSMi />
    </div>
  );
}

function Span20() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="span">
      <div className="[word-break:break-word] flex flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#272727] text-[14px] text-center whitespace-nowrap">
        <p className="leading-[21px]">S</p>
      </div>
    </div>
  );
}

function Span21() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="span">
      <div className="[word-break:break-word] flex flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#272727] text-[14px] text-center whitespace-nowrap">
        <p className="leading-[21px]">M</p>
      </div>
    </div>
  );
}

function Span22() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="span">
      <div className="[word-break:break-word] flex flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#272727] text-[14px] text-center whitespace-nowrap">
        <p className="leading-[21px]">L</p>
      </div>
    </div>
  );
}

function Span23() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="span">
      <div className="[word-break:break-word] flex flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#272727] text-[14px] text-center whitespace-nowrap">
        <p className="leading-[21px]">XL</p>
      </div>
    </div>
  );
}

function DivProductLoopSwatch6() {
  return (
    <div className="h-full relative shrink-0" data-name="div.product-loop--swatch">
      <div className="overflow-auto rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[8px] items-start p-[6px] relative size-full">
          <div className="aspect-[35/35] content-stretch flex items-center justify-center min-w-[35px] pl-[13.19px] pr-[13.18px] py-[7px] relative shrink-0" data-name="Component 3">
            <Span20 />
          </div>
          <div className="aspect-[35/35] content-stretch flex items-center justify-center min-w-[35px] px-[10.81px] py-[7px] relative shrink-0" data-name="Component 3">
            <Span21 />
          </div>
          <div className="aspect-[35/35] content-stretch flex items-center justify-center min-w-[35px] pl-[13.37px] pr-[13.38px] py-[7px] relative shrink-0" data-name="Component 3">
            <Span22 />
          </div>
          <div className="aspect-[35/35] content-stretch flex items-center justify-center min-w-[35px] px-[8.92px] py-[7px] relative shrink-0" data-name="Component 3">
            <Span23 />
          </div>
        </div>
      </div>
    </div>
  );
}

function XemSize3() {
  return (
    <div className="bg-white content-stretch flex items-center justify-center relative rounded-[24px] shrink-0" data-name="Xem Size">
      <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Component 2">
        <div className="absolute inset-1/4" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
            <path d={svgPaths.pc713b80} fill="var(--fill-0, black)" id="Vector" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function DivProductLoopBtn3() {
  return (
    <div className="absolute content-stretch flex items-center justify-center right-[-0.01px] size-[35px] top-[-35px]" data-name="div.product-loop--btn">
      <XemSize3 />
    </div>
  );
}

function DivProductLoopAction3() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0.6)] bottom-[-13.05%] content-stretch flex items-start justify-center left-0 py-[6px] right-0 top-full" data-name="div.product-loop--action">
      <DivProductLoopSwatch6 />
      <DivProductLoopBtn3 />
    </div>
  );
}

function DivProductLoopHead3() {
  return (
    <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-name="div.product-loop--head">
      <DivProductLoopImg3 />
      <DivProductLoopAction3 />
    </div>
  );
}

function DivPriceCurrent3() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative" data-name="div.price-current">
      <div className="[word-break:break-word] flex flex-col font-['Montserrat:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#231f20] text-[14px] w-full">
        <p className="leading-[21px]">599.000 VND</p>
      </div>
    </div>
  );
}

function DivProductLoopPrices3() {
  return (
    <div className="content-center flex flex-wrap items-center relative shrink-0 w-full" data-name="div.product-loop--prices">
      <DivPriceCurrent3 />
    </div>
  );
}

function DivSwatchItem4() {
  return (
    <div className="bg-white content-stretch flex items-start justify-center p-px relative rounded-[20px] shrink-0 size-[20px]" data-name="div.swatch-item">
      <div aria-hidden className="absolute border border-black border-solid inset-0 pointer-events-none rounded-[20px]" />
      <div className="bg-black flex-[1_0_0] h-full min-w-px relative rounded-[18px]" data-name="span.swatch-bg--color" />
    </div>
  );
}

function DivProductLoopSwatch7() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="div.product-loop--swatch">
      <DivSwatchItem4 />
    </div>
  );
}

function DivProductLoopBody3() {
  return (
    <div className="content-stretch flex flex-col gap-[6px] items-start relative shrink-0 w-full" data-name="div.product-loop--body">
      <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-name="Component 4">
        <a className="[word-break:break-word] flex flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#231f20] text-[0px] tracking-[-0.78px] w-full" href="https://dirtycoins.vn/products/ao-so-mi-dirtycoins-bluestar-check-shirt" target="_blank">
          <p className="cursor-pointer leading-[18.2px] text-[14px]" role="link" tabIndex="0">{`Áo Sơ Mi "Y" Embroidered Khaki Shirt`}</p>
        </a>
      </div>
      <DivProductLoopPrices3 />
      <DivProductLoopSwatch7 />
    </div>
  );
}

function DivProductLoopWrap3() {
  return (
    <div className="content-stretch flex flex-col gap-[8.01px] items-start relative shrink-0 w-[361.59px]" data-name="div.product-loop--wrap">
      <DivProductLoopHead3 />
      <DivProductLoopBody3 />
    </div>
  );
}

function DivProductTile3() {
  return (
    <div className="content-stretch flex flex-col items-start max-w-[361.6000061035156px] relative self-stretch shrink-0" data-name="div.product-tile">
      <DivProductLoopWrap3 />
    </div>
  );
}

function AoSMiLettersMonogramDenimJerseyShirt() {
  return (
    <div className="h-[452.09px] relative shrink-0 w-[361.59px]" data-name="Áo Sơ Mi Letters Monogram Denim Jersey Shirt">
      <div aria-hidden className="absolute inset-0 pointer-events-none">
        <div className="absolute bg-white inset-0" />
        <div className="absolute inset-0 overflow-hidden">
          <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgAoSMiLettersMonogramDenimJerseyShirt} />
        </div>
      </div>
    </div>
  );
}

function DivProductLoopImg4() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="div.product-loop--img">
      <AoSMiLettersMonogramDenimJerseyShirt />
    </div>
  );
}

function SpanBadgeSoldout() {
  return (
    <div className="content-stretch flex items-center justify-center py-[4px] relative rounded-[9999px] shrink-0" data-name="span.badge-soldout">
      <div className="[word-break:break-word] flex flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[12px] text-black text-center tracking-[-0.72px] whitespace-nowrap">
        <p className="leading-[18px]">Hết hàng</p>
      </div>
    </div>
  );
}

function DivProductLoopBadges() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-[8px] mix-blend-difference top-[8px]" data-name="div.product-loop--badges">
      <SpanBadgeSoldout />
    </div>
  );
}

function Span24() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="span">
      <div className="[word-break:break-word] flex flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#767676] text-[14px] text-center whitespace-nowrap">
        <p className="leading-[21px]">M</p>
      </div>
    </div>
  );
}

function Span25() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="span">
      <div className="[word-break:break-word] flex flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#767676] text-[14px] text-center whitespace-nowrap">
        <p className="leading-[21px]">L</p>
      </div>
    </div>
  );
}

function Span26() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="span">
      <div className="[word-break:break-word] flex flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#767676] text-[14px] text-center whitespace-nowrap">
        <p className="leading-[21px]">XL</p>
      </div>
    </div>
  );
}

function DivProductLoopSwatch8() {
  return (
    <div className="h-full relative shrink-0" data-name="div.product-loop--swatch">
      <div className="overflow-auto rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[8px] items-start p-[6px] relative size-full">
          <div className="aspect-[35/35] content-stretch flex items-center justify-center min-w-[35px] px-[10.81px] py-[7px] relative shrink-0" data-name="Component 3">
            <Span24 />
          </div>
          <div className="aspect-[35/35] content-stretch flex items-center justify-center min-w-[35px] pl-[13.38px] pr-[13.37px] py-[7px] relative shrink-0" data-name="Component 3">
            <Span25 />
          </div>
          <div className="aspect-[35/35] content-stretch flex items-center justify-center min-w-[35px] px-[8.92px] py-[7px] relative shrink-0" data-name="Component 3">
            <Span26 />
          </div>
        </div>
      </div>
    </div>
  );
}

function XemSize4() {
  return (
    <div className="bg-white content-stretch flex items-center justify-center relative rounded-[24px] shrink-0" data-name="Xem Size">
      <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Component 2">
        <div className="absolute inset-1/4" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
            <path d={svgPaths.pc713b80} fill="var(--fill-0, black)" id="Vector" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function DivProductLoopBtn4() {
  return (
    <div className="absolute content-stretch flex items-center justify-center right-0 size-[35px] top-[-35px]" data-name="div.product-loop--btn">
      <XemSize4 />
    </div>
  );
}

function DivProductLoopAction4() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0.6)] bottom-[-13.05%] content-stretch flex items-start justify-center left-0 py-[6px] right-0 top-full" data-name="div.product-loop--action">
      <DivProductLoopSwatch8 />
      <DivProductLoopBtn4 />
    </div>
  );
}

function DivProductLoopHead4() {
  return (
    <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-name="div.product-loop--head">
      <DivProductLoopImg4 />
      <DivProductLoopBadges />
      <DivProductLoopAction4 />
    </div>
  );
}

function DivPriceCurrent4() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative" data-name="div.price-current">
      <div className="[word-break:break-word] flex flex-col font-['Montserrat:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#231f20] text-[14px] w-full">
        <p className="leading-[21px]">379.000 VND</p>
      </div>
    </div>
  );
}

function DivProductLoopPrices4() {
  return (
    <div className="content-center flex flex-wrap items-center relative shrink-0 w-full" data-name="div.product-loop--prices">
      <DivPriceCurrent4 />
    </div>
  );
}

function DivSwatchItem5() {
  return (
    <div className="bg-white content-stretch flex items-start justify-center p-px relative rounded-[20px] shrink-0 size-[20px]" data-name="div.swatch-item">
      <div aria-hidden className="absolute border border-black border-solid inset-0 pointer-events-none rounded-[20px]" />
      <div className="bg-black flex-[1_0_0] h-full min-w-px relative rounded-[18px]" data-name="span.swatch-bg--color" />
    </div>
  );
}

function DivProductLoopSwatch9() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="div.product-loop--swatch">
      <DivSwatchItem5 />
    </div>
  );
}

function DivProductLoopBody4() {
  return (
    <div className="content-stretch flex flex-col gap-[6px] items-start relative shrink-0 w-full" data-name="div.product-loop--body">
      <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-name="Component 4">
        <a className="[word-break:break-word] flex flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#231f20] text-[0px] tracking-[-0.78px] w-full" href="https://dirtycoins.vn/products/ao-so-mi-dirtycoins-bluestar-check-shirt" target="_blank">
          <p className="cursor-pointer leading-[18.2px] text-[14px]" role="link" tabIndex="0">
            Áo Sơ Mi Letters Monogram Denim Jersey Shirt
          </p>
        </a>
      </div>
      <DivProductLoopPrices4 />
      <DivProductLoopSwatch9 />
    </div>
  );
}

function DivProductLoopWrap4() {
  return (
    <div className="content-stretch flex flex-col gap-[8.01px] items-start relative shrink-0 w-[361.59px]" data-name="div.product-loop--wrap">
      <DivProductLoopHead4 />
      <DivProductLoopBody4 />
    </div>
  );
}

function DivProductTile4() {
  return (
    <div className="content-stretch flex flex-col items-start max-w-[361.6000061035156px] relative self-stretch shrink-0" data-name="div.product-tile">
      <DivProductLoopWrap4 />
    </div>
  );
}

function DivGridProducts() {
  return (
    <div className="content-stretch flex flex-wrap gap-[0px_8px] h-[532.1px] items-start relative shrink-0 w-full" data-name="div.grid-products">
      <DivProductTile />
      <DivProductTile1 />
      <DivProductTile2 />
      <DivProductTile3 />
      <DivProductTile4 />
    </div>
  );
}

function DivGridcountSection() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative self-stretch" data-name="div.gridcount-section">
      <DivGridProducts />
    </div>
  );
}

function DivGridSection() {
  return (
    <div className="content-stretch flex h-[532.1px] items-start justify-center relative shrink-0 w-full" data-name="div.grid-section">
      <DivGridcountSection />
    </div>
  );
}

function DivCollectionBodyMargin() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-0 pt-[25px] px-[40px] right-0 top-[188.5px]" data-name="div.collection-body:margin">
      <DivGridSection />
    </div>
  );
}

function DivCollectionWrapper() {
  return (
    <div className="h-[744.78px] relative shrink-0 w-full" data-name="div.collection-wrapper">
      <DivContainerFluid />
      <DivCollectionTitle />
      <DivContainerFluid1 />
      <DivContainerFluid2 />
      <DivCollectionBodyMargin />
    </div>
  );
}

function H1() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[0.8px] relative shrink-0 w-full" data-name="h4">
      <div className="[word-break:break-word] flex flex-col font-['Montserrat:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#231f20] text-[16px] tracking-[-0.96px] w-full">
        <p className="leading-[20.8px]">Join the Movement</p>
      </div>
    </div>
  );
}

function Div() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="div">
      <div className="[word-break:break-word] flex flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#231f20] text-[16px] w-full">
        <p className="leading-[24px]">Sign up to our phone number list and get 10% Off:</p>
      </div>
    </div>
  );
}

function DivFooterTitle() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="div.footer-title">
      <H1 />
      <Div />
    </div>
  );
}

function DivPlaceholder() {
  return (
    <div className="relative shrink-0 w-full" data-name="div#placeholder">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit] size-full">
        <div className="[word-break:break-word] flex flex-col font-['Montserrat:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#d7d7d7] text-[16px] w-full">
          <p className="leading-[normal]">Phone number</p>
        </div>
      </div>
    </div>
  );
}

function InputNewsletterPhone() {
  return (
    <div className="h-[38px] relative shrink-0 w-[509px]" data-name="input#newsletter-phone">
      <div className="content-stretch flex flex-col items-start overflow-clip pb-[10px] pr-[24px] pt-[9px] relative rounded-[inherit] size-full">
        <DivPlaceholder />
      </div>
      <div aria-hidden className="absolute border-[#231f20] border-b border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function ButtonCtaSubmitform() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 w-[33px]" data-name="button.cta-submitform">
      <div className="[word-break:break-word] flex flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#231f20] text-[16px] text-center whitespace-nowrap">
        <p className="leading-[24px]">Join</p>
      </div>
    </div>
  );
}

function DivInputGroup() {
  return (
    <div className="content-stretch flex gap-[10px] items-end relative shrink-0 w-full" data-name="div.input-group">
      <InputNewsletterPhone />
      <ButtonCtaSubmitform />
    </div>
  );
}

function DivFooterBlock() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[20px] items-start left-0 right-0 top-[-1px]" data-name="div.footer-block">
      <DivFooterTitle />
      <DivInputGroup />
    </div>
  );
}

function BCongThng() {
  return (
    <div className="h-[50px] max-w-[552px] relative shrink-0 w-[132.14px]" data-name="Bộ công thương">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute h-full left-[-158.87%] max-w-none top-0 w-[417.74%]" src={imgBCongThng} />
      </div>
    </div>
  );
}

function A7() {
  return (
    <a className="absolute content-stretch cursor-pointer flex flex-col items-start left-0 right-0 top-[132.8px]" href="http://online.gov.vn/Home/WebDetails/143872" target="_blank" data-name="a">
      <BCongThng />
    </a>
  );
}

function DivFooterCol() {
  return (
    <div className="flex-[1_0_0] max-w-[552px] min-w-px relative self-stretch" data-name="div.footer-col">
      <DivFooterBlock />
      <A7 />
    </div>
  );
}

function H2() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-0 pb-[16.8px] right-0 top-[-1px]" data-name="h4">
      <div className="[word-break:break-word] flex flex-col font-['Montserrat:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#231f20] text-[16px] tracking-[-0.96px] whitespace-nowrap">
        <p className="leading-[20.8px]">CHÍNH SÁCH</p>
      </div>
    </div>
  );
}

function Li3() {
  return (
    <div className="content-stretch flex flex-col items-start pb-px relative shrink-0 w-full" data-name="li">
      <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="Component 4">
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] min-w-px relative text-[#231f20] text-[0px] tracking-[-0.78px]">
          <a className="block cursor-pointer leading-[19.5px] text-[13px]" href="https://dirtycoins.vn/pages/chinh-sach-the-thanh-vien" target="_blank">
            Chính sách thẻ thành viên
          </a>
        </div>
      </div>
    </div>
  );
}

function Li4() {
  return (
    <div className="content-stretch flex flex-col items-start pb-px relative shrink-0 w-full" data-name="li">
      <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="Component 4">
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] min-w-px relative text-[#231f20] text-[0px] tracking-[-0.78px]">
          <a className="block cursor-pointer leading-[19.5px] text-[13px]" href="https://dirtycoins.vn/pages/chinh-sach-bao-hanh" target="_blank">
            Chính sách bảo hành
          </a>
        </div>
      </div>
    </div>
  );
}

function Li5() {
  return (
    <div className="content-stretch flex flex-col items-start pb-px relative shrink-0 w-full" data-name="li">
      <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="Component 4">
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] min-w-px relative text-[#231f20] text-[0px] tracking-[-0.78px]">
          <a className="block cursor-pointer leading-[19.5px] text-[13px]" href="https://dirtycoins.vn/pages/chinh-sach-doi-tra" target="_blank">
            Chính sách đổi trả/ hoàn tiền
          </a>
        </div>
      </div>
    </div>
  );
}

function Li6() {
  return (
    <div className="content-stretch flex flex-col items-start pb-px relative shrink-0 w-full" data-name="li">
      <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="Component 4">
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] min-w-px relative text-[#231f20] text-[0px] tracking-[-0.78px]">
          <a className="block cursor-pointer leading-[19.5px] text-[13px]" href="https://dirtycoins.vn/pages/chinh-sach-bao-mat-1" target="_blank">
            Chính sách bảo mật
          </a>
        </div>
      </div>
    </div>
  );
}

function Li7() {
  return (
    <div className="content-stretch flex flex-col items-start pb-px relative shrink-0 w-full" data-name="li">
      <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="Component 4">
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] min-w-px relative text-[#231f20] text-[0px] tracking-[-0.78px]">
          <a className="block cursor-pointer leading-[19.5px] text-[13px]" href="https://dirtycoins.vn/pages/chinh-sach-van-chuyen-1" target="_blank">
            Chính sách vận chuyển
          </a>
        </div>
      </div>
    </div>
  );
}

function Li8() {
  return (
    <div className="content-stretch flex flex-col items-start pb-px relative shrink-0 w-full" data-name="li">
      <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="Component 4">
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] min-w-px relative text-[#231f20] text-[0px] tracking-[-0.78px]">
          <a className="block cursor-pointer leading-[19.5px] text-[13px]" href="https://dirtycoins.vn/pages/chinh-sach-kiem-hang" target="_blank">
            Chính sách kiểm hàng
          </a>
        </div>
      </div>
    </div>
  );
}

function Li9() {
  return (
    <div className="content-stretch flex flex-col items-start pb-px relative shrink-0 w-full" data-name="li">
      <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="Component 4">
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] min-w-px relative text-[#231f20] text-[0px] tracking-[-0.78px]">
          <a className="block cursor-pointer leading-[19.5px] text-[13px]" href="https://dirtycoins.vn/pages/chinh-sach-thanh-toan" target="_blank">
            Chính sách thanh toán
          </a>
        </div>
      </div>
    </div>
  );
}

function Ul() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[8px] items-start left-0 right-0 top-[40.8px]" data-name="ul">
      <Li3 />
      <Li4 />
      <Li5 />
      <Li6 />
      <Li7 />
      <Li8 />
      <Li9 />
    </div>
  );
}

function DivFooterBlock1() {
  return (
    <div className="max-w-[315.33294677734375px] relative self-stretch shrink-0 w-[315.33px]" data-name="div.footer-block">
      <H2 />
      <Ul />
    </div>
  );
}

function H3() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-0 pb-[16.8px] right-0 top-[-1px]" data-name="h4">
      <div className="[word-break:break-word] flex flex-col font-['Montserrat:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#231f20] text-[16px] tracking-[-0.96px] whitespace-nowrap">
        <p className="leading-[20.8px]">HỖ TRỢ</p>
      </div>
    </div>
  );
}

function Li10() {
  return (
    <div className="content-stretch flex flex-col items-start pb-px relative shrink-0 w-full" data-name="li">
      <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="Component 4">
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] min-w-px relative text-[#231f20] text-[0px] tracking-[-0.78px]">
          <a className="block cursor-pointer leading-[19.5px] text-[13px]" href="https://dirtycoins.vn/pages/faq" target="_blank">
            FAQ
          </a>
        </div>
      </div>
    </div>
  );
}

function Li11() {
  return (
    <div className="content-stretch flex flex-col items-start pb-px relative shrink-0 w-full" data-name="li">
      <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="Component 4">
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] min-w-px relative text-[#231f20] text-[0px] tracking-[-0.78px]">
          <p className="leading-[19.5px] text-[13px]">Liên hệ</p>
        </div>
      </div>
    </div>
  );
}

function Li12() {
  return (
    <div className="content-stretch flex flex-col items-start pb-px relative shrink-0 w-full" data-name="li">
      <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="Component 4">
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] min-w-px relative text-[#231f20] text-[0px] tracking-[-0.78px]">
          <a className="block cursor-pointer leading-[19.5px] text-[13px]" href="https://dirtycoins.vn/pages/huong-dan-mua-hang" target="_blank">
            Hướng dẫn mua hàng
          </a>
        </div>
      </div>
    </div>
  );
}

function Li13() {
  return (
    <div className="content-stretch flex flex-col items-start pb-px relative shrink-0 w-full" data-name="li">
      <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="Component 4">
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] min-w-px relative text-[#231f20] text-[0px] tracking-[-0.78px]">
          <a className="block cursor-pointer leading-[19.5px] text-[13px]" href="https://dirtycoins.vn/pages/huong-dan-chon-size" target="_blank">
            Hướng dẫn chọn size
          </a>
        </div>
      </div>
    </div>
  );
}

function Li14() {
  return (
    <div className="content-stretch flex flex-col items-start pb-px relative shrink-0 w-full" data-name="li">
      <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="Component 4">
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] min-w-px relative text-[#231f20] text-[0px] tracking-[-0.78px]">
          <a className="block cursor-pointer leading-[19.5px] text-[13px]" href="https://dirtycoins.vn/pages/huong-dan-bao-quan" target="_blank">
            Hướng dẫn bảo quản
          </a>
        </div>
      </div>
    </div>
  );
}

function Li15() {
  return (
    <div className="content-stretch flex flex-col items-start pb-px relative shrink-0 w-full" data-name="li">
      <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="Component 4">
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] min-w-px relative text-[#231f20] text-[0px] tracking-[-0.78px]">
          <a className="block cursor-pointer leading-[19.5px] text-[13px]" href="https://dirtycoins.vn/pages/he-thong-cua-hang" target="_blank">
            Hệ thống cửa hàng
          </a>
        </div>
      </div>
    </div>
  );
}

function Ul1() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[8px] items-start left-0 right-0 top-[40.8px]" data-name="ul">
      <Li10 />
      <Li11 />
      <Li12 />
      <Li13 />
      <Li14 />
      <Li15 />
    </div>
  );
}

function DivFooterBlock2() {
  return (
    <div className="max-w-[315.33294677734375px] relative self-stretch shrink-0 w-[315.33px]" data-name="div.footer-block">
      <H3 />
      <Ul1 />
    </div>
  );
}

function H4() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-0 pb-[16.8px] right-0 top-[-1px]" data-name="h4">
      <div className="[word-break:break-word] flex flex-col font-['Montserrat:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#231f20] text-[16px] tracking-[-0.96px] whitespace-nowrap">
        <p className="leading-[20.8px]">TÀI KHOẢN</p>
      </div>
    </div>
  );
}

function Li16() {
  return (
    <div className="content-stretch flex flex-col items-start pb-px relative shrink-0 w-full" data-name="li">
      <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="Component 4">
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] min-w-px relative text-[#231f20] text-[0px] tracking-[-0.78px]">
          <a className="block cursor-pointer leading-[19.5px] text-[13px]" href="https://dirtycoins.vn/auth/200001142340/" target="_blank">
            Tài khoản của tôi
          </a>
        </div>
      </div>
    </div>
  );
}

function Li17() {
  return (
    <div className="content-stretch flex flex-col items-start pb-px relative shrink-0 w-full" data-name="li">
      <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="Component 4">
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] min-w-px relative text-[#231f20] text-[0px] tracking-[-0.78px]">
          <a className="block cursor-pointer leading-[19.5px] text-[13px]" href="https://dirtycoins.vn/auth/200001142340/" target="_blank">
            Theo dõi đơn hàng
          </a>
        </div>
      </div>
    </div>
  );
}

function Li18() {
  return (
    <div className="content-stretch flex flex-col items-start pb-px relative shrink-0 w-full" data-name="li">
      <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="Component 4">
        <div className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] min-w-px relative text-[#231f20] text-[0px] tracking-[-0.78px]">
          <a className="block cursor-pointer leading-[19.5px] text-[13px]" href="https://dirtycoins.vn/auth/200001142340/" target="_blank">
            Đổi mật khẩu
          </a>
        </div>
      </div>
    </div>
  );
}

function Ul2() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[8px] items-start left-0 right-0 top-[40.8px]" data-name="ul">
      <Li16 />
      <Li17 />
      <Li18 />
    </div>
  );
}

function DivFooterBlock3() {
  return (
    <div className="max-w-[315.33294677734375px] relative self-stretch shrink-0 w-[315.33px]" data-name="div.footer-block">
      <H4 />
      <Ul2 />
    </div>
  );
}

function DivFooterColListing() {
  return (
    <div className="content-stretch flex gap-[114px] h-[235.8px] items-start relative shrink-0" data-name="div.footer-col-listing">
      <DivFooterBlock1 />
      <DivFooterBlock2 />
      <DivFooterBlock3 />
    </div>
  );
}

function DivFooterCol1() {
  return (
    <div className="content-stretch flex flex-col items-start max-w-[1174px] relative self-stretch shrink-0" data-name="div.footer-col">
      <DivFooterColListing />
    </div>
  );
}

function DivMainFooterTopInner() {
  return (
    <div className="content-stretch flex gap-[114px] h-[235.8px] items-start relative shrink-0 w-full" data-name="div.main-footer--top-inner">
      <DivFooterCol />
      <DivFooterCol1 />
    </div>
  );
}

function DivContainerFluid3() {
  return (
    <div className="relative shrink-0 w-full" data-name="div.container-fluid">
      <div className="content-stretch flex flex-col items-start px-[40px] relative size-full">
        <DivMainFooterTopInner />
      </div>
    </div>
  );
}

function BannerWeeb05Png() {
  return (
    <div className="aspect-[1920/400.0199890136719] relative shrink-0 w-full" data-name="banner_weeb-05.png">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgBannerWeeb05Png} />
      </div>
    </div>
  );
}

function H5() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-0 pb-[0.8px] right-0 top-[-1px]" data-name="h4">
      <div className="[word-break:break-word] flex flex-col font-['Montserrat:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[16px] text-black tracking-[-0.96px] whitespace-nowrap">
        <p className="leading-[20.8px]">Chi nhánh Hồ Chí Minh</p>
      </div>
    </div>
  );
}

function DivFooterContent() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-0 right-0 top-[36.79px]" data-name="div.footer-content">
      <div className="[word-break:break-word] flex flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#231f20] text-[14px] whitespace-nowrap">
        <p className="leading-[21px] mb-0">Phường Sài Gòn - The New Playground, Tầng B1 Vincom Center Đồng Khởi, 72 Lê Thánh Tôn.</p>
        <p className="leading-[21px] mb-0">Phường An Lạc - Tầng 1 TTTM Aeon Mall Bình Tân, số 1 đường số 17A.</p>
        <p className="leading-[21px] mb-0">Phường Long Bình - Tầng 2 TTTM Vincom Mega Mall Grand Park.</p>
        <p className="leading-[21px] mb-0">Phường Hòa Hưng - 561 Sư Vạn Hạnh.</p>
        <p className="leading-[21px] mb-0">Phường Sài Gòn - The New Playground 26 Lý Tự Trọng.</p>
        <p className="leading-[21px]">Phường Thủ Dầu Một - 28 Yersin.</p>
      </div>
    </div>
  );
}

function DivFooterBlock4() {
  return (
    <div className="flex-[1_0_0] min-w-px relative self-stretch" data-name="div.footer-block">
      <H5 />
      <DivFooterContent />
    </div>
  );
}

function H6() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[0.8px] relative shrink-0 w-full" data-name="h4">
      <div className="[word-break:break-word] flex flex-col font-['Montserrat:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[16px] text-black tracking-[-0.96px] w-full">
        <p className="leading-[20.8px]">Chi nhánh Hà Nội</p>
      </div>
    </div>
  );
}

function DivFooterContent1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="div.footer-content">
      <div className="[word-break:break-word] flex flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#231f20] text-[14px] w-full">
        <p className="leading-[21px]">Phường Dương Nội - Tầng 2 TTTM Aeon Mall Hà Đông Khu dân cư Hoàng Văn Thụ.</p>
      </div>
    </div>
  );
}

function DivFooterBlock5() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[15.99px] inset-[-1px_0_105px_0] items-start" data-name="div.footer-block">
      <H6 />
      <DivFooterContent1 />
    </div>
  );
}

function H7() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[0.8px] relative shrink-0 w-full" data-name="h4">
      <div className="[word-break:break-word] flex flex-col font-['Montserrat:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[16px] text-black tracking-[-0.96px] w-full">
        <p className="leading-[20.8px]">Chi nhánh Hải Phòng</p>
      </div>
    </div>
  );
}

function DivFooterContent2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="div.footer-content">
      <div className="[word-break:break-word] flex flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#231f20] text-[14px] w-full">
        <p className="leading-[21px]">Phường An Biên - Tầng 2 TTTM Aeon Mall Hải Phòng Lê Chân số 10 Võ Nguyên Giáp.</p>
      </div>
    </div>
  );
}

function DivFooterBlock6() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[16px] inset-[96.79px_0_7.21px_0] items-start" data-name="div.footer-block">
      <H7 />
      <DivFooterContent2 />
    </div>
  );
}

function DivFooterCol2() {
  return (
    <div className="flex-[1_0_0] max-w-[736px] min-w-px relative self-stretch" data-name="div.footer-col">
      <DivFooterBlock5 />
      <DivFooterBlock6 />
    </div>
  );
}

function DivMainFooterBottomInner() {
  return (
    <div className="content-stretch flex h-[162.8px] items-start justify-between relative shrink-0 w-full" data-name="div.main-footer--bottom-inner">
      <DivFooterBlock4 />
      <DivFooterCol2 />
    </div>
  );
}

function DivContainerFluid4() {
  return (
    <div className="relative shrink-0 w-full" data-name="div.container-fluid">
      <div className="content-stretch flex flex-col items-start px-[40px] relative size-full">
        <DivMainFooterBottomInner />
      </div>
    </div>
  );
}

function Div1() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="div">
      <div className="[word-break:break-word] flex flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#231f20] text-[14px] text-center whitespace-nowrap">
        <p className="leading-[21px]">0933 800 190 - 1900 252557</p>
      </div>
    </div>
  );
}

function DivFooterCol3() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="div.footer-col">
      <Div1 />
    </div>
  );
}

function A8() {
  return (
    <a className="content-stretch cursor-pointer flex items-start relative shrink-0 size-[30px]" href="https://dirtycoins.vn/collections/shirts#1" target="_blank" data-name="a">
      <div className="overflow-clip relative shrink-0 size-[30px]" data-name="Component 2">
        <div className="absolute inset-[9.56%_7.16%_7.16%_9.56%]" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24.984 24.984">
            <path d={svgPaths.p3e63ff00} fill="var(--fill-0, black)" id="Vector" />
          </svg>
        </div>
        <div className="absolute inset-[23.33%_24.59%_20.89%_27.03%]" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.5137 16.7337">
            <path d={svgPaths.p1c444a00} fill="var(--fill-0, #E6E6E6)" id="Vector" />
          </svg>
        </div>
      </div>
    </a>
  );
}

function A9() {
  return (
    <a className="content-stretch cursor-pointer flex items-start relative shrink-0 size-[30px]" href="https://dirtycoins.vn/collections/shirts#2" target="_blank" data-name="a">
      <div className="overflow-clip relative shrink-0 size-[30px]" data-name="Component 2">
        <div className="absolute inset-[9.56%_8.84%_8.12%_8.84%]" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24.696 24.696">
            <path d={svgPaths.p34055400} fill="var(--fill-0, black)" id="Vector" />
          </svg>
        </div>
      </div>
    </a>
  );
}

function A10() {
  return (
    <a className="content-stretch cursor-pointer flex items-start relative shrink-0 size-[30px]" href="https://dirtycoins.vn/collections/shirts#3" target="_blank" data-name="a">
      <div className="overflow-clip relative shrink-0 size-[30px]" data-name="Component 2">
        <div className="absolute inset-[41.73%_41.26%_39.79%_40.28%]" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5.53614 5.54384">
            <path d={svgPaths.pea06380} fill="var(--fill-0, black)" id="Vector" />
          </svg>
        </div>
        <div className="absolute inset-[28.25%_27.83%_26.38%_26.81%]" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.6075 13.6133">
            <path d={svgPaths.p3f567200} fill="var(--fill-0, black)" id="Vector" />
          </svg>
        </div>
        <div className="absolute inset-[9.79%_9.28%_7.73%_8.25%]" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24.7423 24.7423">
            <path d={svgPaths.p3ad80400} fill="var(--fill-0, black)" id="Vector" />
          </svg>
        </div>
      </div>
    </a>
  );
}

function A11() {
  return (
    <a className="content-stretch cursor-pointer flex items-start relative shrink-0 size-[30px]" href="https://dirtycoins.vn/collections/shirts#4" target="_blank" data-name="a">
      <div className="overflow-clip relative shrink-0 size-[30px]" data-name="Component 2">
        <div className="absolute inset-[9.56%_8.84%_8.12%_8.84%]" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24.696 24.696">
            <path d={svgPaths.p2df96800} fill="var(--fill-0, black)" id="Vector" />
          </svg>
        </div>
      </div>
    </a>
  );
}

function DivListing() {
  return (
    <div className="relative shrink-0 w-full" data-name="div.listing">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex gap-[20px] items-center justify-center px-[84px] relative size-full">
          <A8 />
          <A9 />
          <A10 />
          <A11 />
          <div className="absolute bg-[#231f20] bottom-0 left-0 top-0 w-px" data-name="::before" />
          <div className="absolute bg-[#231f20] bottom-0 right-0 top-0 w-px" data-name="::after" />
        </div>
      </div>
    </div>
  );
}

function DivFooterBlock7() {
  return (
    <div className="content-stretch flex flex-col items-start px-[84px] relative shrink-0 w-[516px]" data-name="div.footer-block">
      <DivListing />
    </div>
  );
}

function DivFooterCol4() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="div.footer-col">
      <DivFooterBlock7 />
    </div>
  );
}

function Div2() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="div">
      <div className="[word-break:break-word] flex flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#231f20] text-[14px] text-center whitespace-nowrap">
        <p className="leading-[21px]">csteamdcs@gmail.com</p>
      </div>
    </div>
  );
}

function DivFooterCol5() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="div.footer-col">
      <Div2 />
    </div>
  );
}

function DivMainFooterCopyrightInner() {
  return (
    <div className="content-stretch flex gap-[4px] items-center justify-center relative shrink-0 w-full" data-name="div.main-footer--copyright-inner">
      <DivFooterCol3 />
      <DivFooterCol4 />
      <DivFooterCol5 />
    </div>
  );
}

function DivMainFooterCopyright() {
  return (
    <div className="bg-[#f1f1f1] relative shrink-0 w-full" data-name="div.main-footer--copyright">
      <div className="content-stretch flex flex-col items-start px-[40px] py-[10px] relative size-full">
        <DivMainFooterCopyrightInner />
      </div>
    </div>
  );
}

function FooterMainFooter() {
  return (
    <div className="content-stretch flex flex-col gap-[34px] items-start pt-[60px] relative shrink-0 w-full" data-name="footer.main-footer">
      <DivContainerFluid3 />
      <BannerWeeb05Png />
      <DivContainerFluid4 />
      <DivMainFooterCopyright />
    </div>
  );
}

export default function Component1920WLight() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start relative size-full" data-name="1920w light">
      <HeaderMainHeader />
      <DivCollectionWrapper />
      <FooterMainFooter />
    </div>
  );
}