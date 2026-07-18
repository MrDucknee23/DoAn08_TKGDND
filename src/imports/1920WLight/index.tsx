import svgPaths from "./svg-b5m76s7qt4";
import imgNewArrivals from "./2c2032f9760ca629429521d86480adc8eb2a0640.png";
import imgNewArrivals1 from "./d6bf5a13afd6e63bef0a73c8b97dfb2e6fa29eab.png";
import imgAoThunDirtyCoinsSoccerJerseySparkle from "./a67aeaf22ad6dc5f77357fcd6ac35fe71f27c826.png";
import imgAoThunDirtyCoinsSoccerJerseyYoth from "./50985a167c768f5346cc96caa24780267f35cc55.png";
import imgAoThunDirtyCoinsSoccerJerseyBoldStripe from "./29114bf09fbb0abe82ce58aadcb0a027c2f85d7b.png";
import imgAoThunDirtyCoinsSoccerJerseyChecker from "./6922054cb862bda264d00830dfe1f1d272147f59.png";
import imgAoThunDirtyCoinsSoccerJerseyStreetCult from "./409bc02c9ca4d0e9a01985bbda44d84577a06287.png";
import imgAoThunSoccerJerseyDicoSeven from "./dabf28df6a2b4d6a6230066d1c8b866314417530.png";
import imgAoThunTayDaiRaglanDCxRsFadedPrint from "./007ab04a90b73275dde184c20fe062a6f48bad68.png";
import imgAoThunDicoPuppiesGolfClub from "./6b92f42d78d4b0ff48464b3c1080c85dc1b0e6a3.png";
import imgAoThunDicoFluffyWavyLogo from "./32c2a2a2972f3a29c1abaab3f1572e22c380138a.png";
import imgAoThunDicoFluffyPrint from "./67265018479a5cc40ab625729944c9f4bcbf0987.png";
import imgBestSeller from "./7aa15885253d7054e7acb61c839c30b4a454677e.png";
import imgNewArrivals2 from "./ef6a112be4236eb566f71546890d61c403c78cb0.png";
import imgCollections from "./0f815230bbc750152668d2667b6479724e811ef8.png";
import imgAccessories from "./a9d30ada697ac010c61d9e7e40c9e870914a93c6.png";
import imgAboutUs from "./2d06f12ffbdec711a08b4cf2f0f5842e15ed3f3a.png";
import imgBCongThng from "./7f064b4d7601fa3a16b6761434752f00b49707a6.png";
import imgBannerWeeb05Png from "./c4c30ee9307e341f6644a9fede16e985f8e9ddca.png";
import imgDirtyCoinsVietnameseStreetwearBrand from "./d1b0ecb56f31d6ee8877b27b850bf41269983643.png";
import { imgAfter } from "./svg-vc24y";

function NewArrivals() {
  return (
    <div className="relative shrink-0 size-[960px]" data-name="New Arrivals">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgNewArrivals} />
      </div>
    </div>
  );
}

function DivAspectRatio() {
  return (
    <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-name="div.aspect-ratio">
      <NewArrivals />
    </div>
  );
}

function Div() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-name="div">
      <div className="[word-break:break-word] flex flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[12px] text-center text-white tracking-[-0.72px] whitespace-nowrap">
        <p className="leading-[18px]">New Item</p>
      </div>
    </div>
  );
}

function H() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-name="h2">
      <div className="[word-break:break-word] flex flex-col font-['Montserrat:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[38px] text-center text-white tracking-[-0.36px] whitespace-nowrap">
        <p className="leading-[49.4px]">New Arrivals</p>
      </div>
    </div>
  );
}

function DivBoxDetailTitle() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[247px]" data-name="div.box-detail--title">
      <Div />
      <H />
    </div>
  );
}

function DivBoxDetailAction() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="div.box-detail--action">
      <div className="backdrop-blur-[1.425px] bg-[rgba(255,255,255,0.2)] relative rounded-[9999px] shrink-0" data-name="Component 1">
        <div className="content-stretch flex items-center justify-center overflow-clip pb-[10.5px] pt-[9.5px] px-[25px] relative rounded-[inherit] size-full">
          <a className="[word-break:break-word] flex flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[0px] text-center text-white tracking-[-0.78px] whitespace-nowrap" href="https://dicostar.myharavan.com/collections/shop" target="_blank">
            <p className="cursor-pointer leading-[24px] text-[16px]">SHOP NOW</p>
          </a>
        </div>
        <div aria-hidden className="absolute border border-solid border-white inset-0 pointer-events-none rounded-[9999px]" />
      </div>
    </div>
  );
}

function DivBoxDetail() {
  return (
    <div className="absolute bg-gradient-to-b content-stretch flex flex-col from-[57.29%] from-[rgba(0,0,0,0)] gap-[16px] inset-0 items-center justify-end px-[60px] py-[50px] to-[80.35%] to-[rgba(0,0,0,0.3)]" data-name="div.box-detail">
      <DivBoxDetailTitle />
      <DivBoxDetailAction />
    </div>
  );
}

function DivBoxBanner() {
  return (
    <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-name="div.box-banner">
      <DivAspectRatio />
      <DivBoxDetail />
    </div>
  );
}

function DivItemBanner() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start max-w-[960px] min-w-px relative self-stretch" data-name="div.item-banner">
      <DivBoxBanner />
    </div>
  );
}

function NewArrivals1() {
  return (
    <div className="relative shrink-0 size-[960px]" data-name="New Arrivals">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgNewArrivals1} />
      </div>
    </div>
  );
}

function DivAspectRatio1() {
  return (
    <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-name="div.aspect-ratio">
      <NewArrivals1 />
    </div>
  );
}

function Div1() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-name="div">
      <div className="[word-break:break-word] flex flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[12px] text-center text-white tracking-[-0.72px] whitespace-nowrap">
        <p className="leading-[18px]">New Item</p>
      </div>
    </div>
  );
}

function H1() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-name="h2">
      <div className="[word-break:break-word] flex flex-col font-['Montserrat:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[38px] text-center text-white tracking-[-0.36px] whitespace-nowrap">
        <p className="leading-[49.4px]">New Arrivals</p>
      </div>
    </div>
  );
}

function DivBoxDetailTitle1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[247px]" data-name="div.box-detail--title">
      <Div1 />
      <H1 />
    </div>
  );
}

function DivBoxDetailAction1() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="div.box-detail--action">
      <div className="backdrop-blur-[1.425px] bg-[rgba(255,255,255,0.2)] relative rounded-[9999px] shrink-0" data-name="Component 1">
        <div className="content-stretch flex items-center justify-center overflow-clip pb-[10.5px] pt-[9.5px] px-[25px] relative rounded-[inherit] size-full">
          <a className="[word-break:break-word] flex flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[0px] text-center text-white tracking-[-0.78px] whitespace-nowrap" href="https://dicostar.myharavan.com/collections/shop" target="_blank">
            <p className="cursor-pointer leading-[24px] text-[16px]">SHOP NOW</p>
          </a>
        </div>
        <div aria-hidden className="absolute border border-solid border-white inset-0 pointer-events-none rounded-[9999px]" />
      </div>
    </div>
  );
}

function DivBoxDetail1() {
  return (
    <div className="absolute bg-gradient-to-b content-stretch flex flex-col from-[57.29%] from-[rgba(0,0,0,0)] gap-[16px] inset-0 items-center justify-end px-[60px] py-[50px] to-[80.35%] to-[rgba(0,0,0,0.3)]" data-name="div.box-detail">
      <DivBoxDetailTitle1 />
      <DivBoxDetailAction1 />
    </div>
  );
}

function DivBoxBanner1() {
  return (
    <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-name="div.box-banner">
      <DivAspectRatio1 />
      <DivBoxDetail1 />
    </div>
  );
}

function DivItemBanner1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start max-w-[960px] min-w-px relative self-stretch" data-name="div.item-banner">
      <DivBoxBanner1 />
    </div>
  );
}

function DivListBanner() {
  return (
    <div className="content-stretch flex h-[960px] items-start justify-center overflow-clip relative shrink-0 w-full" data-name="div.list-banner">
      <DivItemBanner />
      <DivItemBanner1 />
    </div>
  );
}

function H2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="h2">
      <div className="[word-break:break-word] flex flex-col font-['Montserrat:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#231f20] text-[32px] tracking-[-0.48px] w-full">
        <p className="leading-[41.6px]">New Arrivals</p>
      </div>
    </div>
  );
}

function DivSHeadingLeft() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start max-w-[552px] min-w-px relative self-stretch" data-name="div.s-heading--left">
      <H2 />
    </div>
  );
}

function ATabitem() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="a.tabitem">
      <a className="[word-break:break-word] flex flex-col font-['Montserrat:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#231f20] text-[24px] tracking-[-0.36px] whitespace-nowrap" href="https://dirtycoins.vn/#coll-tab-1" target="_blank">
        <p className="cursor-pointer leading-[36px]">ALL</p>
      </a>
    </div>
  );
}

function ATabitem1() {
  return (
    <a className="content-stretch cursor-pointer flex flex-col items-start relative shrink-0" href="https://dirtycoins.vn/#coll-tab-2" target="_blank" data-name="a.tabitem">
      <div className="[word-break:break-word] flex flex-col font-['Montserrat:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#949494] text-[0px] text-left tracking-[-0.36px] whitespace-nowrap" role="link" tabIndex="0">
        <p className="cursor-pointer leading-[36px] text-[24px]">The Rolling Stones</p>
      </div>
    </a>
  );
}

function ATabitem2() {
  return (
    <a className="content-stretch cursor-pointer flex flex-col items-start relative shrink-0" href="https://dirtycoins.vn/#coll-tab-3" target="_blank" data-name="a.tabitem">
      <div className="[word-break:break-word] flex flex-col font-['Montserrat:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#949494] text-[24px] text-left tracking-[-0.36px] whitespace-nowrap" role="link" tabIndex="0">
        <p className="cursor-pointer leading-[36px]">Tops</p>
      </div>
    </a>
  );
}

function ATabitem3() {
  return (
    <a className="content-stretch cursor-pointer flex flex-col items-start relative shrink-0" href="https://dirtycoins.vn/#coll-tab-4" target="_blank" data-name="a.tabitem">
      <div className="[word-break:break-word] flex flex-col font-['Montserrat:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#949494] text-[24px] text-left tracking-[-0.36px] whitespace-nowrap" role="link" tabIndex="0">
        <p className="cursor-pointer leading-[36px]">Bottoms</p>
      </div>
    </a>
  );
}

function ATabitem4() {
  return (
    <a className="content-stretch cursor-pointer flex flex-col items-start relative shrink-0" href="https://dirtycoins.vn/#coll-tab-5" target="_blank" data-name="a.tabitem">
      <div className="[word-break:break-word] flex flex-col font-['Montserrat:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#949494] text-[24px] text-left tracking-[-0.36px] whitespace-nowrap" role="link" tabIndex="0">
        <p className="cursor-pointer leading-[36px]">Accessories</p>
      </div>
    </a>
  );
}

function ATabitem5() {
  return (
    <a className="content-stretch cursor-pointer flex flex-col items-start relative shrink-0" href="https://dirtycoins.vn/#coll-tab-6" target="_blank" data-name="a.tabitem">
      <div className="[word-break:break-word] flex flex-col font-['Montserrat:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#949494] text-[24px] text-left tracking-[-0.36px] whitespace-nowrap" role="link" tabIndex="0">
        <p className="cursor-pointer leading-[36px]">Bags</p>
      </div>
    </a>
  );
}

function DivTablist() {
  return (
    <div className="content-stretch flex gap-[40px] h-full items-center overflow-auto relative shrink-0" data-name="div.tablist">
      <ATabitem />
      <ATabitem1 />
      <ATabitem2 />
      <ATabitem3 />
      <ATabitem4 />
      <ATabitem5 />
    </div>
  );
}

