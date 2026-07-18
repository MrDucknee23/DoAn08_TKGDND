import { useState, useEffect, useRef } from "react";
import sparkleJerseyModel from "@/assets/sparkle-jersey-model.jpg";

// ── Original 9 pages ──────────────────────────────────────────────────────────
import HomePage from "@/imports/1920WLight/index";
import ShopAllPage from "@/imports/1920WLight-1/index";
import ProductDetailPage from "@/imports/1920WLight-2/index";
import RollingStoneShopPage from "@/imports/1920WLight-3/index";
import RollingCollectionPage from "@/imports/1920WLight-4/index";
import BestSellersPage from "@/imports/1920WLight-5/index";
import NewsPage from "@/imports/1920WLight-6/index";
import ContactPage from "@/imports/1920WLight-7/index";
import AboutPage from "@/imports/1920WLight-8/index";

// ── New pages (13–22) ─────────────────────────────────────────────────────────
import OutdoorCollectionPage from "@/imports/1920WLight-13/index";
import AllProductsPage from "@/imports/1920WLight-14/index";
import OnePiecePage from "@/imports/1920WLight-15/index";
import SoccerCollectionPage from "@/imports/1920WLight-16/index";
import GraphicTeesPage from "@/imports/1920WLight-18/index";
import TopsPage from "@/imports/1920WLight-19/index";
import TshirtsPage from "@/imports/1920WLight-20/index";
import JerseysPage from "@/imports/1920WLight-21/index";
import ShirtsPage from "@/imports/1920WLight-22/index";

const DESIGN_WIDTH = 1920;

type PageId =
  | "home"
  | "shop-all"
  | "product"
  | "rolling-shop"
  | "rolling-collection"
  | "best-sellers"
  | "news"
  | "contact"
  | "about"
  | "outdoor-collection"
  | "all-products"
  | "one-piece"
  | "soccer-collection"
  | "graphic-tees"
  | "tops"
  | "tshirts"
  | "jerseys"
  | "shirts";

const navItems: { id: PageId; label: string }[] = [
  { id: "home",               label: "Trang chủ"     },
  { id: "shop-all",           label: "Shop"           },
  { id: "all-products",       label: "Tất cả SP"      },
  { id: "product",            label: "Chi tiết SP"    },
  { id: "rolling-shop",       label: "Rolling Stones SP" },
  { id: "rolling-collection", label: "BST Rolling"    },
  { id: "soccer-collection",  label: "Soccer"         },
  { id: "graphic-tees",       label: "Graphic Tees"   },
  { id: "tops",               label: "Tops"           },
  { id: "one-piece",          label: "One Piece"      },
  { id: "outdoor-collection", label: "Outdoor"        },
  { id: "best-sellers",       label: "Best Sellers"   },
  { id: "news",               label: "Tin tức"        },
  { id: "contact",            label: "Liên hệ"        },
  { id: "tshirts",            label: "T-Shirts"        },
  { id: "jerseys",            label: "Jerseys"         },
  { id: "shirts",             label: "Shirts"          },
  { id: "about",              label: "Về chúng tôi"   },
];

// ─────────────────────────────────────────────────────────────────────────────
// Feature 1a – Ancestor context detection
//
// Figma exports give every element a `data-name` attribute matching the Figma
// layer name. We walk up the DOM from the clicked element to the nearest
// section-level container, then scan ALL `data-name` values inside it to
// identify which collection the click belongs to.
//
// This lets us distinguish "SHOP NOW" inside a Soccer banner vs. an
// Outdoor banner vs. a Rolling Stones banner — even though all those buttons
// carry the same external href.
// ─────────────────────────────────────────────────────────────────────────────
const SECTION_BOUNDARY_NAMES = new Set([
  "new arrivals",
  "div.item-banner",
  "div.box-banner",
  "div.box-detail",
  "div.list-banner",
  "div.article",
  "section",
]);

