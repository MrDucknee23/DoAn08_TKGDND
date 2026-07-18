import svgPaths from "./svg-fyow3ozljg";
import imgDirtyCoinsVietnameseStreetwearBrand from "./972f8e66236e5cc518470462fe2a3f89875bcdad.png";
import imgDirtycoinsMembershipGift from "./f5cd566dfd6632a58775956e338396b6759fb628.png";
import imgDirtycoinsDragonBallZ from "./2b3cba983c8dfe47d8ff110691fbccb3af0d650a.png";
import imgGrabXDirtycoinsKhuTrangStreetStyleTiSaoKhong from "./6f07c99af61945752c8bfa4f4245cc7acdf1d204.png";
import imgDirtycoinsXLilWuynCuBtTayDmChtVanHoaDngPh from "./861ff40aa9c98be6031e899de51dc58799885f7f.png";
import imgDirtycoinsMembershipGift1 from "./ae70c26945c0cdc748fe7b8078f46fb4d0f59dbf.png";
import imgDirtycoinsDragonBallZ1 from "./bda8b096b4916ebef3e425f5204f2fcb094c377d.png";
import imgGrabXDirtycoinsKhuTrangStreetStyleTiSaoKhong1 from "./46736362c9463e2b4ba3327f18da8d54e629f2db.png";
import imgDirtycoinsXLilWuynCuBtTayDmChtVanHoaDngPh1 from "./26077e98b2ce48fdbd7098f243990f6c96a97057.png";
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
      <div className="[word-break:break-word] flex flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[0px] text-black tracking-[0.196px] uppercase whitespace-nowrap">
        <p className="leading-[80px] text-[14px]">News</p>
      </div>
    </div>
  );
}

function LiMenuItemDropdown1() {
  return (
    <div className="content-stretch flex items-start justify-center relative self-stretch shrink-0" data-name="li.menu-item--dropdown">
      <div className="content-stretch flex h-full items-center opacity-50 relative shrink-0" data-name="Component 1">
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
    <a className="content-stretch cursor-pointer flex items-center justify-center py-[11px] relative shrink-0 w-[40px]" href="https://dirtycoins.vn/blogs/news" target="_blank" data-name="a">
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
    <a className="content-stretch cursor-pointer flex items-center justify-center py-[11px] relative shrink-0 w-[40px]" href="https://dirtycoins.vn/blogs/news" target="_blank" data-name="a">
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

function Li() {
  return (
    <div className="content-stretch flex h-[20px] items-start relative shrink-0" data-name="li">
      <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0" data-name="Component 3">
        <div className="[word-break:break-word] flex flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#71706c] text-[0px] whitespace-nowrap">
          <p className="leading-[19.5px] text-[13px]">Trang chủ</p>
        </div>
      </div>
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

function Span6() {
  return (
    <div className="relative self-stretch shrink-0 w-[44.58px]" data-name="span">
      <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] left-0 text-[#231f20] text-[13px] top-[9px] w-[45.133px]">
        <p className="leading-[19.5px]">Tin tức</p>
      </div>
    </div>
  );
}

function LiActive() {
  return (
    <div className="content-stretch flex gap-[1.641px] items-start pl-[1.657px] relative shrink-0" data-name="li.active">
      <BeforeCssTransform />
      <Span6 />
    </div>
  );
}

function OlBreadcrumb() {
  return (
    <div className="content-center flex flex-wrap gap-0 items-center overflow-clip pb-[16px] pt-[21px] relative shrink-0 w-[1840px]" data-name="ol.breadcrumb">
      <Li />
      <LiActive />
    </div>
  );
}

function H() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="h1">
      <div className="[word-break:break-word] flex flex-col font-['Montserrat:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#231f20] text-[30px] w-full">
        <p className="leading-[39px]">Tin tức</p>
      </div>
    </div>
  );
}

function DirtycoinsMembershipGift1() {
  return (
    <div className="h-[334.56px] relative shrink-0 w-full" data-name="DIRTYCOINS MEMBERSHIP GIFT">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute h-[166.45%] left-0 max-w-none top-[-33.22%] w-full" src={imgDirtycoinsMembershipGift} />
      </div>
    </div>
  );
}

function DirtycoinsMembershipGift() {
  return (
    <a className="content-stretch cursor-pointer flex flex-col items-start justify-center overflow-clip relative shrink-0 w-full" href="https://dirtycoins.vn/blogs/news/dirtycoins-membership-gift" target="_blank" data-name="DIRTYCOINS MEMBERSHIP GIFT">
      <DirtycoinsMembershipGift1 />
    </a>
  );
}

function DivArtMeta() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="div.art-meta">
      <div className="[word-break:break-word] flex flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[13px] text-black tracking-[-0.72px] w-full">
        <p className="leading-[19.5px]">01.06.2026 - Tin tức</p>
      </div>
    </div>
  );
}

function A4() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="a">
      <a className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Montserrat:Bold',sans-serif] font-bold justify-center leading-[0] min-w-px relative text-[14px] text-black tracking-[-0.78px]" href="https://dirtycoins.vn/blogs/news/dirtycoins-membership-gift" target="_blank">
        <p className="cursor-pointer leading-[18.2px]">DIRTYCOINS MEMBERSHIP GIFT</p>
      </a>
    </div>
  );
}

function H3ArtTitle() {
  return (
    <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-name="h3.art-title">
      <A4 />
    </div>
  );
}

function H3ArtTitleAlignStretch() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="h3.art-title:align-stretch">
      <H3ArtTitle />
    </div>
  );
}

function DivArticleDetailTop() {
  return (
    <div className="content-stretch flex flex-col gap-[6px] items-start relative shrink-0 w-full" data-name="div.article-detail--top">
      <DivArtMeta />
      <H3ArtTitleAlignStretch />
    </div>
  );
}