function DivSHeadingRight() {
  return (
    <div className="content-stretch flex items-start justify-end max-w-[1263px] pl-[443.22px] relative self-stretch shrink-0" data-name="div.s-heading--right">
      <DivTablist />
    </div>
  );
}

function DivSHeading() {
  return (
    <div className="content-stretch flex h-[42px] items-start justify-between relative shrink-0 w-full" data-name="div.s-heading">
      <DivSHeadingLeft />
      <DivSHeadingRight />
    </div>
  );
}

function AoThunDirtyCoinsSoccerJerseySparkle() {
  return (
    <div className="h-[452.09px] relative shrink-0 w-[361.59px]" data-name="Áo Thun DirtyCoins Soccer Jersey Sparkle">
      <div aria-hidden className="absolute inset-0 pointer-events-none">
        <div className="absolute bg-white inset-0" />
        <div className="absolute inset-0 overflow-hidden">
          <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgAoThunDirtyCoinsSoccerJerseySparkle} />
        </div>
      </div>
    </div>
  );
}

function DivProductLoopImg() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="div.product-loop--img">
      <AoThunDirtyCoinsSoccerJerseySparkle />
    </div>
  );
}

function Span() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="span">
      <div className="[word-break:break-word] flex flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#272727] text-[14px] text-center whitespace-nowrap">
        <p className="leading-[21px]">S</p>
      </div>
    </div>
  );
}

function Span1() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="span">
      <div className="[word-break:break-word] flex flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#272727] text-[14px] text-center whitespace-nowrap">
        <p className="leading-[21px]">M</p>
      </div>
    </div>
  );
}

function Span2() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="span">
      <div className="[word-break:break-word] flex flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#272727] text-[14px] text-center whitespace-nowrap">
        <p className="leading-[21px]">L</p>
      </div>
    </div>
  );
}

function Span3() {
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
          <div className="aspect-[35/35] content-stretch flex items-center justify-center min-w-[35px] pl-[13.18px] pr-[13.19px] py-[7px] relative shrink-0" data-name="Component 2">
            <Span />
          </div>
          <div className="aspect-[35/35] content-stretch flex items-center justify-center min-w-[35px] px-[10.81px] py-[7px] relative shrink-0" data-name="Component 2">
            <Span1 />
          </div>
          <div className="aspect-[35/35] content-stretch flex items-center justify-center min-w-[35px] pl-[13.37px] pr-[13.38px] py-[7px] relative shrink-0" data-name="Component 2">
            <Span2 />
          </div>
          <div className="aspect-[35/35] content-stretch flex items-center justify-center min-w-[35px] px-[8.92px] py-[7px] relative shrink-0" data-name="Component 2">
            <Span3 />
          </div>
        </div>
      </div>
    </div>
  );
}

function XemSize() {
  return (
    <div className="bg-white content-stretch flex items-center justify-center relative rounded-[24px] shrink-0" data-name="Xem Size">
      <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Component 3">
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
        <p className="leading-[21px]">595.000 VND</p>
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
      <div className="bg-white flex-[1_0_0] h-full min-w-px relative rounded-[18px]" data-name="span.swatch-bg--color" />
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
        <a className="[word-break:break-word] flex flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#231f20] text-[0px] tracking-[-0.78px] w-full" href="https://dirtycoins.vn/products/ao-thun-dirtycoins-soccer-jersey-sparkle" target="_blank">
          <p className="cursor-pointer leading-[18.2px] text-[14px]">Áo Thun DirtyCoins Soccer Jersey Sparkle</p>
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

function DivProductLoop() {
  return (
    <div className="absolute bottom-[571.28px] content-stretch flex flex-col items-start left-0 max-w-[361.6000061035156px] top-0" data-name="div.product-loop">
      <DivProductLoopWrap />
    </div>
  );
}

function AoThunDirtyCoinsSoccerJerseyYoth() {
  return (
    <div className="h-[452.09px] relative shrink-0 w-[361.59px]" data-name="Áo Thun DirtyCoins Soccer Jersey YOTH">
      <div aria-hidden className="absolute inset-0 pointer-events-none">
        <div className="absolute bg-white inset-0" />
        <div className="absolute inset-0 overflow-hidden">
          <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgAoThunDirtyCoinsSoccerJerseyYoth} />
        </div>
      </div>
    </div>
  );
}

function DivProductLoopImg1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="div.product-loop--img">
      <AoThunDirtyCoinsSoccerJerseyYoth />
    </div>
  );
}

function Span4() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="span">
      <div className="[word-break:break-word] flex flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#272727] text-[14px] text-center whitespace-nowrap">
        <p className="leading-[21px]">S</p>
      </div>
    </div>
  );
}

function Span5() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="span">
      <div className="[word-break:break-word] flex flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#272727] text-[14px] text-center whitespace-nowrap">
        <p className="leading-[21px]">M</p>
      </div>
    </div>
  );
}

function Span6() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="span">
      <div className="[word-break:break-word] flex flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#272727] text-[14px] text-center whitespace-nowrap">
        <p className="leading-[21px]">L</p>
      </div>
    </div>
  );
}

function Span7() {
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
          <div className="aspect-[35/35] content-stretch flex items-center justify-center min-w-[35px] pl-[13.19px] pr-[13.18px] py-[7px] relative shrink-0" data-name="Component 2">
            <Span4 />
          </div>
          <div className="aspect-[35/35] content-stretch flex items-center justify-center min-w-[35px] px-[10.81px] py-[7px] relative shrink-0" data-name="Component 2">
            <Span5 />
          </div>
          <div className="aspect-[35/35] content-stretch flex items-center justify-center min-w-[35px] pl-[13.38px] pr-[13.37px] py-[7px] relative shrink-0" data-name="Component 2">
            <Span6 />
          </div>
          <div className="aspect-[35/35] content-stretch flex items-center justify-center min-w-[35px] px-[8.92px] py-[7px] relative shrink-0" data-name="Component 2">
            <Span7 />
          </div>
        </div>
      </div>
    </div>
  );
}

function XemSize1() {
  return (
    <div className="bg-white content-stretch flex items-center justify-center relative rounded-[24px] shrink-0" data-name="Xem Size">
      <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Component 3">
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
        <p className="leading-[21px]">620.000 VND</p>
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
      <div className="bg-black flex-[1_0_0] h-full min-w-px relative rounded-[18px]" data-name="span.swatch-bg--color" />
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
        <a className="[word-break:break-word] flex flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#231f20] text-[0px] tracking-[-0.78px] w-full" href="https://dirtycoins.vn/products/ao-thun-dirtycoins-soccer-jersey-sparkle" target="_blank">
          <p className="cursor-pointer leading-[18.2px] text-[14px]">Áo Thun DirtyCoins Soccer Jersey YOTH</p>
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

function DivProductLoop1() {
  return (
    <div className="absolute bottom-[571.28px] content-stretch flex flex-col items-start left-[369.59px] max-w-[361.6000061035156px] top-0" data-name="div.product-loop">
      <DivProductLoopWrap1 />
    </div>
  );
}

function AoThunDirtyCoinsSoccerJerseyBoldStripe() {
  return (
    <div className="h-[452.09px] relative shrink-0 w-[361.59px]" data-name="Áo Thun DirtyCoins Soccer Jersey Bold Stripe">
      <div aria-hidden className="absolute inset-0 pointer-events-none">
        <div className="absolute bg-white inset-0" />
        <div className="absolute inset-0 overflow-hidden">
          <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgAoThunDirtyCoinsSoccerJerseyBoldStripe} />
        </div>
      </div>
    </div>
  );
}

function DivProductLoopImg2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="div.product-loop--img">
      <AoThunDirtyCoinsSoccerJerseyBoldStripe />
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

function Span12() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="span">
      <div className="[word-break:break-word] flex flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#767676] text-[14px] text-center whitespace-nowrap">
        <p className="leading-[21px]">XXL</p>
      </div>
    </div>
  );
}

function DivProductLoopSwatch4() {
  return (
    <div className="h-full relative shrink-0" data-name="div.product-loop--swatch">
      <div className="overflow-auto rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[8px] items-start p-[6px] relative size-full">
          <div className="aspect-[35/35] content-stretch flex items-center justify-center min-w-[35px] pl-[13.19px] pr-[13.18px] py-[7px] relative shrink-0" data-name="Component 2">
            <Span8 />
          </div>
          <div className="aspect-[35/35] content-stretch flex items-center justify-center min-w-[35px] pl-[10.82px] pr-[10.8px] py-[7px] relative shrink-0" data-name="Component 2">
            <Span9 />
          </div>
          <div className="aspect-[35/35] content-stretch flex items-center justify-center min-w-[35px] pl-[13.38px] pr-[13.37px] py-[7px] relative shrink-0" data-name="Component 2">
            <Span10 />
          </div>
          <div className="aspect-[35/35] content-stretch flex items-center justify-center min-w-[35px] pl-[8.93px] pr-[8.91px] py-[7px] relative shrink-0" data-name="Component 2">
            <Span11 />
          </div>
          <div className="aspect-[35/35] content-stretch flex items-center justify-center min-w-[35px] pl-[4.49px] pr-[4.48px] py-[7px] relative shrink-0" data-name="Component 2">
            <Span12 />
          </div>
        </div>
      </div>
    </div>
  );
}

function XemSize2() {
  return (
    <div className="bg-white content-stretch flex items-center justify-center relative rounded-[24px] shrink-0" data-name="Xem Size">
      <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Component 3">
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
        <p className="leading-[21px]">615.000 VND</p>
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
      <div className="bg-[#1e0d7c] flex-[1_0_0] h-full min-w-px relative rounded-[18px]" data-name="span.swatch-bg--color" />
    </div>
  );
}

function DivProductLoopSwatch5() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="div.product-loop--swatch">
      <DivSwatchItem2 />
    </div>
  );
}

function DivProductLoopBody2() {
  return (
    <div className="content-stretch flex flex-col gap-[6px] items-start relative shrink-0 w-full" data-name="div.product-loop--body">
      <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-name="Component 4">
        <a className="[word-break:break-word] flex flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#231f20] text-[0px] tracking-[-0.78px] w-full" href="https://dirtycoins.vn/products/ao-thun-dirtycoins-soccer-jersey-sparkle" target="_blank">
          <p className="cursor-pointer leading-[18.2px] text-[14px]" role="link" tabIndex="0">
            Áo Thun DirtyCoins Soccer Jersey Bold Stripe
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

function DivProductLoop2() {
  return (
    <div className="absolute bottom-[571.28px] content-stretch flex flex-col items-start left-[739.19px] max-w-[361.6000061035156px] top-0" data-name="div.product-loop">
      <DivProductLoopWrap2 />
    </div>
  );
}

function AoThunDirtyCoinsSoccerJerseyChecker() {
  return (
    <div className="h-[452.09px] relative shrink-0 w-[361.59px]" data-name="Áo Thun DirtyCoins Soccer Jersey Checker">
      <div aria-hidden className="absolute inset-0 pointer-events-none">
        <div className="absolute bg-white inset-0" />
        <div className="absolute inset-0 overflow-hidden">
          <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgAoThunDirtyCoinsSoccerJerseyChecker} />
        </div>
      </div>
    </div>
  );
}

function DivProductLoopImg3() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="div.product-loop--img">
      <AoThunDirtyCoinsSoccerJerseyChecker />
    </div>
  );
}

function Span13() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="span">
      <div className="[word-break:break-word] flex flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#272727] text-[14px] text-center whitespace-nowrap">
        <p className="leading-[21px]">S</p>
      </div>
    </div>
  );
}

