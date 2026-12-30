import { Select, FaqItem } from "./Controls";
import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from "react";
import {
  ArrowUpRight,
  ArrowRight,
  Check,
  ChevronRight,
  Droplets,
  Gauge,
  ShieldCheck,
  Snowflake,
  CarFront,
  Truck,
  Menu,
  X,
  Search,
  SlidersHorizontal,
  Plus,
  Scale,
  Download,
  Flame,
  MoveRight,
  Moon,
  Sun,
  Globe,
} from "lucide-react";
import { products, featured, type Product } from "./data/products";
import { emptyFilters, filterProducts, type Filters } from "./catalog";

import { usePreferences } from "./i18n/Preferences";
import { type Language, type Translator } from "./i18n/core";
import { buildSpecificationText } from "./specification";

const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`;
const heroScenes = [
  { image: "hero/spring-5w30.webp", product: products[4] },
  { image: "hero/summer-5w40.webp", product: products[3] },
  { image: "hero/coast-0w20.webp", product: products[5] },
  { image: "hero/thaw-10w40.webp", product: products[2] },
  { image: "hero/stream-0w20.webp", product: products[5] },
  { image: "hero/winter-20w50.webp", product: products[0] },
  { image: "hero/winter-15w40.webp", product: products[1] },
  { image: "hero/gold-5w30.webp", product: products[4] },
];
function tilt(event: PointerEvent<HTMLElement>, target: "hero" | "card", degrees: number) {
  if (event.pointerType === "touch" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const bounds = event.currentTarget.getBoundingClientRect();
  const x = ((event.clientX - bounds.left) / bounds.width - 0.5) * 2;
  const y = ((event.clientY - bounds.top) / bounds.height - 0.5) * 2;
  event.currentTarget.style.setProperty(`--${target}-rx`, `${(-y * degrees).toFixed(2)}deg`);
  event.currentTarget.style.setProperty(`--${target}-ry`, `${(x * degrees).toFixed(2)}deg`);
}
function resetTilt(element: HTMLElement, target: "hero" | "card") {
  element.style.setProperty(`--${target}-rx`, "0deg");
  element.style.setProperty(`--${target}-ry`, "0deg");
}
function getRoute() {
  return (window.location.hash.slice(1) || "/").split("?")[0];
}
const segment = (type: string) =>
  type === "diesel" ? "Dizel texnikasi" : "Yengil avtomobillar";
function Logo({ footer = false }: { footer?: boolean }) {
  return (
    <img
      className={footer ? "site-logo site-logo-footer" : "site-logo"}
      src={asset(footer ? "regol-logo-dark.webp" : "regol-logo.webp")}
      alt="REGOL"
      width={footer ? 500 : 700}
      height={footer ? 168 : 144}
    />
  );
}
function App() {
  const { t, language, setLanguage, theme, setTheme, countProducts } =
    usePreferences();

  const [route, setRoute] = useState(getRoute);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [finderOpen, setFinderOpen] = useState(false);
  const [compareOpen, setCompareOpen] = useState(false);
  const [compared, setCompared] = useState<string[]>([]);
  const [notice, setNotice] = useState("");
  useEffect(() => {
    const change = () => {
      setRoute(getRoute());
      setMobileOpen(false);
      window.scrollTo({ top: 0, behavior: "instant" });
    };
    window.addEventListener("hashchange", change);
    return () => window.removeEventListener("hashchange", change);
  }, []);
  useEffect(() => {
    const title = route.startsWith("/mahsulot/")
      ? products.find((p) => route.endsWith(p.slug))?.name
      : (
          {
            "/": "Har bir kilometrda ishonch.",
            "/katalog": "Motor moylari katalogi",
            "/texnologiya": "Moy texnologiyasi",
            "/biz-haqimizda": "Brend haqida",
          } as Record<string, string>
        )[route];
    document.title = `${t(title || "Sahifa topilmadi")} | Rigol Oil`;
    document
      .querySelector('meta[property="og:title"]')
      ?.setAttribute("content", document.title);
    const description = t(
      "Motor moylari katalogi. 12 ta mahsulot, 4L va 20L qadoqlar, batafsil texnik ma’lumotlar.",
    );
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", description);
    document
      .querySelector('meta[property="og:description"]')
      ?.setAttribute("content", description);
  }, [route, t]);
  useEffect(() => {
    if (notice) {
      const timer = setTimeout(() => setNotice(""), 4000);
      return () => clearTimeout(timer);
    }
  }, [notice]);
  const toggleCompare = (id: string) => {
    setCompared((prev) => {
      if (prev.includes(id)) return prev.filter((v) => v !== id);
      if (prev.length === 3) {
        setNotice(
          "Bir vaqtda 3 ta mahsulotni taqqoslash mumkin. Avval bittasini olib tashlang.",
        );
        return prev;
      }
      return [...prev, id];
    });
  };
  const card = (p: Product) => (
    <ProductCard
      key={p.id}
      product={p}
      selected={compared.includes(p.id)}
      toggleCompare={toggleCompare}
    />
  );
  const selectedProducts = products.filter((p) => compared.includes(p.id));
  return (
    <>
      <a
        className="skip-link"
        href="#main-content"
        onClick={(e) => {
          e.preventDefault();
          document.getElementById("main-content")?.focus();
        }}
      >
        {t("Asosiy kontentga o‘tish")}{" "}
      </a>
      <header className="header">
        <div className="shell header-inner">
          <a href="#/" aria-label={t("Rigol Oil bosh sahifa")}>
            <Logo />
          </a>
          <nav
            aria-label={t("Asosiy navigatsiya")}
            className={mobileOpen ? "navigation is-open" : "navigation"}
          >
            {[
              ["/", "Bosh sahifa"],
              ["/katalog", "Mahsulotlar"],
              ["/texnologiya", "Texnologiya"],
              ["/biz-haqimizda", "Biz haqimizda"],
            ].map(([url, label]) => (
              <a
                key={url}
                href={`#${url}`}
                className={route === url ? "active" : ""}
                aria-current={route === url ? "page" : undefined}
              >
                {t(label)}
              </a>
            ))}
            <button
              className="mobile-finder"
              onClick={() => {
                setMobileOpen(false);
                setFinderOpen(true);
              }}
            >
              {t("Moy tanlash")} <ArrowUpRight size={16} />
            </button>
          </nav>
          <div className="header-actions">
            <label className="language-control">
              <Globe size={15} />
              <Select
                aria-label={t("Tilni tanlang")}
                value={language}
                onChange={(e) => setLanguage(e.target.value as Language)}
              >
                <option value="uz" lang="uz">
                  O‘zbekcha
                </option>
                <option value="en" lang="en">
                  English
                </option>
                <option value="ru" lang="ru">
                  Русский
                </option>
              </Select>
            </label>
            <button
              className="theme-toggle"
              aria-label={t(
                theme === "dark"
                  ? "Kunduzgi rejimni yoqish"
                  : "Tungi rejimni yoqish",
              )}
              aria-pressed={theme === "dark"}
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            >
              {theme === "dark" ? <Sun size={19} /> : <Moon size={19} />}
            </button>
            <button
              className="button button-small"
              onClick={() => setFinderOpen(true)}
            >
              {t("Moy tanlash")} <ArrowUpRight size={17} />
            </button>
            <button
              className="menu-button"
              aria-label={t(mobileOpen ? "Menyuni yopish" : "Menyuni ochish")}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </header>
      <main id="main-content" tabIndex={-1}>
        {route === "/" ? (
          <Home card={card} openFinder={() => setFinderOpen(true)} />
        ) : route === "/katalog" ? (
          <Catalog card={card} />
        ) : route === "/texnologiya" ? (
          <Technology openFinder={() => setFinderOpen(true)} />
        ) : route === "/biz-haqimizda" ? (
          <About />
        ) : route.startsWith("/mahsulot/") ? (
          <ProductDetail
            product={products.find((p) => route.endsWith(p.slug))}
            card={card}
            toggleCompare={toggleCompare}
            compared={compared}
          />
        ) : (
          <NotFound />
        )}
      </main>
      <footer className="footer">
        <div className="shell footer-top">
          <div>
            <a href="#/" aria-label={t("Rigol Oil bosh sahifa")}>
              <Logo footer />
            </a>
            <p>
              {t("Har bir kilometrda ishonch.")} <br />
              {t("Dvigatel himoyasi to‘g‘ri tanlovdan boshlanadi.")}{" "}
            </p>
          </div>
          <div>
            <h3>{t("Kashf eting")}</h3>
            <a href="#/katalog">{t("Mahsulotlar katalogi")}</a>
            <a href="#/texnologiya">{t("Moy texnologiyasi")}</a>
            <a href="#/biz-haqimizda">{t("Biz haqimizda")}</a>
          </div>
          <div>
            <h3>{t("To‘g‘ri moyni toping")}</h3>
            <a href="#/katalog?type=passenger">
              {t("Yengil avtomobillar uchun")}
            </a>
            <a href="#/katalog?type=diesel">
              {t("Dizel texnikasi uchun")}
            </a>
            <button className="text-button" onClick={() => setFinderOpen(true)}>
              {t("Tanlash yordamchisi")} <ArrowUpRight size={15} />
            </button>
          </div>
          <div className="footer-note">
            <Droplets size={26} />
            <p>
              {t(
                "Moy tanlashda texnika ishlab chiqaruvchisining qovushqoqlik va standart talablariga amal qiling.",
              )}{" "}
            </p>
          </div>
        </div>
        <div className="shell footer-bottom">
          <span>© {new Date().getFullYear()} Rigol Oil</span>
          <span>
            {t("Mahsulot ma’lumotlari:")}{" "}
            {t("REGOL katalogi va taqdim etilgan yorliqlar")}
          </span>
          <a href="#/katalog">
            {t("Harakat davom etadi.")} <ArrowUpRight size={14} />
          </a>
        </div>
      </footer>
      {compared.length > 0 && (
        <div className="compare-bar">
          <Scale size={20} />
          <span>
            <strong>{countProducts(compared.length)}</strong>
            <small>{t("Taqqoslash uchun tanlandi")}</small>
          </span>
          <button
            className="button"
            disabled={compared.length < 2}
            onClick={() => setCompareOpen(true)}
          >
            {t("Taqqoslash")} <ArrowRight size={17} />
          </button>
          <button
            className="icon-button"
            aria-label={t("Taqqoslash ro‘yxatini tozalash")}
            onClick={() => setCompared([])}
          >
            <X size={19} />
          </button>
        </div>
      )}
      {notice && (
        <div role="status" className="toast">
          {t(notice)}
        </div>
      )}
      <Dialog
        open={finderOpen}
        onClose={() => setFinderOpen(false)}
        title={t("Dvigatelingizga mos tanlov")}
      >
        <Finder onClose={() => setFinderOpen(false)} />
      </Dialog>
      <Dialog
        open={compareOpen}
        onClose={() => setCompareOpen(false)}
        title={t("Mahsulotlarni taqqoslang")}
        wide
      >
        <div className="table-scroll">
          <table className="comparison">
            <thead>
              <tr>
                <th scope="col">{t("Xususiyat")}</th>
                {selectedProducts.map((p) => (
                  <th scope="col" key={p.id}>
                    <img src={asset(p.image)} alt="" />
                    <a
                      href={`#/mahsulot/${p.slug}`}
                      onClick={() => setCompareOpen(false)}
                    >
                      {t(p.name)}
                    </a>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                ["Qovushqoqlik", (p: Product) => p.viscosity],
                ["Tarkib", (p: Product) => p.formulation],
                ["Qo‘llanish", (p: Product) => segment(p.type)],
                ["Qadoq", (p: Product) => p.volume],
                ["Standartlar", (p: Product) => p.standards.join(", ")],
              ].map(([label, value]) => (
                <tr key={label as string}>
                  <th scope="row">{t(label as string)}</th>
                  {selectedProducts.map((p) => (
                    <td key={p.id}>
                      {t((value as (p: Product) => string)(p))}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="small-note">
          {t(
            "Standartlar manba katalogidan olingan. Yakuniy tanlovni avtomobilingiz qo‘llanmasi bilan tekshiring.",
          )}{" "}
        </p>
      </Dialog>
    </>
  );
}

function Home({
  card,
  openFinder,
}: {
  card: (p: Product) => ReactNode;
  openFinder: () => void;
}) {
  const { t } = usePreferences();

  const [heroIndex, setHeroIndex] = useState(0);
  const [heroPaused, setHeroPaused] = useState(false);
  const hero = heroScenes[heroIndex].product;
  useEffect(() => {
    if (heroPaused || window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;
    const timer = window.setInterval(
      () => setHeroIndex((current) => (current + 1) % heroScenes.length),
      6500,
    );
    return () => window.clearInterval(timer);
  }, [heroPaused]);
  return (
    <>
      <section className="hero">
        <div className="shell hero-grid">
          <div className="hero-copy">
            <div className="hero-intro">
              <span className="red-line" />
              {t("Dvigatelga e’tibor. Yo‘lga ishonch.")}{" "}
            </div>
            <div className="made-in-china">MADE IN CHINA</div>
            <h1>
              {t("Har bir")} <br />
              {t("kilometrda")} <br />
              {t("ishonch.")}{" "}
            </h1>
            <p>
              {t("Kundalik yo‘llardan katta masofalargacha.")}{" "}
              <br className="desktop-break" />{" "}
              {t("Dvigatelingiz uchun to‘g‘ri motor moyini tanlang.")}{" "}
            </p>
            <div className="hero-buttons">
              <a className="button" href="#/katalog">
                {t("Mahsulotlarni ko‘rish")} <ArrowUpRight size={20} />
              </a>
              <button className="hero-secondary" onClick={openFinder}>
                {t("Moy tanlash")} <ArrowRight size={18} />
              </button>
            </div>
            <div className="hero-proof">
              <span className="german-stripes" aria-hidden="true" />
              <div>
                <strong>{t("Nemis qo‘shimchalari")}</strong>
                <span>{t("REGOL formulalarining tarkibida")}</span>
              </div>
            </div>
          </div>
          <div
            className="hero-display hero-photo-display"
            onPointerMove={(event) => tilt(event, "hero", 3)}
            onPointerLeave={(event) => resetTilt(event.currentTarget, "hero")}
            onMouseEnter={() => setHeroPaused(true)}
            onMouseLeave={(event) => {
              resetTilt(event.currentTarget, "hero");
              setHeroPaused(false);
            }}
            onFocusCapture={() => setHeroPaused(true)}
            onBlurCapture={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget))
                setHeroPaused(false);
            }}
          >
            <img
              className="hero-scene"
              key={heroScenes[heroIndex].image}
              src={asset(heroScenes[heroIndex].image)}
              alt={`${t(hero.name)} ${hero.volume}`}
              fetchPriority={heroIndex === 0 ? "high" : undefined}
            />
            <div className="hero-product-info">
              <div>
                <span>
                  {t(
                    hero.series === "Premium"
                      ? "Premium seriya"
                      : "To‘liq sintetik motor moyi",
                  )}
                </span>
                <strong>REGOL {hero.viscosity}</strong>
              </div>
              <a
                href={`#/mahsulot/${hero.slug}`}
                aria-label={t("{name} haqida batafsil", { name: t(hero.name) })}
              >
                <ArrowUpRight size={24} />
              </a>
            </div>
            <div className="hero-controls">
              {heroScenes.map(({ product: p }, i) => (
                <button
                  key={`${p.id}-${i}`}
                  className={i === heroIndex ? "selected" : ""}
                  aria-label={`${i + 1}: ${t(p.name)}, ${p.volume}`}
                  aria-pressed={i === heroIndex}
                  onClick={() => setHeroIndex(i)}
                >
                  <span />
                  <span className="hero-control-number">{String(i + 1).padStart(2, "0")}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
        <div className="hero-bottom shell">
          <span>{t("Motor moylari. Ongli tanlov.")}</span>
          <a href="#/texnologiya">
            {t("Himoya qanday ishlaydi?")} <ArrowDownIcon />
          </a>
        </div>
      </section>
      <section
        className="benefit-strip"
        aria-label={t("Mahsulot afzalliklari")}
      >
        <div className="shell benefit-grid">
          <div>
            <ShieldCheck />
            <span>
              {t("Dvigatel himoyasi")}
              <small>{t("Yeyilish va ishqalanishga qarshi")}</small>
            </span>
          </div>
          <div>
            <Gauge />
            <span>
              {t("Barqaror ishlash")}
              <small>{t("Kundalik va yuqori yuklamalarda")}</small>
            </span>
          </div>
          <div>
            <Snowflake />
            <span>
              {t("Sovuqqa tayyor")}
              <small>{t("Mos qovushqoqlikni tanlang")}</small>
            </span>
          </div>
          <div>
            <Droplets />
            <span>
              {t("4L va 20L")}
              <small>{t("Vazifangizga mos qadoqlar")}</small>
            </span>
          </div>
        </div>
      </section>
      <section className="section shell">
        <div className="section-heading">
          <div>
            <span className="section-kicker">{t("Mahsulotlarimiz")}</span>
            <h2>
              {t("Dvigatelingiz uchun")} <br />
              {t("o‘ziga mos formula.")}{" "}
            </h2>
          </div>
          <div>
            <p>
              {t("Yengil avtomobil yoki og‘ir texnika.")} <br />
              {t("Har bir talab uchun puxta tanlov.")}{" "}
            </p>
            <a className="underlined-link" href="#/katalog">
              {t("Barcha mahsulotlar")} <ArrowUpRight size={19} />
            </a>
          </div>
        </div>
        <div className="product-grid">{featured.map(card)}</div>
      </section>
      <section className="applications shell">
        <a className="application passenger" href="#/katalog?type=passenger">
          <div className="application-top">
            <CarFront size={35} strokeWidth={1.3} />
            <span>{t("4L qadoq")}</span>
          </div>
          <div>
            <h2>
              {t("Shahar ritmida.")} <br />
              {t("Uzoq yo‘llarda.")}{" "}
            </h2>
            <p>{t("Yengil avtomobillar uchun motor moylari")}</p>
          </div>
          <span className="application-link">
            {t("8 ta mahsulotni ko‘rish")} <ArrowUpRight />
          </span>
        </a>
        <a className="application diesel" href="#/katalog?type=diesel">
          <div className="application-top">
            <Truck size={35} strokeWidth={1.3} />
            <span>{t("20L qadoq")}</span>
          </div>
          <div>
            <h2>
              {t("Katta yuklama.")} <br />
              {t("Barqaror himoya.")}
            </h2>
            <p>{t("Dizel dvigatellari va tijorat texnikasi uchun")}</p>
          </div>
          <span className="application-link">
            {t("4 ta mahsulotni ko‘rish")} <ArrowUpRight />
          </span>
        </a>
      </section>
      <section className="section shell engineering">
        <div className="engineering-visual">
          <div className="oil-ring ring-one" />
          <div className="oil-ring ring-two" />
          <Droplets className="engineering-drop" size={78} strokeWidth={1} />
          <span className="engineering-caption">
            {t("To‘g‘ri formula.")} <br />
            {t("Ishonchli himoya.")}{" "}
          </span>
          <span className="engineering-grade">
            SAE <strong>5W-30</strong>
          </span>
        </div>
        <div className="engineering-copy">
          <span className="section-kicker">
            {t("Moy ortidagi texnologiya")}
          </span>
          <h2>
            {t("Kuchli himoya")} <br />
            {t("har bir tomchida.")}{" "}
          </h2>
          <p>
            {t(
              "Motor moyi shunchaki suyuqlik emas. U harakatdagi qismlar orasida himoya qatlami hosil qiladi, ishqalanishni kamaytiradi va dvigatelning toza ishlashiga yordam beradi.",
            )}{" "}
          </p>
          <div className="engineering-points">
            <span>
              <Check size={17} /> {t("Vazifaga mos qovushqoqlik")}{" "}
            </span>
            <span>
              <Check size={17} /> {t("Mahsulotga xos qo‘shimchalar")}{" "}
            </span>
            <span>
              <Check size={17} />{" "}
              {t("Mahsulotga xos API va ACEA standartlari")}{" "}
            </span>
          </div>
          <a className="underlined-link" href="#/texnologiya">
            {t("Texnologiya bilan tanishing")} <ArrowUpRight size={19} />
          </a>
        </div>
      </section>
      <FinderBanner onClick={openFinder} />
    </>
  );
}
function ArrowDownIcon() {
  return <ArrowRight size={15} className="rotate-down" />;
}
function ProductCard({
  product: p,
  selected,
  toggleCompare,
}: {
  product: Product;
  selected: boolean;
  toggleCompare: (id: string) => void;
}) {
  const { t } = usePreferences();

  return (
    <article className="product-card">
      <div
        className="product-card-visual"
        onPointerMove={(event) => tilt(event, "card", 4)}
        onPointerLeave={(event) => resetTilt(event.currentTarget, "card")}
      >
        <span
          className={`product-series ${p.series === "Premium" ? "premium" : ""}`}
        >
          {t(p.series === "Motor oil" ? "Motor moyi" : p.series)}
        </span>
        <button
          className={`compare-toggle ${selected ? "is-selected" : ""}`}
          onClick={() => toggleCompare(p.id)}
          aria-label={t(
            selected
              ? "{name} taqqoslashdan olib tashlash"
              : "{name} taqqoslashga qo‘shish",
            { name: `${t(p.name)} ${p.volume}` },
          )}
          aria-pressed={selected}
        >
          {selected ? <Check size={17} /> : <Plus size={17} />}
        </button>
        <a
          href={`#/mahsulot/${p.slug}`}
          aria-label={t("{name} haqida batafsil", {
            name: `${t(p.name)} ${p.volume}`,
          })}
        >
          <img
            src={asset(p.image)}
            alt={`${t(p.name)}, ${p.volume}`}
            loading="lazy"
            width="320"
            height="320"
          />
        </a>
        <span className="volume-tag">{p.volume.replace("L", " L")}</span>
      </div>
      <div className="product-card-body">
        <span className="product-type">
          {t(p.formulation)}
        </span>
        <a className="product-title" href={`#/mahsulot/${p.slug}`}>
          <h3>
            REGOL {p.viscosity}
            {p.series === "Premium" ? " Premium" : ""}
            {p.type === "diesel" ? ` ${t("Dizel")}` : ""}
          </h3>
          <ArrowUpRight size={20} />
        </a>
        <p>{p.standards.slice(0, 2).join(" / ")}</p>
        <div className="product-card-bottom">
          {p.type === "diesel" ? <Truck size={15} /> : <CarFront size={15} />}{" "}
          {t(segment(p.type))}
        </div>
      </div>
    </article>
  );
}
function Catalog({ card }: { card: (p: Product) => ReactNode }) {
  const { t, countProducts } = usePreferences();

  const readFilters = () => {
    const q = new URLSearchParams(window.location.hash.split("?")[1]);
    const type = q.get("type");
    return {
      ...emptyFilters,
      type: type === "passenger" || type === "diesel" ? type : "all",
      viscosity: q.get("viscosity") || "all",
      query: q.get("q") || "",
    };
  };
  const [filters, setFilters] = useState<Filters>(readFilters);
  const [sort, setSort] = useState("default");
  useEffect(() => {
    const update = () => setFilters(readFilters());
    window.addEventListener("hashchange", update);
    return () => window.removeEventListener("hashchange", update);
  }, []);
  const change = (key: keyof Filters, value: string) =>
    setFilters((prev) => ({ ...prev, [key]: value }));
  const searchableProducts = products.map((p) => ({
    ...p,
    searchTerms: [
      t(p.formulation),
      t(p.series),
      t(segment(p.type)),
      t(p.description),
    ],
  }));
  const filtered = filterProducts(searchableProducts, filters);
  const shown =
    sort === "viscosity"
      ? [...filtered].sort(
          (a, b) => parseInt(a.viscosity) - parseInt(b.viscosity),
        )
      : filtered;
  return (
    <>
      <PageIntro
        breadcrumb={t("Mahsulotlar")}
        title={t("To‘g‘ri moy. Ishonchli harakat.")}
        description={t(
          "Qovushqoqlik, tarkib yoki standart bo‘yicha qidiring. Dvigatelingiz talablariga mos mahsulotni toping.",
        )}
      />
      <section className="shell catalog-section">
        <div className="catalog-toolbar">
          <div className="segment-tabs" role="group" aria-label={t("Dvigatel turi")}>
            {([
              ["all", "Barcha mahsulotlar"],
              ["passenger", "Yengil avtomobillar"],
              ["diesel", "Dizel texnikasi"],
            ] as const).map(([type, label]) => (
              <button
                key={type}
                className={filters.type === type ? "active" : ""}
                aria-pressed={filters.type === type}
                onClick={() => change("type", type)}
              >
                {t(label)}{" "}
                <span>
                  {type === "all"
                    ? products.length
                    : products.filter((p) => p.type === type).length}
                </span>
              </button>
            ))}
          </div>
          <label className="search-input">
            <Search size={19} />
            <input
              value={filters.query}
              onChange={(e) => change("query", e.target.value)}
              placeholder={t("Masalan: 5W-30, API SP")}
              aria-label={t("Mahsulot qidirish")}
            />
            {filters.query && (
              <button
                aria-label={t("Qidiruvni tozalash")}
                onClick={() => change("query", "")}
              >
                <X size={16} />
              </button>
            )}
          </label>
        </div>
        <div className="filter-row">
          <span className="filter-label">
            <SlidersHorizontal size={17} /> {t("Saralash")}{" "}
          </span>
          <label>
            <span className="sr-only">{t("Qovushqoqlik")}</span>
            <Select
              aria-label={t("Qovushqoqlik")}
              value={filters.viscosity}
              onChange={(e) => change("viscosity", e.target.value)}
            >
              <option value="all">{t("Barcha qovushqoqliklar")}</option>
              {[...new Set(products.map((p) => p.viscosity))]
                .sort((a, b) => parseInt(a) - parseInt(b))
                .map((v) => (
                  <option key={v} value={v}>
                    {t(v)}
                  </option>
                ))}
            </Select>
          </label>
          <label>
            <span className="sr-only">{t("Tarkib")}</span>
            <Select
              aria-label={t("Tarkib")}
              value={filters.formulation}
              onChange={(e) => change("formulation", e.target.value)}
            >
              <option value="all">{t("Barcha tarkiblar")}</option>
              {["To‘liq sintetik", "Yarim sintetik", "Mineral"].map((v) => (
                <option key={v} value={v}>
                  {t(v)}
                </option>
              ))}
            </Select>
          </label>
          <button
            className="clear-filters"
            onClick={() => {
              setFilters(emptyFilters);
              setSort("default");
            }}
          >
            {t("Tozalash")}{" "}
          </button>
          <label className="sort-select">
            <span className="sr-only">{t("Tartiblash")}</span>
            <Select
              aria-label={t("Tartiblash")}
              value={sort}
              onChange={(e) => setSort(e.target.value)}
            >
              <option value="default">{t("Katalog tartibida")}</option>
              <option value="viscosity">{t("Qovushqoqlik bo‘yicha")}</option>
            </Select>
          </label>
        </div>
        <div className="results-caption">
          <span role="status">
            {t("{count} topildi", { count: countProducts(shown.length) })}
          </span>
          <span>
            <Scale size={15} /> {t("Taqqoslash uchun + ni bosing")}{" "}
          </span>
        </div>
        {shown.length ? (
          <div className="product-grid">{shown.map(card)}</div>
        ) : (
          <div className="empty-state">
            <Search size={34} />
            <h2>{t("Mos mahsulot topilmadi")}</h2>
            <p>
              {t("Boshqa qovushqoqlikni tanlang yoki filtrlarni tozalang.")}
            </p>
            <button className="button" onClick={() => setFilters(emptyFilters)}>
              {t("Filtrlarni tozalash")}{" "}
            </button>
          </div>
        )}
        <p className="catalog-disclaimer">
          {t(
            "Standartlar REGOL katalogi yoki taqdim etilgan mahsulot yorlig‘i asosida keltirilgan. Moslikni texnika ishlab chiqaruvchisining qo‘llanmasi bilan tekshiring.",
          )}{" "}
        </p>
      </section>
    </>
  );
}
function PageIntro({
  breadcrumb,
  title,
  description,
}: {
  breadcrumb: string;
  title: string;
  description: string;
}) {
  const { t } = usePreferences();

  return (
    <section className="page-intro">
      <div className="shell">
        <div className="breadcrumbs">
          <a href="#/">{t("Bosh sahifa")}</a>
          <ChevronRight size={13} />
          <span>{breadcrumb}</span>
        </div>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
    </section>
  );
}
function ProductGallery({ product }: { product: Product }) {
  const { t } = usePreferences();
  const [selectedImage, setSelectedImage] = useState("");
  const images = product.galleryImages?.length ? product.galleryImages : [product.image];
  const currentImage = images.includes(selectedImage) ? selectedImage : images[0];

  return (
    <div className="detail-gallery">
      <div className="detail-image">
        <span className="product-series">{t(product.series)}</span>
        <img src={asset(currentImage)} alt={`${t(product.name)}, ${product.volume}`} />
        <span className="detail-image-caption">
          {t("Asl mahsulot qadog‘i ·")} {product.volume}
        </span>
      </div>
      {images.length > 1 && (
        <div className="detail-gallery-thumbs" role="group" aria-label={t("Mahsulot rasmlari")}>
          {images.map((image, index) => (
            <button
              type="button"
              key={image}
              className={image === currentImage ? "active" : ""}
              onClick={() => setSelectedImage(image)}
              aria-pressed={image === currentImage}
              aria-label={`${t(product.name)}, ${index + 1}/${images.length}`}
            >
              <img src={asset(image)} alt="" loading="lazy" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
function ProductDetail({
  product: p,
  card,
  toggleCompare,
  compared,
}: {
  product?: Product;
  card: (p: Product) => ReactNode;
  toggleCompare: (id: string) => void;
  compared: string[];
}) {
  const { t, language } = usePreferences();

  if (!p) return <NotFound />;
  return (
    <section className="shell detail-page">
      <div className="breadcrumbs">
        <a href="#/">{t("Bosh sahifa")}</a>
        <ChevronRight size={13} />
        <a href="#/katalog">{t("Mahsulotlar")}</a>
        <ChevronRight size={13} />
        <span>
          {p.viscosity} {t(p.series)}
        </span>
      </div>
      <div className="detail-grid">
        <ProductGallery product={p} />
        <div className="detail-copy">
          <span className="section-kicker">{t(segment(p.type))}</span>
          <h1>
            REGOL
            <br />
            {p.viscosity}
            {p.series === "Premium" && <small>Premium</small>}
          </h1>
          <span className="detail-formulation">
            {t(p.formulation + " motor moyi")}
          </span>
          <p>{t(p.description)}</p>
          <div className="detail-quick-specs">
            <div>
              <span>{t("Qovushqoqlik")}</span>
              <strong>{p.viscosity}</strong>
            </div>
            <div>
              <span>{t("Qadoq hajmi")}</span>
              <strong>{p.volume.replace("L", " L")}</strong>
            </div>
            <div>
              <span>{t("Qo‘shimchalar")}</span>
              <strong>{t(p.additive)}</strong>
            </div>
          </div>
          <button className="button" onClick={() => toggleCompare(p.id)}>
            {compared.includes(p.id) ? (
              <Check size={18} />
            ) : (
              <Scale size={18} />
            )}{" "}
            {t(
              compared.includes(p.id)
                ? "Taqqoslashga qo‘shilgan"
                : "Taqqoslashga qo‘shish",
            )}
          </button>
          <button
            className="download-button"
            onClick={() => downloadSpecs(p, t, language)}
          >
            <Download size={17} /> {t("Texnik ma’lumotlarni yuklab olish")}{" "}
          </button>
        </div>
      </div>
      <div className="detail-information">
        <section>
          <h2>{t("Ishlash xususiyatlari")}</h2>
          <ul className="feature-list">
            {p.features.map((f) => (
              <li key={f}>
                <Check size={18} />
                {t(f)}
              </li>
            ))}
          </ul>
        </section>
        <section>
          <h2>{t("Standartlar va spetsifikatsiyalar")}</h2>
          <div className="standard-pills">
            {p.standards.map((s) => (
              <span key={s}>{s}</span>
            ))}
          </div>
          <p className="small-note">
            {t(
              "Standartlar manbada keltirilganidek berilgan; alohida sertifikat yoki rasmiy OEM tasdig‘i sifatida talqin qilinmaydi.",
            )}{" "}
          </p>
        </section>
      </div>
      <div className="technical-table">
        <h2>{t("Texnik ma’lumotlar")}</h2>
        <dl>
          {[
            ["Mahsulot nomi", p.name],
            ["Dvigatel turi", segment(p.type)],
            ["SAE qovushqoqligi", p.viscosity],
            ["Tarkibi", p.formulation],
            ["Qadoq", p.volume],
            ["Qo‘shimchalar", p.additive],
          ].map(([k, v]) => (
            <div key={k}>
              <dt>{t(k)}</dt>
              <dd>{t(v)}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div className="related">
        <div className="section-heading">
          <h2>{t("Shu turdagi mahsulotlar")}</h2>
          <a className="underlined-link" href={`#/katalog?type=${p.type}`}>
            {t("Katalogga qaytish")} <ArrowUpRight size={18} />
          </a>
        </div>
        <div className="product-grid">
          {products
            .filter((v) => v.type === p.type && v.id !== p.id)
            .slice(0, 4)
            .map(card)}
        </div>
      </div>
    </section>
  );
}
function downloadSpecs(p: Product, t: Translator, language: Language) {
  const content = buildSpecificationText(p, t);
  const blob = new Blob(["\uFEFF" + content], {
    type: "text/plain;charset=utf-8",
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `regol-${p.slug}-${language}.txt`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
function Technology({ openFinder }: { openFinder: () => void }) {
  const { t } = usePreferences();

  return (
    <>
      <PageIntro
        breadcrumb={t("Texnologiya")}
        title={t("Dvigatel himoyasi nimadan boshlanadi?")}
        description={t(
          "Qovushqoqlik, bazaviy moy va qo‘shimchalar. Moy tanlashda tushunish kerak bo‘lgan asosiy jihatlar.",
        )}
      />
      <section className="section shell technology-content">
        <div className="viscosity-explainer">
          <div className="viscosity-number">
            <span>5W</span>
            <i>–</i>
            <span>30</span>
          </div>
          <div className="viscosity-columns">
            <div>
              <Snowflake />
              <h2>{t("Sovuqdagi xususiyat")}</h2>
              <p>
                {t(
                  "“W” qishki sinfni bildiradi. Birinchi raqam moyning past haroratdagi xususiyatlari sinfini ko‘rsatadi.",
                )}{" "}
              </p>
            </div>
            <div>
              <Flame />
              <h2>{t("Ish haroratidagi xususiyat")}</h2>
              <p>
                {t(
                  "Ikkinchi raqam moyning yuqori haroratdagi qovushqoqlik sinfini bildiradi. Uni dvigatel talabi bo‘yicha tanlang.",
                )}{" "}
              </p>
            </div>
          </div>
          <p className="small-note">
            {t(
              "SAE belgilari aniq tashqi harorat yoki moy sifati reytingi emas. Avtomobil qo‘llanmasi asosiy mezondir.",
            )}{" "}
          </p>
        </div>
        <div className="technology-text">
          <span className="section-kicker">{t("Formula va vazifa")}</span>
          <h2>
            {t("Bir moy.")} <br />
            {t("Bir nechta muhim vazifa.")}{" "}
          </h2>
          <div className="technology-item">
            <ShieldCheck />
            <div>
              <h3>{t("Himoya qatlami")}</h3>
              <p>
                {t(
                  "Moy harakatdagi metall qismlar orasidagi bevosita kontakt va yeyilishni kamaytirishga yordam beradi.",
                )}{" "}
              </p>
            </div>
          </div>
          <div className="technology-item">
            <Droplets />
            <div>
              <h3>{t("Tozalik va barqarorlik")}</h3>
              <p>
                {t(
                  "Qo‘shimchalar paketi cho‘kindilarni nazorat qilish va moyning ish xususiyatlarini saqlash uchun xizmat qiladi.",
                )}{" "}
              </p>
            </div>
          </div>
          <div className="technology-item">
            <Gauge />
            <div>
              <h3>{t("To‘g‘ri spetsifikatsiya")}</h3>
              <p>
                {t(
                  "Qovushqoqlik bilan birga API, ACEA va avtomobil ishlab chiqaruvchisi talablarini ham tekshiring.",
                )}{" "}
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="shell faq-section">
        <h2>{t("Ko‘p so‘raladigan savollar")}</h2>
        {[
          [
            "To‘liq sintetik va yarim sintetik moyning farqi nima?",
            "Ularning bazaviy tarkibi va formulasi farq qiladi. Faqat “sintetik” yozuviga qarab tanlamang: dvigatel uchun belgilangan qovushqoqlik va spetsifikatsiya birinchi o‘rinda turadi.",
          ],
          [
            "Moyni necha kilometrda almashtirish kerak?",
            "Almashtirish oralig‘i avtomobil modeli, foydalanish sharoiti va ishlab chiqaruvchi servis reglamentiga bog‘liq. Katalogdagi mahsulot nomining o‘zi aniq kilometr oralig‘ini belgilamaydi.",
          ],
          [
            "Bir xil qovushqoqlikdagi barcha moylar o‘zaro mosmi?",
            "Har doim ham emas. Bir xil SAE sinfidagi moylarning API, ACEA yoki OEM spetsifikatsiyalari farq qilishi mumkin. Barcha talablarni birgalikda solishtiring.",
          ],
          [
            "Mahsulot standartlari qayerdan olingan?",
            "Mahsulot xususiyatlari va standartlar REGOL katalogi yoki taqdim etilgan yorliqlar asosida berilgan. Bu ma’lumotlar sertifikat yoki rasmiy texnik pasport o‘rnini bosmaydi.",
          ],
        ].map(([q, a]) => (
          <FaqItem key={q} question={t(q)} answer={t(a)} />
        ))}
      </section>
      <FinderBanner onClick={openFinder} />
    </>
  );
}
function About() {
  const { t } = usePreferences();

  return (
    <>
      <PageIntro
        breadcrumb={t("Biz haqimizda")}
        title={t("Harakatga bo‘lgan ishonch.")}
        description={t(
          "Rigol Oil — motor moylari haqida tushunarli ma’lumot va ehtiyojingizga mos tanlov.",
        )}
      />
      <section className="section shell about-grid">
        <div>
          <span className="section-kicker">{t("Bizning yondashuv")}</span>
          <h2>
            {t("Dvigatelga e’tibor —")}
            <br />
            {t("detallardan boshlanadi.")}{" "}
          </h2>
          <p>
            {t(
              "Biz ushbu katalogda REGOL motor moylarini bir joyga jamladik: yengil avtomobillar uchun 4 litrli moylardan tijorat dizel texnikasi uchun 20 litrli mahsulotlargacha.",
            )}{" "}
          </p>
          <p>
            {t(
              "Maqsadimiz — qovushqoqlik, tarkib va standartlarni aniq ko‘rsatish, mahsulotlarni oson solishtirish va tanlovni tushunarli qilish.",
            )}{" "}
          </p>
          <a className="button" href="#/katalog">
            {t("Katalog bilan tanishing")} <ArrowUpRight size={18} />
          </a>
        </div>
        <div className="about-product">
          <img src={asset(products[6].image)} alt="REGOL 5W-30 Premium 4L" />
          <span>{t("Texnologiyaga asoslangan tanlov.")}</span>
        </div>
      </section>
      <section className="about-values shell">
        <div>
          <ShieldCheck />
          <h3>{t("Himoyaga e’tibor")}</h3>
          <p>
            {t(
              "Yeyilish, harorat va kundalik yuklamalar uchun mahsulotga xos formulalar.",
            )}{" "}
          </p>
        </div>
        <div>
          <Scale />
          <h3>{t("Ochiq ma’lumot")}</h3>
          <p>
            {t(
              "Ko‘rsatilgan standartlar va mahsulotlarni yonma-yon taqqoslash.",
            )}{" "}
          </p>
        </div>
        <div>
          <CarFront />
          <h3>{t("Vazifaga mos tanlov")}</h3>
          <p>
            {t(
              "Yengil avtomobil va dizel texnikasi uchun alohida mahsulot guruhlari.",
            )}{" "}
          </p>
        </div>
      </section>
      <section className="label-contacts shell" aria-labelledby="label-contacts-heading">
        <div className="label-contacts-heading">
          <span className="section-kicker">{t("Yorliqdagi ma’lumotlar")}</span>
          <h2 id="label-contacts-heading">{t("Kompaniyalar va aloqa")}</h2>
          <p>{t("Quyidagi ma’lumotlar taqdim etilgan TERZO mahsuloti yorlig‘idan olingan.")}</p>
        </div>
        <div className="label-contacts-grid">
          <address className="label-contact-card">
            <h3>GUANGDONG ORUN PETROCHEMICAL CO., LTD</h3>
            <p>(Singapore Business Center)</p>
            <p><strong>Add:</strong> 9 kaki Bukit Road 2 #04-16 Singapore</p>
          </address>
          <address className="label-contact-card">
            <h3>ORUN ENERGY TECHNOLOGY (HK) CO., LTD</h3>
            <p>Room D5, 5th Floor, Jiyi Factory Building</p>
            <p>59 Jiyi Street, Kwun Tong, Hong Kong</p>
          </address>
        </div>
        <div className="made-in-china">MADE IN CHINA</div>
      </section>
      <section className="source-note shell">
        <h2>{t("Katalog haqida")}</h2>
        <p>
          {t(
            "Mahsulot tavsiflari REGOL katalogi va foydalanuvchi taqdim etgan yorliqlar asosida uch tilda berilgan. Qadoq rasmlarida REGOL nomi saqlangan. Narx, ombor qoldig‘i va rasmiy distribyutorlik maqomi ko‘rsatilmagan.",
          )}{" "}
        </p>
      </section>
    </>
  );
}
function FinderBanner({ onClick }: { onClick: () => void }) {
  const { t } = usePreferences();

  return (
    <section className="finder-banner">
      <div className="shell">
        <div>
          <h2>{t("Qaysi moy mos keladi?")}</h2>
          <p>
            {t(
              "Dvigatel turi va qo‘llanmada ko‘rsatilgan qovushqoqlikdan boshlang.",
            )}{" "}
          </p>
        </div>
        <button className="button button-white" onClick={onClick}>
          {t("Mos moyni topish")} <ArrowUpRight size={21} />
        </button>
      </div>
    </section>
  );
}
function Dialog({
  open,
  onClose,
  title,
  wide,
  children,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  wide?: boolean;
  children: ReactNode;
}) {
  const { t } = usePreferences();

  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (open) {
      ref.current?.showModal();
      document.body.classList.add("modal-open");
    } else {
      ref.current?.close();
      document.body.classList.remove("modal-open");
    }
    return () => document.body.classList.remove("modal-open");
  }, [open]);
  return (
    <dialog
      className={wide ? "dialog dialog-wide" : "dialog"}
      ref={ref}
      onCancel={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      aria-label={title}
    >
      <div className="dialog-heading">
        <h2>{title}</h2>
        <button
          className="icon-button"
          aria-label={t("Oynani yopish")}
          onClick={onClose}
        >
          <X />
        </button>
      </div>
      {children}
    </dialog>
  );
}
function Finder({ onClose }: { onClose: () => void }) {
  const { t, countProducts } = usePreferences();

  const [type, setType] = useState("");
  const [viscosity, setViscosity] = useState("");
  const matches = products.filter(
    (p) => (!type || p.type === type) && (!viscosity || p.viscosity === viscosity),
  );
  const params = new URLSearchParams();
  if (type) params.set("type", type);
  if (viscosity) params.set("viscosity", viscosity);
  const catalogUrl = `#/katalog${params.size ? `?${params}` : ""}`;
  return (
    <div className="finder-form">
      <p>
        {t(
          "Texnika qo‘llanmasidagi ma’lumotlarga tayangan holda mahsulotlarni saralang.",
        )}{" "}
      </p>
      <label className="finder-select">
        {t("Dvigatel turi")}
        <Select
          aria-label={t("Dvigatel turi")}
          value={type}
          onChange={(e) => setType(e.target.value)}
        >
          <option value="">{t("Barcha mahsulotlar")}</option>
          <option value="passenger">{t("Yengil avtomobillar")}</option>
          <option value="diesel">{t("Dizel texnikasi")}</option>
        </Select>
      </label>
      <label className="finder-select">
        {t("Qo‘llanmada ko‘rsatilgan qovushqoqlik")}{" "}
        <Select
          aria-label={t("Qo‘llanmada ko‘rsatilgan qovushqoqlik")}
          value={viscosity}
          onChange={(e) => setViscosity(e.target.value)}
        >
          <option value="">{t("Barcha qovushqoqliklar")}</option>
          {[...new Set(products.map((p) => p.viscosity))]
            .sort((a, b) => parseInt(a) - parseInt(b))
            .map((v) => (
              <option key={v} value={v}>
                {t(v)}
              </option>
            ))}
        </Select>
      </label>
      <p className="finder-result" role="status">
        <Check size={17} />
        {t("{count} tanlovingizga mos", {
          count: countProducts(matches.length),
        })}
      </p>
      <a
        className="button"
        href={catalogUrl}
        onClick={onClose}
      >
        {t("Mahsulotlarni ko‘rish")} <ArrowRight size={18} />
      </a>
      <p className="small-note">
        {t(
          "Bu filtr texnika modeli bo‘yicha moslik kafolati emas. API, ACEA va OEM talablarini ham solishtiring.",
        )}{" "}
      </p>
    </div>
  );
}
function NotFound() {
  const { t } = usePreferences();

  return (
    <section className="shell empty-state not-found">
      <span>404</span>
      <h1>{t("Sahifa topilmadi")}</h1>
      <p>{t("Kerakli mahsulotni katalogdan topishingiz mumkin.")}</p>
      <a className="button" href="#/katalog">
        {t("Katalogga o‘tish")} <ArrowRight size={18} />
      </a>
    </section>
  );
}
export default App;