function ABtnView() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="a.btn-view">
      <a className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Montserrat:Bold',sans-serif] font-bold justify-center leading-[0] min-w-px relative text-[#231f20] text-[13px] tracking-[-0.72px]" href="https://dirtycoins.vn/blogs/news/dirtycoins-membership-gift" target="_blank">
        <p className="cursor-pointer leading-[19.5px]">XEM CHI TIẾT</p>
      </a>
    </div>
  );
}

function DivArtView() {
  return (
    <div className="content-stretch flex flex-col items-start pb-px relative shrink-0 w-full" data-name="div.art-view">
      <ABtnView />
    </div>
  );
}

function DivArticleDetail() {
  return (
    <div className="content-stretch flex flex-col gap-[15.99px] items-start pb-[0.01px] pt-[15px] relative shrink-0 w-full" data-name="div.article-detail">
      <DivArticleDetailTop />
      <DivArtView />
    </div>
  );
}

function DivArticleBlock() {
  return (
    <div className="content-stretch flex flex-col gap-[0.01px] items-start relative shrink-0 w-[446.66px]" data-name="div.article-block">
      <DirtycoinsMembershipGift />
      <DivArticleDetail />
    </div>
  );
}

function DivArticleItem() {
  return (
    <div className="absolute bottom-[465.44px] content-stretch flex flex-col items-start left-0 max-w-[446.6661682128906px] top-0" data-name="div.article-item">
      <DivArticleBlock />
    </div>
  );
}

function DirtycoinsDragonBallZ1() {
  return (
    <div className="h-[334.56px] relative shrink-0 w-full" data-name="DIRTYCOINS | DRAGON BALL Z">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute h-[133.51%] left-0 max-w-none top-[-16.75%] w-full" src={imgDirtycoinsDragonBallZ} />
      </div>
    </div>
  );
}

function DirtycoinsDragonBallZ() {
  return (
    <a className="content-stretch cursor-pointer flex flex-col items-start justify-center overflow-clip relative shrink-0 w-full" href="https://dirtycoins.vn/blogs/news/dirtycoins-dragon-ball-z" target="_blank" data-name="DIRTYCOINS | DRAGON BALL Z">
      <DirtycoinsDragonBallZ1 />
    </a>
  );
}

function DivArtMeta1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="div.art-meta">
      <div className="[word-break:break-word] flex flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[13px] text-black tracking-[-0.72px] w-full">
        <p className="leading-[19.5px]">01.06.2026 - Tin tức</p>
      </div>
    </div>
  );
}

function A5() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="a">
      <a className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Montserrat:Bold',sans-serif] font-bold justify-center leading-[0] min-w-px relative text-[14px] text-black tracking-[-0.78px]" href="https://dirtycoins.vn/blogs/news/dirtycoins-dragon-ball-z" target="_blank">
        <p className="cursor-pointer leading-[18.2px]">DIRTYCOINS | DRAGON BALL Z</p>
      </a>
    </div>
  );
}

function H3ArtTitle1() {
  return (
    <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-name="h3.art-title">
      <A5 />
    </div>
  );
}

function H3ArtTitleAlignStretch1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="h3.art-title:align-stretch">
      <H3ArtTitle1 />
    </div>
  );
}

function DivArticleDetailTop1() {
  return (
    <div className="content-stretch flex flex-col gap-[6px] items-start relative shrink-0 w-full" data-name="div.article-detail--top">
      <DivArtMeta1 />
      <H3ArtTitleAlignStretch1 />
    </div>
  );
}

function ABtnView1() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="a.btn-view">
      <a className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Montserrat:Bold',sans-serif] font-bold justify-center leading-[0] min-w-px relative text-[#231f20] text-[13px] tracking-[-0.72px]" href="https://dirtycoins.vn/blogs/news/dirtycoins-dragon-ball-z" target="_blank">
        <p className="cursor-pointer leading-[19.5px]">XEM CHI TIẾT</p>
      </a>
    </div>
  );
}

function DivArtView1() {
  return (
    <div className="content-stretch flex flex-col items-start pb-px relative shrink-0 w-full" data-name="div.art-view">
      <ABtnView1 />
    </div>
  );
}

function DivArticleDetail1() {
  return (
    <div className="content-stretch flex flex-col gap-[15.99px] items-start pb-[0.01px] pt-[15px] relative shrink-0 w-full" data-name="div.article-detail">
      <DivArticleDetailTop1 />
      <DivArtView1 />
    </div>
  );
}

function DivArticleBlock1() {
  return (
    <div className="content-stretch flex flex-col gap-[0.01px] items-start relative shrink-0 w-[446.66px]" data-name="div.article-block">
      <DirtycoinsDragonBallZ />
      <DivArticleDetail1 />
    </div>
  );
}

function DivArticleItem1() {
  return (
    <div className="absolute bottom-[465.44px] content-stretch flex flex-col items-start left-[462.66px] max-w-[446.6661682128906px] top-0" data-name="div.article-item">
      <DivArticleBlock1 />
    </div>
  );
}

function GrabXDirtycoinsKhuTrangStreetStyleTiSaoKhong1() {
  return (
    <div className="h-[334.56px] relative shrink-0 w-full" data-name="GRAB x DIRTYCOINS: KHẨU TRANG STREET STYLE, TẠI SAO KHÔNG?">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute h-[133.51%] left-0 max-w-none top-[-16.75%] w-full" src={imgGrabXDirtycoinsKhuTrangStreetStyleTiSaoKhong} />
      </div>
    </div>
  );
}

function GrabXDirtycoinsKhuTrangStreetStyleTiSaoKhong() {
  return (
    <a className="content-stretch cursor-pointer flex flex-col items-start justify-center overflow-clip relative shrink-0 w-full" href="https://dirtycoins.vn/blogs/news/grab-x-dirtycoins-khau-trang-street-style-tai-sao-khong" target="_blank" data-name="GRAB x DIRTYCOINS: KHẨU TRANG STREET STYLE, TẠI SAO KHÔNG?">
      <GrabXDirtycoinsKhuTrangStreetStyleTiSaoKhong1 />
    </a>
  );
}