function Span14() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="span">
      <div className="[word-break:break-word] flex flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#272727] text-[14px] text-center whitespace-nowrap">
        <p className="leading-[21px]">M</p>
      </div>
    </div>
  );
}

function Span15() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="span">
      <div className="[word-break:break-word] flex flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#272727] text-[14px] text-center whitespace-nowrap">
        <p className="leading-[21px]">L</p>
      </div>
    </div>
  );
}

function Span16() {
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
          <div className="aspect-[35/35] content-stretch flex items-center justify-center min-w-[35px] pl-[13.19px] pr-[13.18px] py-[7px] relative shrink-0" data-name="Component 2">
            <Span13 />
          </div>
          <div className="aspect-[35/35] content-stretch flex items-center justify-center min-w-[35px] px-[10.81px] py-[7px] relative shrink-0" data-name="Component 2">
            <Span14 />
          </div>
          <div className="aspect-[35/35] content-stretch flex items-center justify-center min-w-[35px] pl-[13.37px] pr-[13.38px] py-[7px] relative shrink-0" data-name="Component 2">
            <Span15 />
          </div>
          <div className="aspect-[35/35] content-stretch flex items-center justify-center min-w-[35px] px-[8.92px] py-[7px] relative shrink-0" data-name="Component 2">
            <Span16 />
          </div>
        </div>
      </div>
    </div>
  );
}

function XemSize3() {
  return (
    <div className="bg-white content-stretch flex items-center justify-center relative rounded-[24px] shrink-0" data-name="Xem Size">
      <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Component 3">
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
        <p className="leading-[21px]">585.000 VND</p>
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

function DivSwatchItem3() {
  return (
    <div className="bg-white content-stretch flex items-start justify-center p-px relative rounded-[20px] shrink-0 size-[20px]" data-name="div.swatch-item">
      <div aria-hidden className="absolute border border-black border-solid inset-0 pointer-events-none rounded-[20px]" />
      <div className="bg-[#bc3943] flex-[1_0_0] h-full min-w-px relative rounded-[18px]" data-name="span.swatch-bg--color" />
    </div>
  );
}

function DivProductLoopSwatch7() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="div.product-loop--swatch">
      <DivSwatchItem3 />
    </div>
  );
}

function DivProductLoopBody3() {
  return (
    <div className="content-stretch flex flex-col gap-[6px] items-start relative shrink-0 w-full" data-name="div.product-loop--body">
      <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-name="Component 4">
        <a className="[word-break:break-word] flex flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#231f20] text-[0px] tracking-[-0.78px] w-full" href="https://dirtycoins.vn/products/ao-thun-dirtycoins-soccer-jersey-sparkle" target="_blank">
          <p className="cursor-pointer leading-[18.2px] text-[14px]" role="link" tabIndex="0">
            Áo Thun DirtyCoins Soccer Jersey Checker
          </p>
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

function DivProductLoop3() {
  return (
    <div className="absolute bottom-[571.28px] content-stretch flex flex-col items-start left-[1108.78px] max-w-[361.6000061035156px] top-0" data-name="div.product-loop">
      <DivProductLoopWrap3 />
    </div>
  );
}

function AoThunDirtyCoinsSoccerJerseyStreetCult() {
  return (
    <div className="h-[452.09px] relative shrink-0 w-[361.59px]" data-name="Áo Thun DirtyCoins Soccer Jersey Street Cult">
      <div aria-hidden className="absolute inset-0 pointer-events-none">
        <div className="absolute bg-white inset-0" />
        <div className="absolute inset-0 overflow-hidden">
          <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgAoThunDirtyCoinsSoccerJerseyStreetCult} />
        </div>
      </div>
    </div>
  );
}

function DivProductLoopImg4() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="div.product-loop--img">
      <AoThunDirtyCoinsSoccerJerseyStreetCult />
    </div>
  );
}

function Span17() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="span">
      <div className="[word-break:break-word] flex flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#272727] text-[14px] text-center whitespace-nowrap">
        <p className="leading-[21px]">S</p>
      </div>
    </div>
  );
}

function Span18() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="span">
      <div className="[word-break:break-word] flex flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#272727] text-[14px] text-center whitespace-nowrap">
        <p className="leading-[21px]">M</p>
      </div>
    </div>
  );
}

function Span19() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="span">
      <div className="[word-break:break-word] flex flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#272727] text-[14px] text-center whitespace-nowrap">
        <p className="leading-[21px]">L</p>
      </div>
    </div>
  );
}

function Span20() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="span">
      <div className="[word-break:break-word] flex flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#272727] text-[14px] text-center whitespace-nowrap">
        <p className="leading-[21px]">XL</p>
      </div>
    </div>
  );
}

function Span21() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="span">
      <div className="[word-break:break-word] flex flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#272727] text-[14px] text-center whitespace-nowrap">
        <p className="leading-[21px]">XXL</p>
      </div>
    </div>
  );
}

function DivProductLoopSwatch8() {
  return (
    <div className="h-full relative shrink-0" data-name="div.product-loop--swatch">
      <div className="overflow-auto rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[8px] items-start p-[6px] relative size-full">
          <div className="aspect-[35/35] content-stretch flex items-center justify-center min-w-[35px] pl-[13.19px] pr-[13.18px] py-[7px] relative shrink-0" data-name="Component 2">
            <Span17 />
          </div>
          <div className="aspect-[35/35] content-stretch flex items-center justify-center min-w-[35px] px-[10.81px] py-[7px] relative shrink-0" data-name="Component 2">
            <Span18 />
          </div>
          <div className="aspect-[35/35] content-stretch flex items-center justify-center min-w-[35px] pl-[13.38px] pr-[13.37px] py-[7px] relative shrink-0" data-name="Component 2">
            <Span19 />
          </div>
          <div className="aspect-[35/35] content-stretch flex items-center justify-center min-w-[35px] px-[8.92px] py-[7px] relative shrink-0" data-name="Component 2">
            <Span20 />
          </div>
          <div className="aspect-[35/35] content-stretch flex items-center justify-center min-w-[35px] pl-[4.49px] pr-[4.48px] py-[7px] relative shrink-0" data-name="Component 2">
            <Span21 />
          </div>
        </div>
      </div>
    </div>
  );
}

function XemSize4() {
  return (
    <div className="bg-white content-stretch flex items-center justify-center relative rounded-[24px] shrink-0" data-name="Xem Size">
      <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Component 3">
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
      <DivProductLoopAction4 />
    </div>
  );
}

function DivPriceCurrent4() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative" data-name="div.price-current">
      <div className="[word-break:break-word] flex flex-col font-['Montserrat:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#231f20] text-[14px] w-full">
        <p className="leading-[21px]">585.000 VND</p>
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

function DivSwatchItem4() {
  return (
    <div className="bg-white content-stretch flex items-start justify-center p-px relative rounded-[20px] shrink-0 size-[20px]" data-name="div.swatch-item">
      <div aria-hidden className="absolute border border-black border-solid inset-0 pointer-events-none rounded-[20px]" />
      <div className="bg-[#f6f53a] flex-[1_0_0] h-full min-w-px relative rounded-[18px]" data-name="span.swatch-bg--color" />
    </div>
  );
}

function DivProductLoopSwatch9() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="div.product-loop--swatch">
      <DivSwatchItem4 />
    </div>
  );
}

function DivProductLoopBody4() {
  return (
    <div className="content-stretch flex flex-col gap-[6px] items-start relative shrink-0 w-full" data-name="div.product-loop--body">
      <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-name="Component 4">
        <a className="[word-break:break-word] flex flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#231f20] text-[0px] tracking-[-0.78px] w-full" href="https://dirtycoins.vn/products/ao-thun-dirtycoins-soccer-jersey-sparkle" target="_blank">
          <p className="cursor-pointer leading-[18.2px] text-[14px]" role="link" tabIndex="0">
            Áo Thun DirtyCoins Soccer Jersey Street Cult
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

function DivProductLoop4() {
  return (
    <div className="absolute bottom-[571.28px] content-stretch flex flex-col items-start left-[1478.38px] max-w-[361.6000061035156px] top-0" data-name="div.product-loop">
      <DivProductLoopWrap4 />
    </div>
  );
}

function AoThunSoccerJerseyDicoSeven() {
  return (
    <div className="h-[452.09px] relative shrink-0 w-[361.59px]" data-name="Áo Thun Soccer Jersey Dico Seven">
      <div aria-hidden className="absolute inset-0 pointer-events-none">
        <div className="absolute bg-white inset-0" />
        <div className="absolute inset-0 overflow-hidden">
          <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgAoThunSoccerJerseyDicoSeven} />
        </div>
      </div>
    </div>
  );
}

function DivProductLoopImg5() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="div.product-loop--img">
      <AoThunSoccerJerseyDicoSeven />
    </div>
  );
}

function Span22() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="span">
      <div className="[word-break:break-word] flex flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#767676] text-[14px] text-center whitespace-nowrap">
        <p className="leading-[21px]">S</p>
      </div>
    </div>
  );
}

function Span23() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="span">
      <div className="[word-break:break-word] flex flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#272727] text-[14px] text-center whitespace-nowrap">
        <p className="leading-[21px]">M</p>
      </div>
    </div>
  );
}

function Span24() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="span">
      <div className="[word-break:break-word] flex flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#272727] text-[14px] text-center whitespace-nowrap">
        <p className="leading-[21px]">L</p>
      </div>
    </div>
  );
}

function Span25() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="span">
      <div className="[word-break:break-word] flex flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#767676] text-[14px] text-center whitespace-nowrap">
        <p className="leading-[21px]">XL</p>
      </div>
    </div>
  );
}

function DivProductLoopSwatch10() {
  return (
    <div className="h-full relative shrink-0" data-name="div.product-loop--swatch">
      <div className="overflow-auto rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[8px] items-start p-[6px] relative size-full">
          <div className="aspect-[35/35] content-stretch flex items-center justify-center min-w-[35px] pl-[13.18px] pr-[13.19px] py-[7px] relative shrink-0" data-name="Component 2">
            <Span22 />
          </div>
          <div className="aspect-[35/35] content-stretch flex items-center justify-center min-w-[35px] px-[10.81px] py-[7px] relative shrink-0" data-name="Component 2">
            <Span23 />
          </div>
          <div className="aspect-[35/35] content-stretch flex items-center justify-center min-w-[35px] pl-[13.37px] pr-[13.38px] py-[7px] relative shrink-0" data-name="Component 2">
            <Span24 />
          </div>
          <div className="aspect-[35/35] content-stretch flex items-center justify-center min-w-[35px] px-[8.92px] py-[7px] relative shrink-0" data-name="Component 2">
            <Span25 />
          </div>
        </div>
      </div>
    </div>
  );
}

function XemSize5() {
  return (
    <div className="bg-white content-stretch flex items-center justify-center relative rounded-[24px] shrink-0" data-name="Xem Size">
      <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Component 3">
        <div className="absolute inset-1/4" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
            <path d={svgPaths.pc713b80} fill="var(--fill-0, black)" id="Vector" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function DivProductLoopBtn5() {
  return (
    <div className="absolute content-stretch flex items-center justify-center right-0 size-[35px] top-[-35px]" data-name="div.product-loop--btn">
      <XemSize5 />
    </div>
  );
}

function DivProductLoopAction5() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0.6)] bottom-[-13.05%] content-stretch flex items-start justify-center left-0 py-[6px] right-0 top-full" data-name="div.product-loop--action">
      <DivProductLoopSwatch10 />
      <DivProductLoopBtn5 />
    </div>
  );
}

function DivProductLoopHead5() {
  return (
    <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-name="div.product-loop--head">
      <DivProductLoopImg5 />
      <DivProductLoopAction5 />
    </div>
  );
}