function getContextPage(startEl: HTMLElement): PageId | null {
  let node: HTMLElement | null = startEl;

  while (node && node !== document.body) {
    const dn = (node.getAttribute("data-name") ?? "").toLowerCase();

    // 1. The element itself may already name the collection.
    if (dn.includes("soccer"))        return "soccer-collection";
    if (dn.includes("one piece") || dn.includes("one-piece")) return "one-piece";
    if (dn.includes("rolling stone")) return "rolling-collection";
    if (dn.includes("dragon ball"))   return "outdoor-collection";
    if (dn.includes("outdoor"))       return "outdoor-collection";

    // 2. At a recognised section boundary, scan ALL descendant data-names.
    if (SECTION_BOUNDARY_NAMES.has(dn) || node.tagName === "SECTION") {
      const inner = Array.from(node.querySelectorAll("[data-name]"))
        .map((el) => (el.getAttribute("data-name") ?? "").toLowerCase())
        .join("|");

      if (inner.includes("soccer"))        return "soccer-collection";
      if (inner.includes("one piece") || inner.includes("one-piece")) return "one-piece";
      if (inner.includes("rolling stone")) return "rolling-collection";
      if (inner.includes("dragon ball"))   return "outdoor-collection";
      if (inner.includes("outdoor"))       return "outdoor-collection";

      // Found the section but no specific collection → fall through to defaults.
      return null;
    }

    node = node.parentElement;
  }
  return null;
}

// ─────────────────────────────────────────────────────────────────────────────
// Feature 1b – href + text → PageId mapping
//
// text-based rules are checked first because Figma nav links all share the
// same external URL. Context-aware rules are applied for generic SHOP/XEM THÊM
// buttons before falling back to href-based rules.
// ─────────────────────────────────────────────────────────────────────────────
function mapLinkToPage(href: string, text: string, el: HTMLElement): PageId | null {
  // Normalize: lowercase + collapse all whitespace so stray newlines/spaces
  // from nested DOM elements don't break strict equality checks.
  const t = text.toLowerCase().replace(/\s+/g, " ").trim();
  const h = href.toLowerCase();

  // ── Breadcrumb "Bộ sưu tập" (href = /blogs/bo-suu-tap) → Best Sellers ──────
  // Must be checked BEFORE text rules because the text "bộ sưu tập" is also
  // used in the nav "Collections" label which maps to rolling-collection.
  // Exclude specific collection slugs that need their own routing.
  if (h.includes("/blogs/bo-suu-tap") &&
      !h.includes("one-piece") &&
      !h.includes("dragon-ball") &&
      !h.includes("blokecore") &&
      !h.includes("heritages") &&
      !h.includes("the-rolling-stones"))                     return "best-sellers";

  // ── Best Sellers page button text → specific pages ─────────────────────────
  if (t.includes("dragon ball"))                              return "outdoor-collection";
  if (t.includes("heritages"))                                return "graphic-tees";

  // ── Nav bar labels (unique text, shared URL) ──────────────────────────────
  if (t.includes("the rolling stones") || t.includes("rolling stones")) return "all-products";
  if (t === "collections")                                   return "best-sellers";
  if (t === "news"         || t.includes("tin tức"))     return "news";
  if (t === "contact"      || t.includes("liên hệ"))     return "contact";
  if (t.includes("about us") || t.includes("về chúng tôi")) return "about";
  if (t.includes("trang chủ"))                           return "home";
  if (t.includes("best seller"))                         return "best-sellers";
  if (t === "shop")                                      return "shop-all";

  // ── Specific nav items for new collection pages ───────────────────────────
  if (t === "soccer")                                    return "soccer-collection";
  if (t.includes("graphic tees") || t.includes("graphic-tees")) return "graphic-tees";
  if (t === "tops")                                      return "tops";
  if (t.includes("one piece") || t.includes("one-piece")) return "one-piece";
  if (t === "outdoor")                                   return "outdoor-collection";

  // ── Context-aware: SHOP NOW / XEM THÊM / generic collection buttons ──────
  // These buttons share a generic href so we read the banner section they
  // live inside to determine the correct destination.
  const isGenericShopLink =
    t.includes("shop now") ||
    t.includes("xem thêm") ||
    h.includes("dicostar.myharavan.com") ||
    h.includes("/collections/shop");

  if (isGenericShopLink) {
    const ctx = getContextPage(el);
    if (ctx) return ctx;
    // No specific context identified → default to shop-all
    return "shop-all";
  }

  // ── href-based fallback ───────────────────────────────────────────────────
  if (h.includes("/products/"))                              return "product";
  if (h.includes("blokecore"))                              return "soccer-collection";
  if (h.includes("heritages"))                              return "graphic-tees";
  if (h.includes("dragon-ball"))                             return "outdoor-collection";
  if (h.includes("the-rolling-stones"))                     return "all-products";
  if (h.includes("/blogs/") || h.includes("tin-tuc"))       return "news";
  if (h.includes("#coll-tab-2"))                            return "rolling-collection";
  if (h.includes("#coll-tab"))                              return "shop-all";
  if (h.includes("/collections/all"))                       return "all-products";
  if (h.includes("/collections/t-shirts") || h.includes("/collections/t_shirts")) return "tshirts";
  if (h.includes("/collections/jerseys"))                   return "jerseys";
  if (h.includes("/collections/shirts"))                    return "shirts";
  if (h.includes("/collections/tops"))                      return "tops";
  if (h.includes("/collections/"))                          return "shop-all";
  if (h.includes("contact") || h.includes("lien-he"))       return "contact";
  if (h.includes("about") || h.includes("ve-chung-toi"))    return "about";

  return null;
}