function DivArtMeta2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="div.art-meta">
      <div className="[word-break:break-word] flex flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[13px] text-black tracking-[-0.72px] w-full">
        <p className="leading-[19.5px]">01.06.2026 - Tin tức</p>
      </div>
    </div>
  );
}

function A6() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="a">
      <a className="[word-break:break-word] cursor-pointer flex flex-[1_0_0] flex-col font-['Montserrat:Bold',sans-serif] font-bold justify-center leading-[0] min-w-px relative text-[14px] text-black tracking-[-0.78px]" href="https://dirtycoins.vn/blogs/news/grab-x-dirtycoins-khau-trang-street-style-tai-sao-khong" target="_blank">
        <p className="leading-[18.2px] mb-0">GRAB x DIRTYCOINS: KHẨU TRANG STREET STYLE, TẠI SAO</p>
        <p className="leading-[18.2px]">KHÔNG?</p>
      </a>
    </div>
  );
}

function H3ArtTitle2() {
  return (
    <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-name="h3.art-title">
      <A6 />
    </div>
  );
}

function H3ArtTitleAlignStretch2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="h3.art-title:align-stretch">
      <H3ArtTitle2 />
    </div>
  );
}

function DivArticleDetailTop2() {
  return (
    <div className="content-stretch flex flex-col gap-[6px] items-start relative shrink-0 w-full" data-name="div.article-detail--top">
      <DivArtMeta2 />
      <H3ArtTitleAlignStretch2 />
    </div>
  );
}

function ABtnView2() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="a.btn-view">
      <a className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Montserrat:Bold',sans-serif] font-bold justify-center leading-[0] min-w-px relative text-[#231f20] text-[13px] tracking-[-0.72px]" href="https://dirtycoins.vn/blogs/news/grab-x-dirtycoins-khau-trang-street-style-tai-sao-khong" target="_blank">
        <p className="cursor-pointer leading-[19.5px]">XEM CHI TIẾT</p>
      </a>
    </div>
  );
}

function DivArtView2() {
  return (
    <div className="content-stretch flex flex-col items-start pb-px relative shrink-0 w-full" data-name="div.art-view">
      <ABtnView2 />
    </div>
  );
}

function DivArticleDetail2() {
  return (
    <div className="content-stretch flex flex-col gap-[15.99px] items-start pb-[0.01px] pt-[15px] relative shrink-0 w-full" data-name="div.article-detail">
      <DivArticleDetailTop2 />
      <DivArtView2 />
    </div>
  );
}

function DivArticleBlock2() {
  return (
    <div className="content-stretch flex flex-col gap-[0.01px] items-start relative shrink-0 w-[446.66px]" data-name="div.article-block">
      <GrabXDirtycoinsKhuTrangStreetStyleTiSaoKhong />
      <DivArticleDetail2 />
    </div>
  );
}

function DivArticleItem2() {
  return (
    <div className="absolute bottom-[465.44px] content-stretch flex flex-col items-start left-[925.31px] max-w-[446.6661682128906px] top-0" data-name="div.article-item">
      <DivArticleBlock2 />
    </div>
  );
}

function DirtycoinsXLilWuynCuBtTayDmChtVanHoaDngPh1() {
  return (
    <div className="h-[334.56px] relative shrink-0 w-full" data-name="DIRTYCOINS X LIL' WUYN: CÚ BẮT TAY ĐẬM CHẤT VĂN HÓA ĐƯỜNG PHỐ">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute h-[133.51%] left-0 max-w-none top-[-16.75%] w-full" src={imgDirtycoinsXLilWuynCuBtTayDmChtVanHoaDngPh} />
      </div>
    </div>
  );
}

function DirtycoinsXLilWuynCuBtTayDmChtVanHoaDngPh() {
  return (
    <a className="content-stretch cursor-pointer flex flex-col items-start justify-center overflow-clip relative shrink-0 w-full" href="https://dirtycoins.vn/blogs/news/dirtycoins-x-lil-wuyn-cu-bat-tay-dam-chat-van-hoa-duong-pho" target="_blank" data-name="DIRTYCOINS X LIL' WUYN: CÚ BẮT TAY ĐẬM CHẤT VĂN HÓA ĐƯỜNG PHỐ">
      <DirtycoinsXLilWuynCuBtTayDmChtVanHoaDngPh1 />
    </a>
  );
}

function DivArtMeta3() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="div.art-meta">
      <div className="[word-break:break-word] flex flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[13px] text-black tracking-[-0.72px] w-full">
        <p className="leading-[19.5px]">01.06.2026 - Tin tức</p>
      </div>
    </div>
  );
}

function A7() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="a">
      <a className="[word-break:break-word] cursor-pointer flex flex-[1_0_0] flex-col font-['Montserrat:Bold',sans-serif] font-bold justify-center leading-[0] min-w-px relative text-[14px] text-black tracking-[-0.78px]" href="https://dirtycoins.vn/blogs/news/dirtycoins-x-lil-wuyn-cu-bat-tay-dam-chat-van-hoa-duong-pho" target="_blank">
        <p className="leading-[18.2px] mb-0">{`DIRTYCOINS X LIL' WUYN: CÚ BẮT TAY ĐẬM CHẤT VĂN HÓA`}</p>
        <p className="leading-[18.2px]">ĐƯỜNG PHỐ</p>
      </a>
    </div>
  );
}

function H3ArtTitle3() {
  return (
    <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-name="h3.art-title">
      <A7 />
    </div>
  );
}

function H3ArtTitleAlignStretch3() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="h3.art-title:align-stretch">
      <H3ArtTitle3 />
    </div>
  );
}

function DivArticleDetailTop3() {
  return (
    <div className="content-stretch flex flex-col gap-[6px] items-start relative shrink-0 w-full" data-name="div.article-detail--top">
      <DivArtMeta3 />
      <H3ArtTitleAlignStretch3 />
    </div>
  );
}