function DivPriceCurrent5() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative" data-name="div.price-current">
      <div className="[word-break:break-word] flex flex-col font-['Montserrat:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#231f20] text-[14px] w-full">
        <p className="leading-[21px]">599.000 VND</p>
      </div>
    </div>
  );
}

function DivProductLoopPrices5() {
  return (
    <div className="content-center flex flex-wrap items-center relative shrink-0 w-full" data-name="div.product-loop--prices">
      <DivPriceCurrent5 />
    </div>
  );
}

function DivSwatchItem5() {
  return (
    <div className="bg-white content-stretch flex items-start justify-center p-px relative rounded-[20px] shrink-0 size-[20px]" data-name="div.swatch-item">
      <div aria-hidden className="absolute border border-black border-solid inset-0 pointer-events-none rounded-[20px]" />
      <div className="bg-[#be0101] flex-[1_0_0] h-full min-w-px relative rounded-[18px]" data-name="span.swatch-bg--color" />
    </div>
  );
}

function DivProductLoopSwatch11() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="div.product-loop--swatch">
      <DivSwatchItem5 />
    </div>
  );
}

function DivProductLoopBody5() {
  return (
    <div className="content-stretch flex flex-col gap-[6px] items-start relative shrink-0 w-full" data-name="div.product-loop--body">
      <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-name="Component 4">
        <a className="[word-break:break-word] flex flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#231f20] text-[0px] tracking-[-0.78px] w-full" href="https://dirtycoins.vn/products/ao-thun-dirtycoins-soccer-jersey-sparkle" target="_blank">
          <p className="cursor-pointer leading-[18.2px] text-[14px]" role="link" tabIndex="0">
            Áo Thun Soccer Jersey Dico Seven
          </p>
        </a>
      </div>
      <DivProductLoopPrices5 />
      <DivProductLoopSwatch11 />
    </div>
  );
}

function DivProductLoopWrap5() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-[361.59px]" data-name="div.product-loop--wrap">
      <DivProductLoopHead5 />
      <DivProductLoopBody5 />
    </div>
  );
}

function DivProductLoop5() {
  return (
    <div className="absolute bottom-[-0.01px] content-stretch flex flex-col items-start left-0 max-w-[361.6000061035156px] top-[571.29px]" data-name="div.product-loop">
      <DivProductLoopWrap5 />
    </div>
  );
}

function AoThunTayDaiRaglanDCxRsFadedPrint() {
  return (
    <div className="h-[452.09px] relative shrink-0 w-[361.59px]" data-name="Áo Thun Tay Dài Raglan DCxRS Faded Print">
      <div aria-hidden className="absolute inset-0 pointer-events-none">
        <div className="absolute bg-white inset-0" />
        <div className="absolute inset-0 overflow-hidden">
          <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgAoThunTayDaiRaglanDCxRsFadedPrint} />
        </div>
      </div>
    </div>
  );
}

function DivProductLoopImg6() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="div.product-loop--img">
      <AoThunTayDaiRaglanDCxRsFadedPrint />
    </div>
  );
}

function Span26() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="span">
      <div className="[word-break:break-word] flex flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#272727] text-[14px] text-center whitespace-nowrap">
        <p className="leading-[21px]">M</p>
      </div>
    </div>
  );
}

function Span27() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="span">
      <div className="[word-break:break-word] flex flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#272727] text-[14px] text-center whitespace-nowrap">
        <p className="leading-[21px]">L</p>
      </div>
    </div>
  );
}

function Span28() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="span">
      <div className="[word-break:break-word] flex flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#272727] text-[14px] text-center whitespace-nowrap">
        <p className="leading-[21px]">XL</p>
      </div>
    </div>
  );
}

function DivProductLoopSwatch12() {
  return (
    <div className="h-full relative shrink-0" data-name="div.product-loop--swatch">
      <div className="overflow-auto rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[8px] items-start p-[6px] relative size-full">
          <div className="aspect-[35/35] content-stretch flex items-center justify-center min-w-[35px] px-[10.81px] py-[7px] relative shrink-0" data-name="Component 2">
            <Span26 />
          </div>
          <div className="aspect-[35/35] content-stretch flex items-center justify-center min-w-[35px] pl-[13.38px] pr-[13.37px] py-[7px] relative shrink-0" data-name="Component 2">
            <Span27 />
          </div>
          <div className="aspect-[35/35] content-stretch flex items-center justify-center min-w-[35px] px-[8.92px] py-[7px] relative shrink-0" data-name="Component 2">
            <Span28 />
          </div>
        </div>
      </div>
    </div>
  );
}

function XemSize6() {
  return (
    <div className="bg-white content-stretch flex items-center justify-center relative rounded-[24px] shrink-0" data-name="Xem Size">
      <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Component 3">
        <div className="absolute inset-1/4" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
            <path d={svgPaths.pc713b80} fill="var(--fill-0, black)" id="Vector" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function DivProductLoopBtn6() {
  return (
    <div className="absolute content-stretch flex items-center justify-center right-[-0.01px] size-[35px] top-[-35px]" data-name="div.product-loop--btn">
      <XemSize6 />
    </div>
  );
}

function DivProductLoopAction6() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0.6)] bottom-[-13.05%] content-stretch flex items-start justify-center left-0 py-[6px] right-0 top-full" data-name="div.product-loop--action">
      <DivProductLoopSwatch12 />
      <DivProductLoopBtn6 />
    </div>
  );
}

function DivProductLoopHead6() {
  return (
    <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-name="div.product-loop--head">
      <DivProductLoopImg6 />
      <DivProductLoopAction6 />
    </div>
  );
}

function DivPriceCurrent6() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative" data-name="div.price-current">
      <div className="[word-break:break-word] flex flex-col font-['Montserrat:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#231f20] text-[14px] w-full">
        <p className="leading-[21px]">599.000 VND</p>
      </div>
    </div>
  );
}

function DivProductLoopPrices6() {
  return (
    <div className="content-center flex flex-wrap items-center relative shrink-0 w-full" data-name="div.product-loop--prices">
      <DivPriceCurrent6 />
    </div>
  );
}

function DivSwatchItem6() {
  return (
    <div className="bg-white content-stretch flex items-start justify-center p-px relative rounded-[20px] shrink-0 size-[20px]" data-name="div.swatch-item">
      <div aria-hidden className="absolute border border-black border-solid inset-0 pointer-events-none rounded-[20px]" />
      <div className="bg-black flex-[1_0_0] h-full min-w-px relative rounded-[18px]" data-name="span.swatch-bg--color" />
    </div>
  );
}

function DivSwatchItem7() {
  return (
    <div className="bg-white content-stretch flex items-start justify-center p-px relative rounded-[20px] shrink-0 size-[20px]" data-name="div.swatch-item">
      <div aria-hidden className="absolute border border-[#dbdbdb] border-solid inset-0 pointer-events-none rounded-[20px]" />
      <div className="bg-[#bc3943] flex-[1_0_0] h-full min-w-px relative rounded-[18px]" data-name="span.swatch-bg--color" />
    </div>
  );
}

function DivProductLoopSwatch13() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0 w-full" data-name="div.product-loop--swatch">
      <DivSwatchItem6 />
      <DivSwatchItem7 />
    </div>
  );
}

function DivProductLoopBody6() {
  return (
    <div className="content-stretch flex flex-col gap-[6px] items-start relative shrink-0 w-full" data-name="div.product-loop--body">
      <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-name="Component 4">
        <a className="[word-break:break-word] flex flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#231f20] text-[0px] tracking-[-0.78px] w-full" href="https://dirtycoins.vn/products/ao-thun-dirtycoins-soccer-jersey-sparkle" target="_blank">
          <p className="cursor-pointer leading-[18.2px] text-[14px]" role="link" tabIndex="0">
            Áo Thun Tay Dài Raglan DCxRS Faded Print
          </p>
        </a>
      </div>
      <DivProductLoopPrices6 />
      <DivProductLoopSwatch13 />
    </div>
  );
}

function DivProductLoopWrap6() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-[361.59px]" data-name="div.product-loop--wrap">
      <DivProductLoopHead6 />
      <DivProductLoopBody6 />
    </div>
  );
}

function DivProductLoop6() {
  return (
    <div className="absolute bottom-[-0.01px] content-stretch flex flex-col items-start left-[369.59px] max-w-[361.6000061035156px] top-[571.29px]" data-name="div.product-loop">
      <DivProductLoopWrap6 />
    </div>
  );
}

function AoThunDicoPuppiesGolfClub() {
  return (
    <div className="h-[452.09px] relative shrink-0 w-[361.59px]" data-name="Áo thun Dico Puppies Golf Club">
      <div aria-hidden className="absolute inset-0 pointer-events-none">
        <div className="absolute bg-white inset-0" />
        <div className="absolute inset-0 overflow-hidden">
          <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgAoThunDicoPuppiesGolfClub} />
        </div>
      </div>
    </div>
  );
}

function DivProductLoopImg7() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="div.product-loop--img">
      <AoThunDicoPuppiesGolfClub />
    </div>
  );
}

function SpanBadgeNew() {
  return (
    <div className="content-stretch flex items-center justify-center py-[4px] relative rounded-[9999px] shrink-0" data-name="span.badge-new">
      <div className="[word-break:break-word] flex flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[12px] text-black text-center tracking-[-0.72px] whitespace-nowrap">
        <p className="leading-[18px]">New Arrivals</p>
      </div>
    </div>
  );
}

function DivProductLoopBadges() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-[8px] mix-blend-difference top-[8px]" data-name="div.product-loop--badges">
      <SpanBadgeNew />
    </div>
  );
}

function Span29() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="span">
      <div className="[word-break:break-word] flex flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#272727] text-[14px] text-center whitespace-nowrap">
        <p className="leading-[21px]">S</p>
      </div>
    </div>
  );
}

function Span30() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="span">
      <div className="[word-break:break-word] flex flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#272727] text-[14px] text-center whitespace-nowrap">
        <p className="leading-[21px]">M</p>
      </div>
    </div>
  );
}

function Span31() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="span">
      <div className="[word-break:break-word] flex flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#272727] text-[14px] text-center whitespace-nowrap">
        <p className="leading-[21px]">L</p>
      </div>
    </div>
  );
}

function Span32() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="span">
      <div className="[word-break:break-word] flex flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#272727] text-[14px] text-center whitespace-nowrap">
        <p className="leading-[21px]">XL</p>
      </div>
    </div>
  );
}

function DivProductLoopSwatch14() {
  return (
    <div className="h-full relative shrink-0" data-name="div.product-loop--swatch">
      <div className="overflow-auto rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[8px] items-start p-[6px] relative size-full">
          <div className="aspect-[35/35] content-stretch flex items-center justify-center min-w-[35px] pl-[13.19px] pr-[13.18px] py-[7px] relative shrink-0" data-name="Component 2">
            <Span29 />
          </div>
          <div className="aspect-[35/35] content-stretch flex items-center justify-center min-w-[35px] pl-[10.82px] pr-[10.8px] py-[7px] relative shrink-0" data-name="Component 2">
            <Span30 />
          </div>
          <div className="aspect-[35/35] content-stretch flex items-center justify-center min-w-[35px] pl-[13.38px] pr-[13.37px] py-[7px] relative shrink-0" data-name="Component 2">
            <Span31 />
          </div>
          <div className="aspect-[35/35] content-stretch flex items-center justify-center min-w-[35px] pl-[8.93px] pr-[8.91px] py-[7px] relative shrink-0" data-name="Component 2">
            <Span32 />
          </div>
        </div>
      </div>
    </div>
  );
}