// ─────────────────────────────────────────────────────────────────────────────
export default function App() {
  const [page, setPage] = useState<PageId>("home");

  // Feature 2 – Responsive scaling
  const [scale, setScale]               = useState(1);
  const [wrapperHeight, setWrapperHeight] = useState(0);
  const innerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const update = () => setScale(Math.min(1, window.innerWidth / DESIGN_WIDTH));
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  useEffect(() => {
    const el = innerRef.current;
    if (!el) return;
    const sync = () => setWrapperHeight(el.offsetHeight);
    sync();
    const ro = new ResizeObserver(sync);
    ro.observe(el);
    return () => ro.disconnect();
  }, [page]);

  // Feature 3 – Hover image swap for Soccer Jersey Sparkle product card
  useEffect(() => {
    const el = innerRef.current;
    if (!el) return;

    // Find all product image containers for "Áo Thun DirtyCoins Soccer Jersey Sparkle"
    const productImgs = el.querySelectorAll<HTMLElement>(
      '[data-name="Áo Thun DirtyCoins Soccer Jersey Sparkle"]'
    );

    const overlays: HTMLImageElement[] = [];

    productImgs.forEach((container) => {
      // Avoid duplicate overlays
      if (container.querySelector(".hover-model-overlay")) return;

      const overlay = document.createElement("img");
      overlay.src = sparkleJerseyModel;
      overlay.alt = "Model wearing Soccer Jersey Sparkle";
      overlay.className = "hover-model-overlay";
      container.appendChild(overlay);
      overlays.push(overlay);
    });

    return () => {
      overlays.forEach((o) => o.remove());
    };
  }, [page]);

  const navigate = (id: PageId) => {
    setPage(id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Feature 1 – Event delegation for all <a> clicks in any Figma frame.
  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    // ── Logo click → Home ────────────────────────────────────────────────
    const clicked = e.target as HTMLElement;
    const logo = clicked.closest('[data-name="div.main-header--logo"]');
    if (logo) {
      e.preventDefault();
      navigate("home");
      return;
    }

    const anchor = clicked.closest("a");
    if (!anchor) return;

    const href   = anchor.getAttribute("href") ?? "";
    const text   = anchor.textContent ?? "";
    const mapped = mapLinkToPage(href, text, anchor);

    if (mapped) {
      e.preventDefault();
      navigate(mapped);
    }
    // No mapping → browser follows the external link normally.
  };

  // ─────────────────────────────────────────────────────────────────────────
  // Pages 13–17 use `relative size-full` layout where ALL children are
  // `position: absolute`. The root element has no intrinsic height so
  // ResizeObserver would measure 0. We wrap each in a container with an
  // explicit minHeight derived from the deepest `top-[…px]` value in each
  // file plus an ~700 px allowance for footer content.
  // ─────────────────────────────────────────────────────────────────────────
  // Use exact `height` (not minHeight) so CSS `calc(50% - X)` in the header
  // resolves correctly. Formula: height = 2 * (X + headerHeight/2) where X
  // is the value from `top: calc(50% - X)` and headerHeight = 83.0625px.
  const absolutePageStyle = (h: number): React.CSSProperties => ({
    position: "relative",
    height: h,
  });

  return (
    <div className="w-full bg-white">

      {/* ── Floating navigation pill ─────────────────────────────────────── */}
      <nav
        className="fixed bottom-4 left-1/2 z-[9999] flex gap-0.5 rounded-full p-1 shadow-2xl"
        style={{
          transform: "translateX(-50%)",
          background: "#231f20",
          border: "1px solid rgba(255,255,255,0.15)",
          maxWidth: "calc(100vw - 24px)",
          overflowX: "auto",
          scrollbarWidth: "none",
          WebkitOverflowScrolling: "touch",
        }}
      >
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => navigate(item.id)}
            style={{
              fontFamily:   "Montserrat, sans-serif",
              fontSize:     "clamp(8px, 1.8vw, 10px)",
              fontWeight:   page === item.id ? 700 : 400,
              padding:      "5px clamp(6px, 1.5vw, 10px)",
              borderRadius: "9999px",
              whiteSpace:   "nowrap",
              cursor:       "pointer",
              flexShrink:   0,
              transition:   "background 0.2s, color 0.2s",
              background:   page === item.id ? "#ffffff" : "transparent",
              color:        page === item.id ? "#231f20" : "rgba(255,255,255,0.8)",
              border:       "none",
              outline:      "none",
            }}
          >
            {item.label}
          </button>
        ))}
      </nav>

      {/* ── Scaled page viewport ─────────────────────────────────────────── */}
      <div
        style={{
          width:    "100vw",
          height:   wrapperHeight * scale || "auto",
          overflow: "hidden",
          position: "relative",
        }}
        onClick={handleClick}
      >
        <div
          ref={innerRef}
          style={{
            width:           `${DESIGN_WIDTH}px`,
            transformOrigin: "top left",
            transform:       `scale(${scale})`,
          }}
        >
          {/* ── Original 9 pages (flex-based layout, self-sizing) ── */}
          {page === "home"               && <HomePage />}
          {page === "shop-all"           && <ShopAllPage />}
          {page === "product"            && <ProductDetailPage />}
          {page === "rolling-shop"       && <RollingStoneShopPage />}
          {page === "rolling-collection" && <RollingCollectionPage />}
          {page === "best-sellers"       && <BestSellersPage />}
          {page === "news"               && <NewsPage />}
          {page === "contact"            && <ContactPage />}
          {page === "about"              && <AboutPage />}

          {/* ── New pages (absolute-positioned layout, needs minHeight) ── */}
          {page === "outdoor-collection" && (
            <div style={absolutePageStyle(8607)}>
              <OutdoorCollectionPage />
            </div>
          )}
          {page === "all-products" && (
            <div style={absolutePageStyle(16367)}>
              <AllProductsPage />
            </div>
          )}
          {page === "one-piece" && (
            <div style={absolutePageStyle(5595)}>
              <OnePiecePage />
            </div>
          )}
          {page === "soccer-collection" && (
            <div style={absolutePageStyle(7227)}>
              <SoccerCollectionPage />
            </div>
          )}
          {page === "graphic-tees" && (
            <div style={absolutePageStyle(7227)}>
              <GraphicTeesPage />
            </div>
          )}
          {/* Pages 19–22 use flex layout — self-sizing, no wrapper needed */}
          {page === "tops"    && <TopsPage />}
          {page === "tshirts" && <TshirtsPage />}
          {page === "jerseys" && <JerseysPage />}
          {page === "shirts"  && <ShirtsPage />}
        </div>
      </div>

      {/* Spacer so floating nav never overlaps the footer */}
      <div style={{ height: 64 }} />
    </div>
  );
}