function ABtnView3() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="a.btn-view">
      <a className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Montserrat:Bold',sans-serif] font-bold justify-center leading-[0] min-w-px relative text-[#231f20] text-[13px] tracking-[-0.72px]" href="https://dirtycoins.vn/blogs/news/dirtycoins-x-lil-wuyn-cu-bat-tay-dam-chat-van-hoa-duong-pho" target="_blank">
        <p className="cursor-pointer leading-[19.5px]">XEM CHI TIẾT</p>
      </a>
    </div>
  );
}

function DivArtView3() {
  return (
    <div className="content-stretch flex flex-col items-start pb-px relative shrink-0 w-full" data-name="div.art-view">
      <ABtnView3 />
    </div>
  );
}

function DivArticleDetail3() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start pt-[15px] relative shrink-0 w-full" data-name="div.article-detail">
      <DivArticleDetailTop3 />
      <DivArtView3 />
    </div>
  );
}

function DivArticleBlock3() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[446.66px]" data-name="div.article-block">
      <DirtycoinsXLilWuynCuBtTayDmChtVanHoaDngPh />
      <DivArticleDetail3 />
    </div>
  );
}

function DivArticleItem3() {
  return (
    <div className="absolute bottom-0 content-stretch flex flex-col items-start left-0 max-w-[446.6661682128906px] top-[465.44px]" data-name="div.article-item">
      <DivArticleBlock3 />
    </div>
  );
}

function DivListArticleContent() {
  return (
    <div className="h-[914.88px] relative shrink-0 w-full" data-name="div.list-article-content">
      <DivArticleItem />
      <DivArticleItem1 />
      <DivArticleItem2 />
      <DivArticleItem3 />
    </div>
  );
}

function DivListBlogsContent() {
  return (
    <div className="content-stretch flex flex-col gap-[20px] items-start relative shrink-0 w-full" data-name="div.listBlogs-content">
      <H />
      <DivListArticleContent />
    </div>
  );
}

function DivColLg1() {
  return (
    <div className="max-w-[1404px] relative self-stretch shrink-0 w-[1404px]" data-name="div.col-lg-9">
      <div className="content-stretch flex flex-col items-start max-w-[inherit] pt-[12px] px-[16px] relative size-full">
        <DivListBlogsContent />
      </div>
    </div>
  );
}

function H3Htitle() {
  return (
    <div className="h-[34.39px] relative shrink-0 w-full" data-name="h3.htitle">
      <div aria-hidden className="absolute border-b border-black border-solid inset-0 pointer-events-none" />
      <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] left-0 text-[#231f20] text-[18px] top-[11px] uppercase w-[176.139px]">
        <p className="leading-[23.4px]">Bài viết mới nhất</p>
      </div>
    </div>
  );
}

function DirtycoinsMembershipGift2() {
  return (
    <div className="absolute h-[112.5px] left-0 top-[-45.93px] w-[90px]" data-name="DIRTYCOINS MEMBERSHIP GIFT">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute left-[-5.56%] max-w-none size-[111.11%] top-[-5.56%]" src={imgDirtycoinsMembershipGift1} />
      </div>
    </div>
  );
}

function A8() {
  return (
    <a className="block cursor-pointer h-[18px] relative shrink-0 w-[90px]" href="https://dirtycoins.vn/blogs/news/dirtycoins-membership-gift" target="_blank" data-name="a">
      <DirtycoinsMembershipGift2 />
    </a>
  );
}

function DivPostImage() {
  return (
    <div className="relative shrink-0 w-[100px] z-[2]" data-name="div.post-image">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-[48.57px] pr-[10px] pt-[45.93px] relative size-full">
        <A8 />
        <div className="absolute bg-[#000102] left-[-16px] rounded-[28px] size-[28px] top-[40.25px]" data-name="::before">
          <div aria-hidden className="absolute border-2 border-solid border-white inset-0 pointer-events-none rounded-[28px]" />
        </div>
      </div>
    </div>
  );
}

function PPostMeta() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="p.post-meta">
      <div className="[word-break:break-word] flex flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#231f20] text-[0px] w-full">
        <p className="text-[12px]">
          <span className="leading-[18px] text-[#231f20]">{`Tin tức `}</span>
          <span className="leading-[18px] text-[#74839f]">- 01.06.2026</span>
        </p>
      </div>
    </div>
  );
}

function DivPostContent() {
  return (
    <div className="relative shrink-0 w-[296px] z-[1]" data-name="div.post-content">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[5px] items-start relative size-full">
        <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-name="Component 3">
          <a className="[word-break:break-word] flex flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#231f20] text-[13px] w-full" href="https://dirtycoins.vn/blogs/news/dirtycoins-membership-gift" target="_blank">
            <p className="cursor-pointer leading-[16.9px]">DIRTYCOINS MEMBERSHIP GIFT</p>
          </a>
        </div>
        <PPostMeta />
      </div>
    </div>
  );
}

function DivItemArticle() {
  return (
    <div className="content-stretch flex isolate items-start pb-[16px] pt-[15px] relative shrink-0 w-full" data-name="div.item-article">
      <div aria-hidden className="absolute border-[#efefef] border-b border-dashed inset-0 pointer-events-none" />
      <DivPostImage />
      <DivPostContent />
    </div>
  );
}

function DirtycoinsDragonBallZ2() {
  return (
    <div className="absolute left-0 size-[90px] top-[-34.68px]" data-name="DIRTYCOINS | DRAGON BALL Z">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute left-[-5.56%] max-w-none size-[111.11%] top-[-5.56%]" src={imgDirtycoinsDragonBallZ1} />
      </div>
    </div>
  );
}

function A9() {
  return (
    <a className="block cursor-pointer h-[18px] relative shrink-0 w-[90px]" href="https://dirtycoins.vn/blogs/news/dirtycoins-dragon-ball-z" target="_blank" data-name="a">
      <DirtycoinsDragonBallZ2 />
    </a>
  );
}