function XemSize7() {
  return (
    <div className="bg-white content-stretch flex items-center justify-center relative rounded-[24px] shrink-0" data-name="Xem Size">
      <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Component 3">
        <div className="absolute inset-1/4" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
            <path d={svgPaths.pc713b80} fill="var(--fill-0, black)" id="Vector" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function DivProductLoopBtn7() {
  return (
    <div className="absolute content-stretch flex items-center justify-center right-0 size-[35px] top-[-35px]" data-name="div.product-loop--btn">
      <XemSize7 />
    </div>
  );
}

function DivProductLoopAction7() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0.6)] bottom-[-13.05%] content-stretch flex items-start justify-center left-0 py-[6px] right-0 top-full" data-name="div.product-loop--action">
      <DivProductLoopSwatch14 />
      <DivProductLoopBtn7 />
    </div>
  );
}

function DivProductLoopHead7() {
  return (
    <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-name="div.product-loop--head">
      <DivProductLoopImg7 />
      <DivProductLoopBadges />
      <DivProductLoopAction7 />
    </div>
  );
}

function DivPriceCurrent7() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative" data-name="div.price-current">
      <div className="[word-break:break-word] flex flex-col font-['Montserrat:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#231f20] text-[14px] w-full">
        <p className="leading-[21px]">520.000 VND</p>
      </div>
    </div>
  );
}

function DivProductLoopPrices7() {
  return (
    <div className="content-center flex flex-wrap items-center relative shrink-0 w-full" data-name="div.product-loop--prices">
      <DivPriceCurrent7 />
    </div>
  );
}

function DivSwatchItem8() {
  return (
    <div className="bg-white content-stretch flex items-start justify-center p-px relative rounded-[20px] shrink-0 size-[20px]" data-name="div.swatch-item">
      <div aria-hidden className="absolute border border-black border-solid inset-0 pointer-events-none rounded-[20px]" />
      <div className="bg-white flex-[1_0_0] h-full min-w-px relative rounded-[18px]" data-name="span.swatch-bg--color" />
    </div>
  );
}

function DivProductLoopSwatch15() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="div.product-loop--swatch">
      <DivSwatchItem8 />
    </div>
  );
}

function DivProductLoopBody7() {
  return (
    <div className="content-stretch flex flex-col gap-[6px] items-start relative shrink-0 w-full" data-name="div.product-loop--body">
      <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-name="Component 4">
        <a className="[word-break:break-word] flex flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#231f20] text-[0px] tracking-[-0.78px] w-full" href="https://dirtycoins.vn/products/ao-thun-dirtycoins-soccer-jersey-sparkle" target="_blank">
          <p className="cursor-pointer leading-[18.2px] text-[14px]" role="link" tabIndex="0">
            Áo thun Dico Puppies Golf Club
          </p>
        </a>
      </div>
      <DivProductLoopPrices7 />
      <DivProductLoopSwatch15 />
    </div>
  );
}

function DivProductLoopWrap7() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-[361.59px]" data-name="div.product-loop--wrap">
      <DivProductLoopHead7 />
      <DivProductLoopBody7 />
    </div>
  );
}

function DivProductLoop7() {
  return (
    <div className="absolute bottom-[-0.01px] content-stretch flex flex-col items-start left-[739.19px] max-w-[361.6000061035156px] top-[571.29px]" data-name="div.product-loop">
      <DivProductLoopWrap7 />
    </div>
  );
}

function AoThunDicoFluffyWavyLogo() {
  return (
    <div className="h-[452.09px] relative shrink-0 w-[361.59px]" data-name="Áo thun Dico Fluffy Wavy Logo">
      <div aria-hidden className="absolute inset-0 pointer-events-none">
        <div className="absolute bg-white inset-0" />
        <div className="absolute inset-0 overflow-hidden">
          <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgAoThunDicoFluffyWavyLogo} />
        </div>
      </div>
    </div>
  );
}

function DivProductLoopImg8() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="div.product-loop--img">
      <AoThunDicoFluffyWavyLogo />
    </div>
  );
}

function SpanBadgeNew1() {
  return (
    <div className="content-stretch flex items-center justify-center py-[4px] relative rounded-[9999px] shrink-0" data-name="span.badge-new">
      <div className="[word-break:break-word] flex flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[12px] text-black text-center tracking-[-0.72px] whitespace-nowrap">
        <p className="leading-[18px]">New Arrivals</p>
      </div>
    </div>
  );
}

function DivProductLoopBadges1() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-[8px] mix-blend-difference top-[8px]" data-name="div.product-loop--badges">
      <SpanBadgeNew1 />
    </div>
  );
}

function Span33() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="span">
      <div className="[word-break:break-word] flex flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#272727] text-[14px] text-center whitespace-nowrap">
        <p className="leading-[21px]">S</p>
      </div>
    </div>
  );
}

function Span34() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="span">
      <div className="[word-break:break-word] flex flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#272727] text-[14px] text-center whitespace-nowrap">
        <p className="leading-[21px]">M</p>
      </div>
    </div>
  );
}

function Span35() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="span">
      <div className="[word-break:break-word] flex flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#272727] text-[14px] text-center whitespace-nowrap">
        <p className="leading-[21px]">L</p>
      </div>
    </div>
  );
}

function Span36() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="span">
      <div className="[word-break:break-word] flex flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#272727] text-[14px] text-center whitespace-nowrap">
        <p className="leading-[21px]">XL</p>
      </div>
    </div>
  );
}

function Span37() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="span">
      <div className="[word-break:break-word] flex flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#767676] text-[14px] text-center whitespace-nowrap">
        <p className="leading-[21px]">XXL</p>
      </div>
    </div>
  );
}

function DivProductLoopSwatch16() {
  return (
    <div className="h-full relative shrink-0" data-name="div.product-loop--swatch">
      <div className="overflow-auto rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[8px] items-start p-[6px] relative size-full">
          <div className="aspect-[35/35] content-stretch flex items-center justify-center min-w-[35px] pl-[13.19px] pr-[13.18px] py-[7px] relative shrink-0" data-name="Component 2">
            <Span33 />
          </div>
          <div className="aspect-[35/35] content-stretch flex items-center justify-center min-w-[35px] px-[10.81px] py-[7px] relative shrink-0" data-name="Component 2">
            <Span34 />
          </div>
          <div className="aspect-[35/35] content-stretch flex items-center justify-center min-w-[35px] pl-[13.37px] pr-[13.38px] py-[7px] relative shrink-0" data-name="Component 2">
            <Span35 />
          </div>
          <div className="aspect-[35/35] content-stretch flex items-center justify-center min-w-[35px] px-[8.92px] py-[7px] relative shrink-0" data-name="Component 2">
            <Span36 />
          </div>
          <div className="aspect-[35/35] content-stretch flex items-center justify-center min-w-[35px] pl-[4.48px] pr-[4.49px] py-[7px] relative shrink-0" data-name="Component 2">
            <Span37 />
          </div>
        </div>
      </div>
    </div>
  );
}

function XemSize8() {
  return (
    <div className="bg-white content-stretch flex items-center justify-center relative rounded-[24px] shrink-0" data-name="Xem Size">
      <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Component 3">
        <div className="absolute inset-1/4" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
            <path d={svgPaths.pc713b80} fill="var(--fill-0, black)" id="Vector" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function DivProductLoopBtn8() {
  return (
    <div className="absolute content-stretch flex items-center justify-center right-[-0.01px] size-[35px] top-[-35px]" data-name="div.product-loop--btn">
      <XemSize8 />
    </div>
  );
}

function DivProductLoopAction8() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0.6)] bottom-[-13.05%] content-stretch flex items-start justify-center left-0 py-[6px] right-0 top-full" data-name="div.product-loop--action">
      <DivProductLoopSwatch16 />
      <DivProductLoopBtn8 />
    </div>
  );
}

function DivProductLoopHead8() {
  return (
    <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-name="div.product-loop--head">
      <DivProductLoopImg8 />
      <DivProductLoopBadges1 />
      <DivProductLoopAction8 />
    </div>
  );
}

function DivPriceCurrent8() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative" data-name="div.price-current">
      <div className="[word-break:break-word] flex flex-col font-['Montserrat:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#231f20] text-[14px] w-full">
        <p className="leading-[21px]">450.000 VND</p>
      </div>
    </div>
  );
}

function DivProductLoopPrices8() {
  return (
    <div className="content-center flex flex-wrap items-center relative shrink-0 w-full" data-name="div.product-loop--prices">
      <DivPriceCurrent8 />
    </div>
  );
}

function DivSwatchItem9() {
  return (
    <div className="bg-white content-stretch flex items-start justify-center p-px relative rounded-[20px] shrink-0 size-[20px]" data-name="div.swatch-item">
      <div aria-hidden className="absolute border border-black border-solid inset-0 pointer-events-none rounded-[20px]" />
      <div className="bg-black flex-[1_0_0] h-full min-w-px relative rounded-[18px]" data-name="span.swatch-bg--color" />
    </div>
  );
}

function DivSwatchItem10() {
  return (
    <div className="bg-white content-stretch flex items-start justify-center p-px relative rounded-[20px] shrink-0 size-[20px]" data-name="div.swatch-item">
      <div aria-hidden className="absolute border border-[#dbdbdb] border-solid inset-0 pointer-events-none rounded-[20px]" />
      <div className="bg-white flex-[1_0_0] h-full min-w-px relative rounded-[18px]" data-name="span.swatch-bg--color" />
    </div>
  );
}

function DivProductLoopSwatch17() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0 w-full" data-name="div.product-loop--swatch">
      <DivSwatchItem9 />
      <DivSwatchItem10 />
    </div>
  );
}

function DivProductLoopBody8() {
  return (
    <div className="content-stretch flex flex-col gap-[6px] items-start relative shrink-0 w-full" data-name="div.product-loop--body">
      <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-name="Component 4">
        <a className="[word-break:break-word] flex flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#231f20] text-[0px] tracking-[-0.78px] w-full" href="https://dirtycoins.vn/products/ao-thun-dirtycoins-soccer-jersey-sparkle" target="_blank">
          <p className="cursor-pointer leading-[18.2px] text-[14px]" role="link" tabIndex="0">
            Áo thun Dico Fluffy Wavy Logo
          </p>
        </a>
      </div>
      <DivProductLoopPrices8 />
      <DivProductLoopSwatch17 />
    </div>
  );
}

function DivProductLoopWrap8() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-[361.59px]" data-name="div.product-loop--wrap">
      <DivProductLoopHead8 />
      <DivProductLoopBody8 />
    </div>
  );
}

function DivProductLoop8() {
  return (
    <div className="absolute bottom-[-0.01px] content-stretch flex flex-col items-start left-[1108.78px] max-w-[361.6000061035156px] top-[571.29px]" data-name="div.product-loop">
      <DivProductLoopWrap8 />
    </div>
  );
}

function AoThunDicoFluffyPrint() {
  return (
    <div className="h-[452.09px] relative shrink-0 w-[361.59px]" data-name="Áo Thun Dico Fluffy Print">
      <div aria-hidden className="absolute inset-0 pointer-events-none">
        <div className="absolute bg-white inset-0" />
        <div className="absolute inset-0 overflow-hidden">
          <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgAoThunDicoFluffyPrint} />
        </div>
      </div>
    </div>
  );
}

function DivProductLoopImg9() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="div.product-loop--img">
      <AoThunDicoFluffyPrint />
    </div>
  );
}

function Span38() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="span">
      <div className="[word-break:break-word] flex flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#272727] text-[14px] text-center whitespace-nowrap">
        <p className="leading-[21px]">S</p>
      </div>
    </div>
  );
}

function Span39() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="span">
      <div className="[word-break:break-word] flex flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#272727] text-[14px] text-center whitespace-nowrap">
        <p className="leading-[21px]">M</p>
      </div>
    </div>
  );
}

function Span40() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="span">
      <div className="[word-break:break-word] flex flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#272727] text-[14px] text-center whitespace-nowrap">
        <p className="leading-[21px]">L</p>
      </div>
    </div>
  );
}