function DivPostImage1() {
  return (
    <div className="relative shrink-0 w-[100px] z-[2]" data-name="div.post-image">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-[37.32px] pr-[10px] pt-[34.68px] relative size-full">
        <A9 />
        <div className="absolute bg-[#000102] left-[-16px] rounded-[28px] size-[28px] top-[29px]" data-name="::before">
          <div aria-hidden className="absolute border-2 border-solid border-white inset-0 pointer-events-none rounded-[28px]" />
        </div>
      </div>
    </div>
  );
}

function PPostMeta1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="p.post-meta">
      <div className="[word-break:break-word] flex flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#231f20] text-[0px] w-full">
        <p className="text-[12px]">
          <span className="leading-[18px] text-[#231f20]">{`Tin tức `}</span>
          <span className="leading-[18px] text-[#74839f]">- 01.06.2026</span>
        </p>
      </div>
    </div>
  );
}

function DivPostContent1() {
  return (
    <div className="relative shrink-0 w-[296px] z-[1]" data-name="div.post-content">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[5px] items-start relative size-full">
        <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-name="Component 3">
          <a className="[word-break:break-word] flex flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#231f20] text-[0px] w-full" href="https://dirtycoins.vn/blogs/news/dirtycoins-membership-gift" target="_blank">
            <p className="cursor-pointer leading-[16.9px] text-[13px]" role="link" tabIndex="0">
              DIRTYCOINS | DRAGON BALL Z
            </p>
          </a>
        </div>
        <PPostMeta1 />
      </div>
    </div>
  );
}

function DivItemArticle1() {
  return (
    <div className="content-stretch flex isolate items-start pb-[16px] pt-[15px] relative shrink-0 w-full" data-name="div.item-article">
      <div aria-hidden className="absolute border-[#efefef] border-b border-dashed inset-0 pointer-events-none" />
      <DivPostImage1 />
      <DivPostContent1 />
    </div>
  );
}

function GrabXDirtycoinsKhuTrangStreetStyleTiSaoKhong2() {
  return (
    <div className="absolute left-0 size-[90px] top-[-34.68px]" data-name="GRAB x DIRTYCOINS: KHẨU TRANG STREET STYLE, TẠI SAO KHÔNG?">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute left-[-5.56%] max-w-none size-[111.11%] top-[-5.56%]" src={imgGrabXDirtycoinsKhuTrangStreetStyleTiSaoKhong1} />
      </div>
    </div>
  );
}

function A10() {
  return (
    <a className="block cursor-pointer h-[18px] relative shrink-0 w-[90px]" href="https://dirtycoins.vn/blogs/news/grab-x-dirtycoins-khau-trang-street-style-tai-sao-khong" target="_blank" data-name="a">
      <GrabXDirtycoinsKhuTrangStreetStyleTiSaoKhong2 />
    </a>
  );
}

function DivPostImage2() {
  return (
    <div className="relative shrink-0 w-[100px] z-[2]" data-name="div.post-image">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-[37.32px] pr-[10px] pt-[34.68px] relative size-full">
        <A10 />
        <div className="absolute bg-[#000102] left-[-16px] rounded-[28px] size-[28px] top-[29px]" data-name="::before">
          <div aria-hidden className="absolute border-2 border-solid border-white inset-0 pointer-events-none rounded-[28px]" />
        </div>
      </div>
    </div>
  );
}

function PPostMeta2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="p.post-meta">
      <div className="[word-break:break-word] flex flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#231f20] text-[0px] w-full">
        <p className="text-[12px]">
          <span className="leading-[18px] text-[#231f20]">{`Tin tức `}</span>
          <span className="leading-[18px] text-[#74839f]">- 01.06.2026</span>
        </p>
      </div>
    </div>
  );
}

function DivPostContent2() {
  return (
    <div className="relative shrink-0 w-[296px] z-[1]" data-name="div.post-content">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[5px] items-start relative size-full">
        <div className="h-[33.78px] overflow-clip relative shrink-0 w-full" data-name="Component 3">
          <div className="-translate-y-1/2 [word-break:break-word] absolute cursor-pointer flex flex-col font-['Montserrat:Regular',sans-serif] font-normal h-[34px] justify-center leading-[0] left-0 text-[#231f20] text-[0px] top-[16.44px] w-[282.62px]">
            <a className="block leading-[16.9px] mb-0 text-[13px]" href="https://dirtycoins.vn/blogs/news/grab-x-dirtycoins-khau-trang-street-style-tai-sao-khong" target="_blank">
              GRAB x DIRTYCOINS: KHẨU TRANG STREET
            </a>
            <a className="block leading-[16.9px] text-[13px]" href="https://dirtycoins.vn/blogs/news/grab-x-dirtycoins-khau-trang-street-style-tai-sao-khong" target="_blank">
              STYLE, TẠI SAO KHÔNG?
            </a>
          </div>
        </div>
        <PPostMeta2 />
      </div>
    </div>
  );
}

function DivItemArticle2() {
  return (
    <div className="content-stretch flex isolate items-start pb-[16px] pt-[15px] relative shrink-0 w-full" data-name="div.item-article">
      <div aria-hidden className="absolute border-[#efefef] border-b border-dashed inset-0 pointer-events-none" />
      <DivPostImage2 />
      <DivPostContent2 />
    </div>
  );
}

function DirtycoinsXLilWuynCuBtTayDmChtVanHoaDngPh2() {
  return (
    <div className="absolute left-0 size-[90px] top-[-34.68px]" data-name="DIRTYCOINS X LIL' WUYN: CÚ BẮT TAY ĐẬM CHẤT VĂN HÓA ĐƯỜNG PHỐ">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute left-[-5.56%] max-w-none size-[111.11%] top-[-5.56%]" src={imgDirtycoinsXLilWuynCuBtTayDmChtVanHoaDngPh1} />
      </div>
    </div>
  );
}

function A11() {
  return (
    <a className="block cursor-pointer h-[18px] relative shrink-0 w-[90px]" href="https://dirtycoins.vn/blogs/news/dirtycoins-x-lil-wuyn-cu-bat-tay-dam-chat-van-hoa-duong-pho" target="_blank" data-name="a">
      <DirtycoinsXLilWuynCuBtTayDmChtVanHoaDngPh2 />
    </a>
  );
}

function DivPostImage3() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[37.32px] pr-[10px] pt-[34.68px] relative shrink-0 w-[100px] z-[2]" data-name="div.post-image">
      <A11 />
      <div className="absolute bg-[#000102] left-[-16px] rounded-[28px] size-[28px] top-[29px]" data-name="::before">
        <div aria-hidden className="absolute border-2 border-solid border-white inset-0 pointer-events-none rounded-[28px]" />
      </div>
    </div>
  );
}

function PPostMeta3() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="p.post-meta">
      <div className="[word-break:break-word] flex flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#231f20] text-[0px] w-full">
        <p className="text-[12px]">
          <span className="leading-[18px] text-[#231f20]">{`Tin tức `}</span>
          <span className="leading-[18px] text-[#74839f]">- 01.06.2026</span>
        </p>
      </div>
    </div>
  );
}

function DivPostContent3() {
  return (
    <div className="content-stretch flex flex-col gap-[5px] items-start relative shrink-0 w-[296px] z-[1]" data-name="div.post-content">
      <div className="h-[33.78px] overflow-clip relative shrink-0 w-full" data-name="Component 3">
        <div className="-translate-y-1/2 [word-break:break-word] absolute cursor-pointer flex flex-col font-['Montserrat:Regular',sans-serif] font-normal h-[34px] justify-center leading-[0] left-0 text-[#231f20] text-[0px] top-[16.44px] w-[284.41px]">
          <a className="block leading-[16.9px] mb-0 text-[13px]" href="https://dirtycoins.vn/blogs/news/dirtycoins-x-lil-wuyn-cu-bat-tay-dam-chat-van-hoa-duong-pho" target="_blank">{`DIRTYCOINS X LIL' WUYN: CÚ BẮT TAY ĐẬM`}</a>
          <a className="block leading-[16.9px] text-[13px]" href="https://dirtycoins.vn/blogs/news/dirtycoins-x-lil-wuyn-cu-bat-tay-dam-chat-van-hoa-duong-pho" target="_blank">
            CHẤT VĂN HÓA ĐƯỜNG PHỐ
          </a>
        </div>
      </div>
      <PPostMeta3 />
    </div>
  );
}

function DivItemArticle3() {
  return (
    <div className="content-stretch flex isolate items-start py-[15px] relative shrink-0 w-full" data-name="div.item-article">
      <DivPostImage3 />
      <DivPostContent3 />
    </div>
  );
}

function DivListBlogsLatest() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="div.list-blogs-latest">
      <DivItemArticle />
      <DivItemArticle1 />
      <DivItemArticle2 />
      <DivItemArticle3 />
    </div>
  );
}

function DivGroupSidebox() {
  return (
    <div className="bg-white drop-shadow-[0px_0px_1.5px_rgba(0,0,0,0.08)] relative shrink-0 w-full" data-name="div.group-sidebox">
      <div className="content-stretch flex flex-col gap-[20px] items-start p-[20px] relative size-full">
        <H3Htitle />
        <DivListBlogsLatest />
      </div>
    </div>
  );
}

function H3Htitle1() {
  return (
    <div className="h-[34.39px] relative shrink-0 w-full" data-name="h3.htitle">
      <div aria-hidden className="absolute border-b border-black border-solid inset-0 pointer-events-none" />
      <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] left-0 text-[#231f20] text-[18px] top-[11px] uppercase w-[54.164px]">
        <p className="leading-[23.4px]">SHOP</p>
      </div>
    </div>
  );
}

function UlMenuListLinks() {
  return (
    <div className="content-stretch flex flex-col gap-[10px] items-start relative shrink-0 w-full" data-name="ul.menuList-links">
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Component 3">
        <div className="[word-break:break-word] flex flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#231f20] text-[0px] w-full">
          <p className="leading-[21px] text-[14px]">ALL</p>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Component 3">
        <div className="[word-break:break-word] flex flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#231f20] text-[0px] w-full">
          <p className="leading-[21px] text-[14px]">The Rolling Stones</p>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Component 3">
        <div className="[word-break:break-word] flex flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#231f20] text-[0px] w-full">
          <p className="leading-[21px] text-[14px]">Tops</p>
        </div>
      </div>
      <a className="content-stretch cursor-pointer flex flex-col items-start relative shrink-0 w-full" href="https://dirtycoins.vn/collections/bottoms" target="_blank" data-name="Component 3">
        <div className="[word-break:break-word] flex flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#231f20] text-[0px] text-left w-full">
          <p className="cursor-pointer leading-[21px] text-[14px]" role="link" tabIndex="0">
            Bottoms
          </p>
        </div>
      </a>
      <a className="content-stretch cursor-pointer flex flex-col items-start relative shrink-0 w-full" href="https://dirtycoins.vn/collections/accessories" target="_blank" data-name="Component 3">
        <div className="[word-break:break-word] flex flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#231f20] text-[0px] text-left w-full">
          <p className="cursor-pointer leading-[21px] text-[14px]" role="link" tabIndex="0">
            Accessories
          </p>
        </div>
      </a>
      <a className="content-stretch cursor-pointer flex flex-col items-start relative shrink-0 w-full" href="https://dirtycoins.vn/collections/bags" target="_blank" data-name="Component 3">
        <div className="[word-break:break-word] flex flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#231f20] text-[0px] text-left w-full">
          <p className="cursor-pointer leading-[21px] text-[14px]" role="link" tabIndex="0">
            Bags
          </p>
        </div>
      </a>
    </div>
  );
}

function DivGroupSidebox1() {
  return (
    <div className="bg-white drop-shadow-[0px_0px_1.5px_rgba(0,0,0,0.08)] relative shrink-0 w-full" data-name="div.group-sidebox">
      <div className="content-stretch flex flex-col gap-[20px] items-start p-[20px] relative size-full">
        <H3Htitle1 />
        <UlMenuListLinks />
      </div>
    </div>
  );
}