function Span41() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="span">
      <div className="[word-break:break-word] flex flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#272727] text-[14px] text-center whitespace-nowrap">
        <p className="leading-[21px]">XL</p>
      </div>
    </div>
  );
}

function DivProductLoopSwatch18() {
  return (
    <div className="h-full relative shrink-0" data-name="div.product-loop--swatch">
      <div className="overflow-auto rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[8px] items-start p-[6px] relative size-full">
          <div className="aspect-[35/35] content-stretch flex items-center justify-center min-w-[35px] pl-[13.19px] pr-[13.18px] py-[7px] relative shrink-0" data-name="Component 2">
            <Span38 />
          </div>
          <div className="aspect-[35/35] content-stretch flex items-center justify-center min-w-[35px] px-[10.81px] py-[7px] relative shrink-0" data-name="Component 2">
            <Span39 />
          </div>
          <div className="aspect-[35/35] content-stretch flex items-center justify-center min-w-[35px] pl-[13.38px] pr-[13.37px] py-[7px] relative shrink-0" data-name="Component 2">
            <Span40 />
          </div>
          <div className="aspect-[35/35] content-stretch flex items-center justify-center min-w-[35px] px-[8.92px] py-[7px] relative shrink-0" data-name="Component 2">
            <Span41 />
          </div>
        </div>
      </div>
    </div>
  );
}

function XemSize9() {
  return (
    <div className="bg-white content-stretch flex items-center justify-center relative rounded-[24px] shrink-0" data-name="Xem Size">
      <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Component 3">
        <div className="absolute inset-1/4" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
            <path d={svgPaths.pc713b80} fill="var(--fill-0, black)" id="Vector" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function DivProductLoopBtn9() {
  return (
    <div className="absolute content-stretch flex items-center justify-center right-0 size-[35px] top-[-35px]" data-name="div.product-loop--btn">
      <XemSize9 />
    </div>
  );
}

function DivProductLoopAction9() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0.6)] bottom-[-13.05%] content-stretch flex items-start justify-center left-0 py-[6px] right-0 top-full" data-name="div.product-loop--action">
      <DivProductLoopSwatch18 />
      <DivProductLoopBtn9 />
    </div>
  );
}

function DivProductLoopHead9() {
  return (
    <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-name="div.product-loop--head">
      <DivProductLoopImg9 />
      <DivProductLoopAction9 />
    </div>
  );
}

function DivPriceCurrent9() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative" data-name="div.price-current">
      <div className="[word-break:break-word] flex flex-col font-['Montserrat:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#231f20] text-[14px] w-full">
        <p className="leading-[21px]">450.000 VND</p>
      </div>
    </div>
  );
}

function DivProductLoopPrices9() {
  return (
    <div className="content-center flex flex-wrap items-center relative shrink-0 w-full" data-name="div.product-loop--prices">
      <DivPriceCurrent9 />
    </div>
  );
}

function DivSwatchItem11() {
  return (
    <div className="bg-white content-stretch flex items-start justify-center p-px relative rounded-[20px] shrink-0 size-[20px]" data-name="div.swatch-item">
      <div aria-hidden className="absolute border border-black border-solid inset-0 pointer-events-none rounded-[20px]" />
      <div className="bg-black flex-[1_0_0] h-full min-w-px relative rounded-[18px]" data-name="span.swatch-bg--color" />
    </div>
  );
}

function DivProductLoopSwatch19() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="div.product-loop--swatch">
      <DivSwatchItem11 />
    </div>
  );
}

function DivProductLoopBody9() {
  return (
    <div className="content-stretch flex flex-col gap-[6px] items-start relative shrink-0 w-full" data-name="div.product-loop--body">
      <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-name="Component 4">
        <a className="[word-break:break-word] flex flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#231f20] text-[0px] tracking-[-0.78px] w-full" href="https://dirtycoins.vn/products/ao-thun-dirtycoins-soccer-jersey-sparkle" target="_blank">
          <p className="cursor-pointer leading-[18.2px] text-[14px]" role="link" tabIndex="0">
            Áo Thun Dico Fluffy Print
          </p>
        </a>
      </div>
      <DivProductLoopPrices9 />
      <DivProductLoopSwatch19 />
    </div>
  );
}

function DivProductLoopWrap9() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-[361.59px]" data-name="div.product-loop--wrap">
      <DivProductLoopHead9 />
      <DivProductLoopBody9 />
    </div>
  );
}

function DivProductLoop9() {
  return (
    <div className="absolute bottom-[-0.01px] content-stretch flex flex-col items-start left-[1478.38px] max-w-[361.6000061035156px] top-[571.29px]" data-name="div.product-loop">
      <DivProductLoopWrap9 />
    </div>
  );
}

function DivProductsGrid() {
  return (
    <div className="h-[1102.56px] relative shrink-0 w-full" data-name="div.products-grid">
      <DivProductLoop />
      <DivProductLoop1 />
      <DivProductLoop2 />
      <DivProductLoop3 />
      <DivProductLoop4 />
      <DivProductLoop5 />
      <DivProductLoop6 />
      <DivProductLoop7 />
      <DivProductLoop8 />
      <DivProductLoop9 />
    </div>
  );
}

function SpanText() {
  return (
    <div className="relative shrink-0" data-name="span.text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center relative size-full">
        <div className="[word-break:break-word] flex flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[0px] text-black text-center tracking-[-0.78px] whitespace-nowrap" role="link" tabIndex="0">
          <p className="cursor-pointer leading-[24px] text-[16px]">XEM THÊM SẢN PHẨM</p>
        </div>
      </div>
    </div>
  );
}

function DivTabaction() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-name="div.tabaction">
      <a className="cursor-pointer relative rounded-[9999px] shrink-0" href="https://dirtycoins.vn/" target="_blank" data-name="Component 5">
        <div className="content-stretch flex items-center justify-center overflow-clip px-[25px] py-[10px] relative rounded-[inherit] size-full">
          <SpanText />
        </div>
        <div aria-hidden className="absolute border border-black border-solid inset-0 pointer-events-none rounded-[9999px]" />
      </a>
    </div>
  );
}

function DivTabinner() {
  return (
    <div className="content-stretch flex flex-col gap-[60.01px] items-start relative shrink-0 w-full" data-name="div.tabinner">
      <DivProductsGrid />
      <DivTabaction />
    </div>
  );
}

function DivSWrapper() {
  return (
    <div className="content-stretch flex flex-col gap-[50px] items-start relative shrink-0 w-full" data-name="div.s-wrapper">
      <DivSHeading />
      <DivTabinner />
    </div>
  );
}

function SectionColltabProductsGrid() {
  return (
    <div className="relative shrink-0 w-full" data-name="section#colltab-products-grid">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start pb-[80px] pt-[72px] px-[40px] relative size-full">
          <DivSWrapper />
        </div>
      </div>
    </div>
  );
}

function BestSeller() {
  return (
    <div className="absolute inset-[0_0_-10%_0]" data-name="Best Seller">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute h-full left-[-11.87%] max-w-none top-0 w-[123.74%]" src={imgBestSeller} />
      </div>
    </div>
  );
}

function DivClabParallaxMedia() {
  return (
    <div className="flex-[1_0_0] min-h-px relative w-full" data-name="div.clab-parallax-media">
      <BestSeller />
      <div className="absolute bg-black inset-0 opacity-35" data-name="div.clab-parallax-overlay" />
    </div>
  );
}

function DivHeroParallaxSlide() {
  return (
    <div className="content-stretch flex flex-col h-[1200px] items-start justify-center overflow-clip relative shrink-0 w-full" data-name="div#hero-parallax-slide-1">
      <DivClabParallaxMedia />
    </div>
  );
}

function NewArrivals2() {
  return (
    <div className="absolute inset-[0_0_-10%_0]" data-name="New Arrivals">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute h-full left-[-11.87%] max-w-none top-0 w-[123.74%]" src={imgNewArrivals2} />
      </div>
    </div>
  );
}

function DivClabParallaxMedia1() {
  return (
    <div className="flex-[1_0_0] min-h-px relative w-full" data-name="div.clab-parallax-media">
      <NewArrivals2 />
      <div className="absolute bg-black inset-0 opacity-35" data-name="div.clab-parallax-overlay" />
    </div>
  );
}

function DivHeroParallaxSlide1() {
  return (
    <div className="content-stretch flex flex-col h-[1200px] items-start justify-center overflow-clip relative shrink-0 w-full" data-name="div#hero-parallax-slide-2">
      <DivClabParallaxMedia1 />
    </div>
  );
}

function Collections() {
  return (
    <div className="absolute inset-[0_0_-10%_0]" data-name="Collections">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute h-full left-[-11.88%] max-w-none top-0 w-[123.77%]" src={imgCollections} />
      </div>
    </div>
  );
}

function DivClabParallaxMedia2() {
  return (
    <div className="flex-[1_0_0] min-h-px relative w-full" data-name="div.clab-parallax-media">
      <Collections />
      <div className="absolute bg-black inset-0 opacity-35" data-name="div.clab-parallax-overlay" />
    </div>
  );
}

function DivHeroParallaxSlide2() {
  return (
    <div className="content-stretch flex flex-col h-[1200px] items-start justify-center overflow-clip relative shrink-0 w-full" data-name="div#hero-parallax-slide-3">
      <DivClabParallaxMedia2 />
    </div>
  );
}

function Accessories() {
  return (
    <div className="absolute inset-[0_0_-10%_0]" data-name="Accessories">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute h-full left-[-11.88%] max-w-none top-0 w-[123.77%]" src={imgAccessories} />
      </div>
    </div>
  );
}

function DivClabParallaxMedia3() {
  return (
    <div className="flex-[1_0_0] min-h-px relative w-full" data-name="div.clab-parallax-media">
      <Accessories />
      <div className="absolute bg-black inset-0 opacity-35" data-name="div.clab-parallax-overlay" />
    </div>
  );
}

function DivHeroParallaxSlide3() {
  return (
    <div className="content-stretch flex flex-col h-[1200px] items-start justify-center overflow-clip relative shrink-0 w-full" data-name="div#hero-parallax-slide-4">
      <DivClabParallaxMedia3 />
    </div>
  );
}

function AboutUs() {
  return (
    <div className="absolute inset-[0_0_-10%_0]" data-name="About Us">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute h-full left-[-11.88%] max-w-none top-0 w-[123.77%]" src={imgAboutUs} />
      </div>
    </div>
  );
}

function DivClabParallaxMedia4() {
  return (
    <div className="flex-[1_0_0] min-h-px relative w-full" data-name="div.clab-parallax-media">
      <AboutUs />
      <div className="absolute bg-black inset-0 opacity-35" data-name="div.clab-parallax-overlay" />
    </div>
  );
}

function DivHeroParallaxSlide4() {
  return (
    <div className="content-stretch flex flex-col h-[1200px] items-start justify-center overflow-clip relative shrink-0 w-full" data-name="div#hero-parallax-slide-5">
      <DivClabParallaxMedia4 />
    </div>
  );
}

function DivClabParallaxMediaWrapper() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-0 right-0 top-0" data-name="div.clab-parallax-media-wrapper">
      <DivHeroParallaxSlide />
      <DivHeroParallaxSlide1 />
      <DivHeroParallaxSlide2 />
      <DivHeroParallaxSlide3 />
      <DivHeroParallaxSlide4 />
    </div>
  );
}

function ButtonClabParallaxMenuItem() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center opacity-50 relative shrink-0" data-name="button.clab-parallax-menu-item">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[59.8px] text-center text-shadow-[1px_1px_15px_rgba(0,0,0,0.8)] text-white tracking-[-1.2px] whitespace-nowrap">
        <p className="leading-[60px]">Best Seller</p>
      </div>
    </div>
  );
}