function AsideSidebarBlogs() {
  return (
    <div className="content-stretch flex flex-col gap-[30px] items-start shrink-0 sticky top-0 w-full" data-name="aside.sidebar-blogs">
      <DivGroupSidebox />
      <DivGroupSidebox1 />
    </div>
  );
}

function DivColLg() {
  return (
    <div className="content-stretch flex flex-col items-start max-w-[468px] px-[16px] relative self-stretch shrink-0 w-[468px]" data-name="div.col-lg-3">
      <AsideSidebarBlogs />
    </div>
  );
}

function DivRow() {
  return (
    <div className="content-stretch flex flex-wrap gap-0 h-[985.88px] items-start justify-center relative shrink-0 w-[1872px]" data-name="div.row">
      <DivColLg1 />
      <DivColLg />
    </div>
  );
}

function DivLayoutBlogs() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-name="div.layout-blogs">
      <OlBreadcrumb />
      <DivRow />
    </div>
  );
}

function H1() {
  return (
    <div className="content-stretch flex flex-col items-start mb-[-0.01px] pb-[0.8px] relative shrink-0 w-full" data-name="h4">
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

function A12() {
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
      <A12 />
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

function A13() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="a">
      <a className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] min-w-px relative text-[#231f20] text-[13px] tracking-[-0.78px]" href="https://dirtycoins.vn/pages/chinh-sach-the-thanh-vien" target="_blank">
        <p className="cursor-pointer leading-[19.5px]">Chính sách thẻ thành viên</p>
      </a>
    </div>
  );
}

function Li1() {
  return (
    <div className="content-stretch flex flex-col items-start pb-px relative shrink-0 w-full" data-name="li">
      <A13 />
    </div>
  );
}

function A14() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="a">
      <a className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] min-w-px relative text-[#231f20] text-[13px] tracking-[-0.78px]" href="https://dirtycoins.vn/pages/chinh-sach-bao-hanh" target="_blank">
        <p className="cursor-pointer leading-[19.5px]">Chính sách bảo hành</p>
      </a>
    </div>
  );
}

function Li2() {
  return (
    <div className="content-stretch flex flex-col items-start pb-px relative shrink-0 w-full" data-name="li">
      <A14 />
    </div>
  );
}

function A15() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="a">
      <a className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] min-w-px relative text-[#231f20] text-[13px] tracking-[-0.78px]" href="https://dirtycoins.vn/pages/chinh-sach-doi-tra" target="_blank">
        <p className="cursor-pointer leading-[19.5px]">Chính sách đổi trả/ hoàn tiền</p>
      </a>
    </div>
  );
}

function Li3() {
  return (
    <div className="content-stretch flex flex-col items-start pb-px relative shrink-0 w-full" data-name="li">
      <A15 />
    </div>
  );
}

function A16() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="a">
      <a className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] min-w-px relative text-[#231f20] text-[13px] tracking-[-0.78px]" href="https://dirtycoins.vn/pages/chinh-sach-bao-mat-1" target="_blank">
        <p className="cursor-pointer leading-[19.5px]">Chính sách bảo mật</p>
      </a>
    </div>
  );
}

function Li4() {
  return (
    <div className="content-stretch flex flex-col items-start pb-px relative shrink-0 w-full" data-name="li">
      <A16 />
    </div>
  );
}

function A17() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="a">
      <a className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] min-w-px relative text-[#231f20] text-[13px] tracking-[-0.78px]" href="https://dirtycoins.vn/pages/chinh-sach-van-chuyen-1" target="_blank">
        <p className="cursor-pointer leading-[19.5px]">Chính sách vận chuyển</p>
      </a>
    </div>
  );
}

function Li5() {
  return (
    <div className="content-stretch flex flex-col items-start pb-px relative shrink-0 w-full" data-name="li">
      <A17 />
    </div>
  );
}

function A18() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="a">
      <a className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] min-w-px relative text-[#231f20] text-[13px] tracking-[-0.78px]" href="https://dirtycoins.vn/pages/chinh-sach-kiem-hang" target="_blank">
        <p className="cursor-pointer leading-[19.5px]">Chính sách kiểm hàng</p>
      </a>
    </div>
  );
}

function Li6() {
  return (
    <div className="content-stretch flex flex-col items-start pb-px relative shrink-0 w-full" data-name="li">
      <A18 />
    </div>
  );
}

function A19() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="a">
      <a className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] min-w-px relative text-[#231f20] text-[13px] tracking-[-0.78px]" href="https://dirtycoins.vn/pages/chinh-sach-thanh-toan" target="_blank">
        <p className="cursor-pointer leading-[19.5px]">Chính sách thanh toán</p>
      </a>
    </div>
  );
}

function Li7() {
  return (
    <div className="content-stretch flex flex-col items-start pb-px relative shrink-0 w-full" data-name="li">
      <A19 />
    </div>
  );
}

function Ul() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[8px] items-start left-0 right-0 top-[40.79px]" data-name="ul">
      <Li1 />
      <Li2 />
      <Li3 />
      <Li4 />
      <Li5 />
      <Li6 />
      <Li7 />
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

function A20() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="a">
      <a className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] min-w-px relative text-[#231f20] text-[13px] tracking-[-0.78px]" href="https://dirtycoins.vn/pages/faq" target="_blank">
        <p className="cursor-pointer leading-[19.5px]">FAQ</p>
      </a>
    </div>
  );
}

function Li8() {
  return (
    <div className="content-stretch flex flex-col items-start pb-px relative shrink-0 w-full" data-name="li">
      <A20 />
    </div>
  );
}

function A21() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="a">
      <a className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] min-w-px relative text-[#231f20] text-[0px] tracking-[-0.78px]" href="https://dirtycoins.vn/pages/lien-he" target="_blank">
        <p className="cursor-pointer leading-[19.5px] text-[13px]">Liên hệ</p>
      </a>
    </div>
  );
}