function DivClabParallaxMenuItems({ className }: { className?: string }) {
  return (
    <div className={className || "col-1 content-stretch flex flex-col items-start justify-self-center relative row-2 self-stretch shrink-0"} data-name="div.clab-parallax-menu-items">
      <ButtonClabParallaxMenuItem />
    </div>
  );
}

function ButtonClabParallaxMenuItem1() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center opacity-50 relative shrink-0" data-name="button.clab-parallax-menu-item">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[58.6px] text-center text-shadow-[1px_1px_15px_rgba(0,0,0,0.8)] text-white tracking-[-1.2px] whitespace-nowrap">
        <p className="leading-[60px]">New Arrivals</p>
      </div>
    </div>
  );
}

function DivClabParallaxMenuItems1() {
  return (
    <div className="col-1 content-stretch flex flex-col items-start justify-self-center relative row-3 self-stretch shrink-0" data-name="div.clab-parallax-menu-items">
      <ButtonClabParallaxMenuItem1 />
    </div>
  );
}

function SpanClabParallaxSubLabel() {
  return (
    <div className="absolute content-stretch flex flex-col items-center left-[313.19px] top-[3px]" data-name="span.clab-parallax-sub-label">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[15.9px] text-center text-shadow-[1px_1px_15px_rgba(0,0,0,0.8)] text-white whitespace-nowrap">
        <p className="leading-[16px]">New</p>
      </div>
    </div>
  );
}

function ButtonClabParallaxMenuItem2() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center opacity-50 relative shrink-0" data-name="button.clab-parallax-menu-item">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[58.9px] text-center text-shadow-[1px_1px_15px_rgba(0,0,0,0.8)] text-white tracking-[-1.2px] whitespace-nowrap">
        <p className="leading-[60px]">Collections</p>
      </div>
      <SpanClabParallaxSubLabel />
    </div>
  );
}

function DivClabParallaxMenuItems2() {
  return (
    <div className="col-1 content-stretch flex flex-col items-start justify-self-center relative row-4 self-stretch shrink-0" data-name="div.clab-parallax-menu-items">
      <ButtonClabParallaxMenuItem2 />
    </div>
  );
}

function ButtonClabParallaxMenuItem3() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center opacity-50 relative shrink-0" data-name="button.clab-parallax-menu-item">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[58.7px] text-center text-shadow-[1px_1px_15px_rgba(0,0,0,0.8)] text-white tracking-[-1.2px] whitespace-nowrap">
        <p className="leading-[60px]">Accessories</p>
      </div>
    </div>
  );
}

function DivClabParallaxMenuItems3() {
  return (
    <div className="col-1 content-stretch flex flex-col items-start justify-self-center relative row-5 self-stretch shrink-0" data-name="div.clab-parallax-menu-items">
      <ButtonClabParallaxMenuItem3 />
    </div>
  );
}

function ButtonClabParallaxMenuItem4() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative shrink-0" data-name="button.clab-parallax-menu-item">
      <div className="[word-break:break-word] flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[59.5px] text-center text-shadow-[1px_1px_15px_rgba(0,0,0,0.8)] text-white tracking-[-1.2px] whitespace-nowrap">
        <p className="leading-[60px]">About Us</p>
      </div>
    </div>
  );
}

function DivClabParallaxMenuItems4() {
  return (
    <div className="col-1 content-stretch flex flex-col items-start justify-self-center relative row-6 self-stretch shrink-0" data-name="div.clab-parallax-menu-items">
      <ButtonClabParallaxMenuItem4 />
    </div>
  );
}

function SpanCtaGlassWrapper() {
  return (
    <div className="absolute inset-0 overflow-clip rounded-[30px]" data-name="span.cta-glass-wrapper">
      <div className="absolute backdrop-blur-[2px] bg-[rgba(255,255,255,0.08)] inset-[-17.48px_-15.23px_-17.48px_-15.24px] rounded-[30px]" data-name="span.cta-glass-blur" />
      <div className="absolute inset-0 pointer-events-none rounded-[30px]" data-name="span.cta-glass-tint">
        <div aria-hidden className="absolute bg-[rgba(255,255,255,0.12)] inset-0 rounded-[30px]" />
        <div className="absolute inset-0 rounded-[inherit] shadow-[inset_0px_1px_2px_0px_rgba(255,255,255,0.3),inset_0px_-1px_2px_0px_rgba(255,255,255,0.05)]" />
      </div>
      <div className="absolute inset-0 mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-size-[100%_100%] rounded-[30px]" style={{ backgroundImage: "linear-gradient(110deg, rgba(255, 255, 255, 0) 0%, rgb(255, 255, 255) 100%)", maskImage: `url("${imgAfter}")` }} data-name="::after" />
    </div>
  );
}

function SpanCtaText() {
  return (
    <div className="h-[22.5px] relative shrink-0 w-[70.89px]" data-name="span.cta-text">
      <a className="-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute flex flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] left-[calc(50%+0.61px)] text-[0px] text-center text-white top-[10.5px] tracking-[-0.78px] uppercase w-[72.102px]" href="https://dirtycoins.vn/collections/all" target="_blank">
        <p className="cursor-pointer leading-[22.5px] text-[15px]">SHOP ALL</p>
      </a>
    </div>
  );
}

function AClabMenuBottomCta() {
  return (
    <div className="content-stretch flex h-[44px] items-center justify-center overflow-clip px-[24px] py-[12px] relative rounded-[30px] shrink-0" data-name="a.clab-menu-bottom-cta">
      <SpanCtaGlassWrapper />
      <SpanCtaText />
    </div>
  );
}

function AClabMenuBottomCtaMargin() {
  return (
    <div className="col-1 content-stretch flex flex-col h-[60px] items-start justify-self-center pt-[16px] relative row-8 shrink-0" data-name="a.clab-menu-bottom-cta:margin">
      <AClabMenuBottomCta />
    </div>
  );
}

function DivClabParallaxMenuInner() {
  return (
    <div className="gap-x-[12px] gap-y-[12px] grid grid-cols-[_346.89px] grid-rows-[________10px_60px_60px_60px_60px_60px_30px_60px] relative self-stretch shrink-0 w-[346.89px]" data-name="div.clab-parallax-menu-inner">
      <DivClabParallaxMenuItems />
      <DivClabParallaxMenuItems1 />
      <DivClabParallaxMenuItems2 />
      <DivClabParallaxMenuItems3 />
      <DivClabParallaxMenuItems4 />
      <AClabMenuBottomCtaMargin />
    </div>
  );
}

function DivIndicatorLineBackground() {
  return <div className="bg-white h-[299.59px] opacity-0 relative shrink-0 w-px" data-name="div.indicator-line-background" />;
}

function SpanIndicatorTotal() {
  return (
    <div className="absolute bottom-0 content-stretch flex flex-col items-start left-[6.03px] opacity-50" data-name="span.indicator-total">
      <div className="[word-break:break-word] flex flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[14px] text-white whitespace-nowrap">
        <p className="leading-[14px]">5</p>
      </div>
    </div>
  );
}

function DivIndicatorWrapper() {
  return (
    <div className="absolute bottom-[258.6px] content-stretch flex flex-col h-[689.59px] items-center justify-end pb-[30px] pt-[360px] right-[40px] w-[20px]" data-name="div.indicator-wrapper">
      <DivIndicatorLineBackground />
      <SpanIndicatorTotal />
      <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] left-[6.03px] opacity-0 text-[14px] text-white top-[347px] whitespace-nowrap">
        <p className="leading-[14px]">5</p>
      </div>
    </div>
  );
}

function DivClabParallaxMenuWrapper() {
  return (
    <div className="content-stretch flex items-start justify-center pb-[408px] shrink-0 sticky top-0 w-full" data-name="div.clab-parallax-menu-wrapper">
      <DivClabParallaxMenuInner />
      <DivIndicatorWrapper />
    </div>
  );
}

function DivClabParallaxContentWrapper() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-0 pb-[4718px] pt-[420px] right-0 top-0" data-name="div.clab-parallax-content-wrapper">
      <DivClabParallaxMenuWrapper />
    </div>
  );
}

function DivHeroParallax() {
  return (
    <div className="h-[6000px] relative shrink-0 w-full" data-name="div#hero-parallax">
      <DivClabParallaxMediaWrapper />
      <DivClabParallaxContentWrapper />
    </div>
  );
}

function MainMainBody() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="main.main-body">
      <DivListBanner />
      <SectionColltabProductsGrid />
      <DivHeroParallax />
    </div>
  );
}

function H3() {
  return (
    <div className="content-stretch flex flex-col items-start mb-[-0.01px] pb-[0.8px] relative shrink-0 w-full" data-name="h4">
      <div className="[word-break:break-word] flex flex-col font-['Montserrat:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#231f20] text-[16px] tracking-[-0.96px] w-full">
        <p className="leading-[20.8px]">Join the Movement</p>
      </div>
    </div>
  );
}

function Div2() {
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
      <H3 />
      <Div2 />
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
    <div className="absolute content-stretch flex flex-col gap-[19.99px] items-start left-0 right-0 top-[-1px]" data-name="div.footer-block">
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

function A() {
  return (
    <a className="absolute content-stretch cursor-pointer flex flex-col items-start left-0 right-0 top-[132.79px]" href="http://online.gov.vn/Home/WebDetails/143872" target="_blank" data-name="a">
      <BCongThng />
    </a>
  );
}

function DivFooterCol() {
  return (
    <div className="flex-[1_0_0] max-w-[552px] min-w-px relative self-stretch" data-name="div.footer-col">
      <DivFooterBlock />
      <A />
    </div>
  );
}

function H4() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-0 pb-[16.8px] right-0 top-[-1px]" data-name="h4">
      <div className="[word-break:break-word] flex flex-col font-['Montserrat:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#231f20] text-[16px] tracking-[-0.96px] whitespace-nowrap">
        <p className="leading-[20.8px]">CHÍNH SÁCH</p>
      </div>
    </div>
  );
}