function Li9() {
  return (
    <div className="content-stretch flex flex-col items-start pb-px relative shrink-0 w-full" data-name="li">
      <A21 />
    </div>
  );
}

function A22() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="a">
      <a className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] min-w-px relative text-[#231f20] text-[13px] tracking-[-0.78px]" href="https://dirtycoins.vn/pages/huong-dan-mua-hang" target="_blank">
        <p className="cursor-pointer leading-[19.5px]">Hướng dẫn mua hàng</p>
      </a>
    </div>
  );
}

function Li10() {
  return (
    <div className="content-stretch flex flex-col items-start pb-px relative shrink-0 w-full" data-name="li">
      <A22 />
    </div>
  );
}

function A23() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="a">
      <a className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] min-w-px relative text-[#231f20] text-[13px] tracking-[-0.78px]" href="https://dirtycoins.vn/pages/huong-dan-chon-size" target="_blank">
        <p className="cursor-pointer leading-[19.5px]">Hướng dẫn chọn size</p>
      </a>
    </div>
  );
}

function Li11() {
  return (
    <div className="content-stretch flex flex-col items-start pb-px relative shrink-0 w-full" data-name="li">
      <A23 />
    </div>
  );
}

function A24() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="a">
      <a className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] min-w-px relative text-[#231f20] text-[13px] tracking-[-0.78px]" href="https://dirtycoins.vn/pages/huong-dan-bao-quan" target="_blank">
        <p className="cursor-pointer leading-[19.5px]">Hướng dẫn bảo quản</p>
      </a>
    </div>
  );
}

function Li12() {
  return (
    <div className="content-stretch flex flex-col items-start pb-px relative shrink-0 w-full" data-name="li">
      <A24 />
    </div>
  );
}

function A25() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="a">
      <a className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] min-w-px relative text-[#231f20] text-[13px] tracking-[-0.78px]" href="https://dirtycoins.vn/pages/he-thong-cua-hang" target="_blank">
        <p className="cursor-pointer leading-[19.5px]">Hệ thống cửa hàng</p>
      </a>
    </div>
  );
}

function Li13() {
  return (
    <div className="content-stretch flex flex-col items-start pb-px relative shrink-0 w-full" data-name="li">
      <A25 />
    </div>
  );
}

function Ul1() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[8px] items-start left-0 right-0 top-[40.79px]" data-name="ul">
      <Li8 />
      <Li9 />
      <Li10 />
      <Li11 />
      <Li12 />
      <Li13 />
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

function A26() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="a">
      <a className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] min-w-px relative text-[#231f20] text-[13px] tracking-[-0.78px]" href="https://dirtycoins.vn/auth/200001142340/" target="_blank">
        <p className="cursor-pointer leading-[19.5px]">Tài khoản của tôi</p>
      </a>
    </div>
  );
}

function Li14() {
  return (
    <div className="content-stretch flex flex-col items-start pb-px relative shrink-0 w-full" data-name="li">
      <A26 />
    </div>
  );
}

function A27() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="a">
      <a className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] min-w-px relative text-[#231f20] text-[13px] tracking-[-0.78px]" href="https://dirtycoins.vn/auth/200001142340/" target="_blank">
        <p className="cursor-pointer leading-[19.5px]">Theo dõi đơn hàng</p>
      </a>
    </div>
  );
}

function Li15() {
  return (
    <div className="content-stretch flex flex-col items-start pb-px relative shrink-0 w-full" data-name="li">
      <A27 />
    </div>
  );
}

function A28() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="a">
      <a className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center leading-[0] min-w-px relative text-[#231f20] text-[13px] tracking-[-0.78px]" href="https://dirtycoins.vn/auth/200001142340/" target="_blank">
        <p className="cursor-pointer leading-[19.5px]">Đổi mật khẩu</p>
      </a>
    </div>
  );
}

function Li16() {
  return (
    <div className="content-stretch flex flex-col items-start pb-px relative shrink-0 w-full" data-name="li">
      <A28 />
    </div>
  );
}

function Ul2() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[8px] items-start left-0 right-0 top-[40.79px]" data-name="ul">
      <Li14 />
      <Li15 />
      <Li16 />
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
    <div className="absolute content-stretch flex flex-col gap-[16px] inset-[-1px_0_105px_0] items-start" data-name="div.footer-block">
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
    <div className="absolute content-stretch flex flex-col gap-[15.99px] inset-[96.8px_0_7.2px_0] items-start" data-name="div.footer-block">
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

function DivContainerFluid1() {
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

function A29() {
  return (
    <a className="content-stretch cursor-pointer flex items-start relative shrink-0 size-[30px]" href="https://dirtycoins.vn/blogs/news#1" target="_blank" data-name="a">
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

function A30() {
  return (
    <a className="content-stretch cursor-pointer flex items-start relative shrink-0 size-[30px]" href="https://dirtycoins.vn/blogs/news#2" target="_blank" data-name="a">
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

function A31() {
  return (
    <a className="content-stretch cursor-pointer flex items-start relative shrink-0 size-[30px]" href="https://dirtycoins.vn/blogs/news#3" target="_blank" data-name="a">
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

function A32() {
  return (
    <a className="content-stretch cursor-pointer flex items-start relative shrink-0 size-[30px]" href="https://dirtycoins.vn/blogs/news#4" target="_blank" data-name="a">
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
          <A29 />
          <A30 />
          <A31 />
          <A32 />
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
    <div className="content-stretch flex flex-col gap-[34px] items-start pt-[100px] relative shrink-0 w-full" data-name="footer.main-footer">
      <DivContainerFluid />
      <BannerWeeb05Png />
      <DivContainerFluid1 />
      <DivMainFooterCopyright />
    </div>
  );
}

export default function Component1920WLight() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start relative size-full" data-name="1920w light">
      <HeaderMainHeader />
      <DivLayoutBlogs />
      <FooterMainFooter />
    </div>
  );
}