function Li() {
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

function Li1() {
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

function Li2() {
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

function Li3() {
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

function Li4() {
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

function Li5() {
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

function Li6() {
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
    <div className="absolute content-stretch flex flex-col gap-[8px] items-start left-0 right-0 top-[40.79px]" data-name="ul">
      <Li />
      <Li1 />
      <Li2 />
      <Li3 />
      <Li4 />
      <Li5 />
      <Li6 />
    </div>
  );
}

function DivFooterBlock1() {
  return (
    <div className="max-w-[315.33294677734375px] relative self-stretch shrink-0 w-[315.33px]" data-name="div.footer-block">
      <H4 />
      <Ul />
    </div>
  );
}

function H5() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-0 pb-[16.8px] right-0 top-[-1px]" data-name="h4">
      <div className="[word-break:break-word] flex flex-col font-['Montserrat:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#231f20] text-[16px] tracking-[-0.96px] whitespace-nowrap">
        <p className="leading-[20.8px]">HỖ TRỢ</p>
      </div>
    </div>
  );
}

function Li7() {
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

function Li8() {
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

function Li9() {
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

function Li10() {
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

function Li11() {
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

function Li12() {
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
    <div className="absolute content-stretch flex flex-col gap-[8px] items-start left-0 right-0 top-[40.79px]" data-name="ul">
      <Li7 />
      <Li8 />
      <Li9 />
      <Li10 />
      <Li11 />
      <Li12 />
    </div>
  );
}

function DivFooterBlock2() {
  return (
    <div className="max-w-[315.33294677734375px] relative self-stretch shrink-0 w-[315.33px]" data-name="div.footer-block">
      <H5 />
      <Ul1 />
    </div>
  );
}

function H6() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-0 pb-[16.8px] right-0 top-[-1px]" data-name="h4">
      <div className="[word-break:break-word] flex flex-col font-['Montserrat:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#231f20] text-[16px] tracking-[-0.96px] whitespace-nowrap">
        <p className="leading-[20.8px]">TÀI KHOẢN</p>
      </div>
    </div>
  );
}

function Li13() {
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

function Li14() {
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

function Li15() {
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
    <div className="absolute content-stretch flex flex-col gap-[8px] items-start left-0 right-0 top-[40.79px]" data-name="ul">
      <Li13 />
      <Li14 />
      <Li15 />
    </div>
  );
}

function DivFooterBlock3() {
  return (
    <div className="max-w-[315.33294677734375px] relative self-stretch shrink-0 w-[315.33px]" data-name="div.footer-block">
      <H6 />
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

function DivContainerFluid() {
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

function H7() {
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
    <div className="absolute content-stretch flex flex-col items-start left-0 right-0 top-[36.8px]" data-name="div.footer-content">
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
      <H7 />
      <DivFooterContent />
    </div>
  );
}

function H8() {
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
    <div className="absolute content-stretch flex flex-col gap-[16px] inset-[-1px_0_105px_0] items-start" data-name="div.footer-block">
      <H8 />
      <DivFooterContent1 />
    </div>
  );
}

function H9() {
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
    <div className="absolute content-stretch flex flex-col gap-[15.99px] inset-[96.8px_0_7.2px_0] items-start" data-name="div.footer-block">
      <H9 />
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

function DivContainerFluid1() {
  return (
    <div className="relative shrink-0 w-full" data-name="div.container-fluid">
      <div className="content-stretch flex flex-col items-start px-[40px] relative size-full">
        <DivMainFooterBottomInner />
      </div>
    </div>
  );
}

function Div3() {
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
      <Div3 />
    </div>
  );
}

function A1() {
  return (
    <a className="content-stretch cursor-pointer flex items-start relative shrink-0 size-[30px]" href="https://dirtycoins.vn/#1" target="_blank" data-name="a">
      <div className="overflow-clip relative shrink-0 size-[30px]" data-name="Component 3">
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

function A2() {
  return (
    <a className="content-stretch cursor-pointer flex items-start relative shrink-0 size-[30px]" href="https://dirtycoins.vn/#2" target="_blank" data-name="a">
      <div className="overflow-clip relative shrink-0 size-[30px]" data-name="Component 3">
        <div className="absolute inset-[9.56%_8.84%_8.12%_8.84%]" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24.696 24.696">
            <path d={svgPaths.p34055400} fill="var(--fill-0, black)" id="Vector" />
          </svg>
        </div>
      </div>
    </a>
  );
}

function A3() {
  return (
    <a className="content-stretch cursor-pointer flex items-start relative shrink-0 size-[30px]" href="https://dirtycoins.vn/#3" target="_blank" data-name="a">
      <div className="overflow-clip relative shrink-0 size-[30px]" data-name="Component 3">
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

function A4() {
  return (
    <a className="content-stretch cursor-pointer flex items-start relative shrink-0 size-[30px]" href="https://dirtycoins.vn/#4" target="_blank" data-name="a">
      <div className="overflow-clip relative shrink-0 size-[30px]" data-name="Component 3">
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
          <A1 />
          <A2 />
          <A3 />
          <A4 />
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

function Div4() {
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
      <Div4 />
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
      <DivContainerFluid />
      <BannerWeeb05Png />
      <DivContainerFluid1 />
      <DivMainFooterCopyright />
    </div>
  );
}

function DivMainBodyThemeContainer() {
  return (
    <div className="content-stretch flex flex-col items-start max-w-[1920px] relative shrink-0 w-full" data-name="div.mainBody-theme-container">
      <MainMainBody />
      <FooterMainFooter />
    </div>
  );
}

function Span42() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="span">
      <a className="[word-break:break-word] flex flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[0px] text-white tracking-[0.196px] uppercase whitespace-nowrap" href="https://dirtycoins.vn/collections/shop" target="_blank">
        <p className="cursor-pointer leading-[80px] text-[14px]">Shop</p>
      </a>
    </div>
  );
}

function LiMenuItemMega() {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0" data-name="li.menu-item--mega">
      <div className="content-stretch flex items-center relative shrink-0" data-name="Component 6">
        <Span42 />
      </div>
    </div>
  );
}

function Span43() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="span">
      <a className="[word-break:break-word] flex flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[0px] text-white tracking-[0.196px] uppercase whitespace-nowrap" href="https://dirtycoins.vn/collections/shop" target="_blank">
        <p className="cursor-pointer leading-[80px] text-[14px]">The Rolling Stones</p>
      </a>
    </div>
  );
}

function LiMenuItemDropdown() {
  return (
    <div className="content-stretch flex items-start justify-center relative self-stretch shrink-0" data-name="li.menu-item--dropdown">
      <div className="content-stretch flex h-full items-center relative shrink-0" data-name="Component 6">
        <Span43 />
      </div>
    </div>
  );
}

function Span44() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="span">
      <a className="[word-break:break-word] flex flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[0px] text-white tracking-[0.196px] uppercase whitespace-nowrap" href="https://dirtycoins.vn/collections/shop" target="_blank">
        <p className="cursor-pointer leading-[80px] text-[14px]">Collections</p>
      </a>
    </div>
  );
}

function LiMenuItemMega1() {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0" data-name="li.menu-item--mega">
      <div className="content-stretch flex items-center relative shrink-0" data-name="Component 6">
        <Span44 />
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

function A5() {
  return (
    <div className="content-stretch flex flex-col items-start justify-center relative shrink-0 w-full" data-name="a">
      <DirtyCoinsVietnameseStreetwearBrand />
    </div>
  );
}

function DivMainHeaderLogo() {
  return (
    <div className="content-stretch flex flex-col items-start justify-center py-[22px] relative shrink-0 w-[250px]" data-name="div.main-header--logo">
      <A5 />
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

function Span45() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="span">
      <a className="[word-break:break-word] flex flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[0px] text-white tracking-[0.196px] uppercase whitespace-nowrap" href="https://dirtycoins.vn/collections/shop" target="_blank">
        <p className="cursor-pointer leading-[80px] text-[14px]">News</p>
      </a>
    </div>
  );
}

function LiMenuItemDropdown1() {
  return (
    <div className="content-stretch flex items-start justify-center relative self-stretch shrink-0" data-name="li.menu-item--dropdown">
      <div className="content-stretch flex h-full items-center relative shrink-0" data-name="Component 6">
        <Span45 />
      </div>
    </div>
  );
}

function Span46() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="span">
      <a className="[word-break:break-word] flex flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[0px] text-white tracking-[0.196px] uppercase whitespace-nowrap" href="https://dirtycoins.vn/collections/shop" target="_blank">
        <p className="cursor-pointer leading-[80px] text-[14px]">Contact</p>
      </a>
    </div>
  );
}

function LiMenuItemDropdown2() {
  return (
    <div className="content-stretch flex items-start justify-center relative self-stretch shrink-0" data-name="li.menu-item--dropdown">
      <div className="content-stretch flex h-full items-center relative shrink-0" data-name="Component 6">
        <Span46 />
      </div>
    </div>
  );
}

function Span47() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="span">
      <a className="[word-break:break-word] flex flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[0px] text-white tracking-[0.196px] uppercase whitespace-nowrap" href="https://dirtycoins.vn/collections/shop" target="_blank">
        <p className="cursor-pointer leading-[80px] text-[14px]">About us</p>
      </a>
    </div>
  );
}

function LiMenuItemDropdown3() {
  return (
    <div className="content-stretch flex items-start justify-center relative self-stretch shrink-0" data-name="li.menu-item--dropdown">
      <div className="content-stretch flex h-full items-center relative shrink-0" data-name="Component 6">
        <Span47 />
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
      <div className="overflow-clip relative shrink-0 size-[18px]" data-name="Component 3">
        <div className="absolute inset-[8.33%_7.23%_5.33%_8.33%]" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15.1985 15.5413">
            <path clipRule="evenodd" d={svgPaths.p39024800} fill="var(--fill-0, white)" fillRule="evenodd" id="Vector" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function A6() {
  return (
    <a className="content-stretch cursor-pointer flex items-center justify-center py-[11px] relative shrink-0 w-[40px]" href="https://dirtycoins.vn/" target="_blank" data-name="a">
      <SpanIcon />
    </a>
  );
}

function DivMainHeaderIcon() {
  return (
    <div className="relative shrink-0" data-name="div.main-header--icon">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <A6 />
      </div>
    </div>
  );
}

function SpanIcon1() {
  return (
    <div className="content-stretch flex items-start relative shrink-0" data-name="span.icon">
      <div className="overflow-clip relative shrink-0 size-[18px]" data-name="Component 3">
        <div className="absolute bottom-1/2 left-[29.17%] right-[29.17%] top-[8.33%]" data-name="Vector">
          <div className="absolute inset-[-6.67%]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.5 8.5">
              <path d={svgPaths.p2e200500} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </div>
        <div className="absolute inset-[62.5%_14.21%_8.33%_14.21%]" data-name="Vector">
          <div className="absolute inset-[-9.52%_-3.88%]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.885 6.25">
              <path d={svgPaths.p2c5d3500} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function A7() {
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
        <A7 />
      </div>
    </div>
  );
}

function SpanIcon2() {
  return (
    <div className="content-stretch flex items-start relative shrink-0" data-name="span.icon">
      <div className="overflow-clip relative shrink-0 size-[18px]" data-name="Component 3">
        <div className="absolute inset-[11.11%_32.81%_72.03%_33.41%]" data-name="Vector">
          <div className="absolute inset-[-16.48%_-8.22%]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.08123 4.03406">
              <path d={svgPaths.pccd8c80} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </div>
        <div className="absolute inset-[27.78%_16.67%_5.56%_16.67%]" data-name="Vector">
          <div className="absolute inset-[-4.17%]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13 13">
              <path d={svgPaths.p80e9100} id="Vector" stroke="var(--stroke-0, white)" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function SpanCount() {
  return (
    <div className="absolute bg-white content-stretch flex items-center justify-center pb-px right-[3px] rounded-[100px] size-[16px] top-[4px]" data-name="span.count">
      <div className="[word-break:break-word] flex flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[0px] text-black text-center whitespace-nowrap" role="link" tabIndex="0">
        <p className="cursor-pointer leading-[18px] text-[12px]">0</p>
      </div>
    </div>
  );
}

function A8() {
  return (
    <a className="content-stretch cursor-pointer flex items-center justify-center py-[11px] relative shrink-0 w-[40px]" href="https://dirtycoins.vn/" target="_blank" data-name="a">
      <SpanIcon2 />
      <SpanCount />
    </a>
  );
}

function DivMainHeaderIcon2() {
  return (
    <div className="relative shrink-0" data-name="div.main-header--icon">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <A8 />
      </div>
    </div>
  );
}

function DivMainHeaderActionList() {
  return (
    <div className="backdrop-blur-[2.2px] bg-[rgba(255,255,255,0.2)] content-stretch flex items-center px-[29px] py-px relative rounded-[9990px] shrink-0" data-name="div.main-header--action-list">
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
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-name="div.main-header--grid">
      <DivMainHeaderLeft />
      <DivMainHeaderMid />
      <DivMainHeaderRight />
    </div>
  );
}

function HeaderMainHeader() {
  return (
    <div className="-translate-x-1/2 absolute content-stretch flex flex-col items-start left-1/2 max-w-[1920px] min-h-[83.05999755859375px] mix-blend-difference px-[40px] top-0 w-[1920px]" data-name="header.main-header">
      <DivMainHeaderGrid />
    </div>
  );
}

export default function Component1920WLight() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start justify-center relative size-full" data-name="1920w light">
      <DivMainBodyThemeContainer />
      <HeaderMainHeader />
    </div>
  );
}