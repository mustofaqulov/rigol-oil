import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  ArrowUpRight,
  ArrowRight,
  Check,
  ChevronRight,
  Droplets,
  Gauge,
  ShieldCheck,
  Snowflake,
  Truck,
  CarFront,
  Menu,
  X,
  Search,
  SlidersHorizontal,
  Plus,
  Scale,
  Download,
  ExternalLink,
  Flame,
  MoveRight,
} from "lucide-react";
import { products, featured, type Product } from "./data/products";
import { emptyFilters, filterProducts, type Filters } from "./catalog";

const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`;
function getRoute() {
  return (window.location.hash.slice(1) || "/").split("?")[0];
}
const segment = (type: string) =>
  type === "diesel" ? "Dizel texnikasi" : "Yengil avtomobillar";
function Logo() {
  return (
    <span className="wordmark">
      <span className="brand-symbol" aria-hidden="true">
        <i />
        <i />
        <i />
      </span>
      rigol<span className="wordmark-oil">oil</span>
    </span>
  );
}
function App() {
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
    document.title = `${title || "Sahifa topilmadi"} | Rigol Oil`;
  }, [route]);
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
        Asosiy kontentga o‘tish
      </a>
      <div className="announcement">
        <div className="shell">
          <span>Dvigatelingiz uchun puxta tanlov.</span>
          <span>
            Yengil avtomobillar va dizel texnikasi <MoveRight size={14} />
          </span>
        </div>
      </div>
      <header className="header">
        <div className="shell header-inner">
          <a href="#/" aria-label="Rigol Oil bosh sahifa">
            <Logo />
          </a>
          <nav
            aria-label="Asosiy navigatsiya"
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
                {label}
              </a>
            ))}
            <button
              className="mobile-finder"
              onClick={() => {
                setMobileOpen(false);
                setFinderOpen(true);
              }}
            >
              Moy tanlash <ArrowUpRight size={16} />
            </button>
          </nav>
          <div className="header-actions">
            <span className="language">O‘zbekcha</span>
            <button
              className="button button-small"
              onClick={() => setFinderOpen(true)}
            >
              Moy tanlash <ArrowUpRight size={17} />
            </button>
            <button
              className="menu-button"
              aria-label={mobileOpen ? "Menyuni yopish" : "Menyuni ochish"}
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
            <a href="#/" aria-label="Rigol Oil bosh sahifa">
              <Logo />
            </a>
            <p>
              Har bir kilometrda ishonch.
              <br />
              Dvigatel himoyasi to‘g‘ri tanlovdan boshlanadi.
            </p>
          </div>
          <div>
            <h3>Kashf eting</h3>
            <a href="#/katalog">Mahsulotlar katalogi</a>
            <a href="#/texnologiya">Moy texnologiyasi</a>
            <a href="#/biz-haqimizda">Biz haqimizda</a>
          </div>
          <div>
            <h3>To‘g‘ri moyni toping</h3>
            <a href="#/katalog?type=passenger">Yengil avtomobillar uchun</a>
            <a href="#/katalog?type=diesel">Dizel texnikasi uchun</a>
            <button className="text-button" onClick={() => setFinderOpen(true)}>
              Tanlash yordamchisi <ArrowUpRight size={15} />
            </button>
          </div>
          <div className="footer-note">
            <Droplets size={26} />
            <p>
              Moy tanlashda avtomobil ishlab chiqaruvchisining qovushqoqlik va
              standart talablariga amal qiling.
            </p>
          </div>
        </div>
        <div className="shell footer-bottom">
          <span>© {new Date().getFullYear()} Rigol Oil</span>
          <span>
            Mahsulot ma’lumotlari:{" "}
            <a
              href="https://www.regol-oil.com/products"
              target="_blank"
              rel="noreferrer"
            >
              REGOL katalogi <ExternalLink size={11} />
            </a>
          </span>
          <a href="#/katalog">
            Harakat davom etadi. <ArrowUpRight size={14} />
          </a>
        </div>
      </footer>
      {compared.length > 0 && (
        <div className="compare-bar">
          <Scale size={20} />
          <span>
            <strong>{compared.length} ta mahsulot</strong>
            <small>Taqqoslash uchun tanlandi</small>
          </span>
          <button
            className="button"
            disabled={compared.length < 2}
            onClick={() => setCompareOpen(true)}
          >
            Taqqoslash <ArrowRight size={17} />
          </button>
          <button
            className="icon-button"
            aria-label="Taqqoslash ro‘yxatini tozalash"
            onClick={() => setCompared([])}
          >
            <X size={19} />
          </button>
        </div>
      )}
      {notice && (
        <div role="status" className="toast">
          {notice}
        </div>
      )}
      <Dialog
        open={finderOpen}
        onClose={() => setFinderOpen(false)}
        title="Dvigatelingizga mos tanlov"
      >
        <Finder onClose={() => setFinderOpen(false)} />
      </Dialog>
      <Dialog
        open={compareOpen}
        onClose={() => setCompareOpen(false)}
        title="Mahsulotlarni taqqoslang"
        wide
      >
        <div className="table-scroll">
          <table className="comparison">
            <thead>
              <tr>
                <th scope="col">Xususiyat</th>
                {selectedProducts.map((p) => (
                  <th scope="col" key={p.id}>
                    <img src={asset(p.image)} alt="" />
                    <a
                      href={`#/mahsulot/${p.slug}`}
                      onClick={() => setCompareOpen(false)}
                    >
                      {p.name}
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
                  <th scope="row">{label as string}</th>
                  {selectedProducts.map((p) => (
                    <td key={p.id}>{(value as (p: Product) => string)(p)}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="small-note">
          Standartlar manba katalogidan olingan. Yakuniy tanlovni avtomobilingiz
          qo‘llanmasi bilan tekshiring.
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
  const [heroIndex, setHeroIndex] = useState(0);
  const heroProducts = [products[4], products[3], products[10]];
  const hero = heroProducts[heroIndex];
  return (
    <>
      <section className="hero">
        <div className="shell hero-grid">
          <div className="hero-copy">
            <div className="hero-intro">
              <span className="red-line" />
              Dvigatelga e’tibor. Yo‘lga ishonch.
            </div>
            <h1>
              Har bir
              <br />
              kilometrda
              <br />
              ishonch.
            </h1>
            <p>
              Kundalik yo‘llardan katta masofalargacha.
              <br className="desktop-break" /> Dvigatelingiz uchun to‘g‘ri motor
              moyini tanlang.
            </p>
            <div className="hero-buttons">
              <a className="button" href="#/katalog">
                Mahsulotlarni ko‘rish <ArrowUpRight size={20} />
              </a>
              <button className="hero-secondary" onClick={openFinder}>
                Moy tanlash <ArrowRight size={18} />
              </button>
            </div>
            <div className="hero-proof">
              <span className="german-stripes" aria-hidden="true" />
              <div>
                <strong>Nemis qo‘shimchalari</strong>
                <span>REGOL formulalarining tarkibida</span>
              </div>
            </div>
          </div>
          <div className="hero-display">
            <span className="hero-watermark" aria-hidden="true">
              {hero.viscosity}
            </span>
            <div className="product-halo" />
            <img
              className="hero-product"
              key={hero.id}
              src={asset(hero.image)}
              alt={`${hero.name}, ${hero.volume}`}
              fetchPriority="high"
            />
            <div className="hero-product-info">
              <div>
                <span>
                  {hero.series === "Premium"
                    ? "Premium seriya"
                    : "To‘liq sintetik motor moyi"}
                </span>
                <strong>REGOL {hero.viscosity}</strong>
              </div>
              <a
                href={`#/mahsulot/${hero.slug}`}
                aria-label={`${hero.name} haqida batafsil`}
              >
                <ArrowUpRight size={24} />
              </a>
            </div>
            <div className="hero-controls">
              {heroProducts.map((p, i) => (
                <button
                  key={p.id}
                  className={i === heroIndex ? "selected" : ""}
                  aria-label={`${p.viscosity} ${p.series} mahsulotini ko‘rsatish`}
                  aria-pressed={i === heroIndex}
                  onClick={() => setHeroIndex(i)}
                >
                  <span />
                  {p.viscosity}
                  {i === 2 ? " Premium" : ""}
                </button>
              ))}
            </div>
          </div>
        </div>
        <div className="hero-bottom shell">
          <span>Motor moylari. Ongli tanlov.</span>
          <a href="#/texnologiya">
            Himoya qanday ishlaydi? <ArrowDownIcon />
          </a>
        </div>
      </section>
      <section className="benefit-strip" aria-label="Mahsulot afzalliklari">
        <div className="shell benefit-grid">
          <div>
            <ShieldCheck />
            <span>
              Dvigatel himoyasi<small>Yeyilish va ishqalanishga qarshi</small>
            </span>
          </div>
          <div>
            <Gauge />
            <span>
              Barqaror ishlash<small>Kundalik va yuqori yuklamalarda</small>
            </span>
          </div>
          <div>
            <Snowflake />
            <span>
              Sovuqqa tayyor<small>Mos qovushqoqlikni tanlang</small>
            </span>
          </div>
          <div>
            <Droplets />
            <span>
              4L va 20L<small>Vazifangizga mos qadoqlar</small>
            </span>
          </div>
        </div>
      </section>
      <section className="section shell">
        <div className="section-heading">
          <div>
            <span className="section-kicker">Mahsulotlarimiz</span>
            <h2>
              Dvigatelingiz uchun
              <br />
              o‘ziga mos formula.
            </h2>
          </div>
          <div>
            <p>
              Yengil avtomobil yoki og‘ir texnika.
              <br />
              Har bir talab uchun puxta tanlov.
            </p>
            <a className="underlined-link" href="#/katalog">
              Barcha mahsulotlar <ArrowUpRight size={19} />
            </a>
          </div>
        </div>
        <div className="product-grid">{featured.map(card)}</div>
      </section>
      <section className="applications shell">
        <a className="application passenger" href="#/katalog?type=passenger">
          <div className="application-top">
            <CarFront size={35} strokeWidth={1.3} />
            <span>4L qadoq</span>
          </div>
          <div>
            <h2>
              Shahar ritmida.
              <br />
              Uzoq yo‘llarda.
            </h2>
            <p>Yengil avtomobillar uchun motor moylari</p>
          </div>
          <span className="application-link">
            8 ta mahsulotni ko‘rish <ArrowUpRight />
          </span>
        </a>
        <a className="application diesel" href="#/katalog?type=diesel">
          <div className="application-top">
            <Truck size={35} strokeWidth={1.3} />
            <span>20L qadoq</span>
          </div>
          <div>
            <h2>
              Katta yuklama.
              <br />
              Barqaror himoya.
            </h2>
            <p>Dizel dvigatellari va tijorat texnikasi uchun</p>
          </div>
          <span className="application-link">
            4 ta mahsulotni ko‘rish <ArrowUpRight />
          </span>
        </a>
      </section>
      <section className="section shell engineering">
        <div className="engineering-visual">
          <div className="oil-ring ring-one" />
          <div className="oil-ring ring-two" />
          <Droplets className="engineering-drop" size={78} strokeWidth={1} />
          <span className="engineering-caption">
            To‘g‘ri formula.
            <br />
            Ishonchli himoya.
          </span>
          <span className="engineering-grade">
            SAE <strong>5W-30</strong>
          </span>
        </div>
        <div className="engineering-copy">
          <span className="section-kicker">Moy ortidagi texnologiya</span>
          <h2>
            Kuchli himoya
            <br />
            har bir tomchida.
          </h2>
          <p>
            Motor moyi shunchaki suyuqlik emas. U harakatdagi qismlar orasida
            himoya qatlami hosil qiladi, ishqalanishni kamaytiradi va
            dvigatelning toza ishlashiga yordam beradi.
          </p>
          <div className="engineering-points">
            <span>
              <Check size={17} /> Vazifaga mos qovushqoqlik
            </span>
            <span>
              <Check size={17} /> Nemis qo‘shimchalari
            </span>
            <span>
              <Check size={17} /> Mahsulotga xos API va ACEA standartlari
            </span>
          </div>
          <a className="underlined-link" href="#/texnologiya">
            Texnologiya bilan tanishing <ArrowUpRight size={19} />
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
  return (
    <article className="product-card">
      <div className="product-card-visual">
        <span
          className={`product-series ${p.series === "Premium" ? "premium" : ""}`}
        >
          {p.series === "Motor oil" ? "Motor moyi" : p.series}
        </span>
        <button
          className={`compare-toggle ${selected ? "is-selected" : ""}`}
          onClick={() => toggleCompare(p.id)}
          aria-label={`${p.name} ${p.volume} ${selected ? "taqqoslashdan olib tashlash" : "taqqoslashga qo‘shish"}`}
          aria-pressed={selected}
        >
          {selected ? <Check size={17} /> : <Plus size={17} />}
        </button>
        <a
          href={`#/mahsulot/${p.slug}`}
          aria-label={`${p.name} ${p.volume} batafsil`}
        >
          <img
            src={asset(p.image)}
            alt={`${p.name}, ${p.volume}`}
            loading="lazy"
            width="320"
            height="320"
          />
        </a>
        <span className="volume-tag">{p.volume.replace("L", " L")}</span>
      </div>
      <div className="product-card-body">
        <span className="product-type">
          {p.formulation === "Ko‘rsatilmagan"
            ? "Dizel motor moyi"
            : p.formulation}
        </span>
        <a className="product-title" href={`#/mahsulot/${p.slug}`}>
          <h3>
            REGOL {p.viscosity}
            {p.series === "Premium" ? " Premium" : ""}
          </h3>
          <ArrowUpRight size={20} />
        </a>
        <p>{p.standards.slice(0, 2).join(" / ")}</p>
        <div className="product-card-bottom">
          {p.type === "diesel" ? <Truck size={15} /> : <CarFront size={15} />}{" "}
          {segment(p.type)}
        </div>
      </div>
    </article>
  );
}
function Catalog({ card }: { card: (p: Product) => ReactNode }) {
  const readFilters = () => {
    const q = new URLSearchParams(window.location.hash.split("?")[1]);
    return {
      ...emptyFilters,
      type: q.get("type") || "all",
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
  const filtered = filterProducts(products, filters);
  const shown =
    sort === "viscosity"
      ? [...filtered].sort(
          (a, b) => parseInt(a.viscosity) - parseInt(b.viscosity),
        )
      : filtered;
  return (
    <>
      <PageIntro
        breadcrumb="Mahsulotlar"
        title="To‘g‘ri moy. Ishonchli harakat."
        description="Qovushqoqlik, tarkib yoki standart bo‘yicha qidiring. Dvigatelingiz talablariga mos mahsulotni toping."
      />
      <section className="shell catalog-section">
        <div className="catalog-toolbar">
          <div className="segment-tabs" role="group" aria-label="Dvigatel turi">
            {[
              ["all", "Barcha mahsulotlar"],
              ["passenger", "Yengil avtomobil"],
              ["diesel", "Dizel texnikasi"],
            ].map(([value, label]) => (
              <button
                key={value}
                className={filters.type === value ? "active" : ""}
                aria-pressed={filters.type === value}
                onClick={() => change("type", value)}
              >
                {label}
                <span>
                  {value === "all" ? 12 : value === "passenger" ? 8 : 4}
                </span>
              </button>
            ))}
          </div>
          <label className="search-input">
            <Search size={19} />
            <input
              value={filters.query}
              onChange={(e) => change("query", e.target.value)}
              placeholder="Masalan: 5W-30, API SP"
              aria-label="Mahsulot qidirish"
            />
            {filters.query && (
              <button
                aria-label="Qidiruvni tozalash"
                onClick={() => change("query", "")}
              >
                <X size={16} />
              </button>
            )}
          </label>
        </div>
        <div className="filter-row">
          <span className="filter-label">
            <SlidersHorizontal size={17} /> Saralash
          </span>
          <label>
            <span className="sr-only">Qovushqoqlik</span>
            <select
              value={filters.viscosity}
              onChange={(e) => change("viscosity", e.target.value)}
            >
              <option value="all">Barcha qovushqoqliklar</option>
              {[
                "0W-20",
                "5W-30",
                "5W-40",
                "10W-40",
                "15W-40",
                "20W-50",
                "25W-50",
              ].map((v) => (
                <option key={v}>{v}</option>
              ))}
            </select>
          </label>
          <label>
            <span className="sr-only">Tarkib</span>
            <select
              value={filters.formulation}
              onChange={(e) => change("formulation", e.target.value)}
            >
              <option value="all">Barcha tarkiblar</option>
              {["To‘liq sintetik", "Yarim sintetik", "Mineral"].map((v) => (
                <option key={v}>{v}</option>
              ))}
            </select>
          </label>
          <button
            className="clear-filters"
            onClick={() => {
              setFilters(emptyFilters);
              setSort("default");
            }}
          >
            Tozalash
          </button>
          <label className="sort-select">
            <span className="sr-only">Tartiblash</span>
            <select value={sort} onChange={(e) => setSort(e.target.value)}>
              <option value="default">Katalog tartibida</option>
              <option value="viscosity">Qovushqoqlik bo‘yicha</option>
            </select>
          </label>
        </div>
        <div className="results-caption">
          <span role="status">
            <strong>{shown.length}</strong> ta mahsulot topildi
          </span>
          <span>
            <Scale size={15} /> Taqqoslash uchun + ni bosing
          </span>
        </div>
        {shown.length ? (
          <div className="product-grid">{shown.map(card)}</div>
        ) : (
          <div className="empty-state">
            <Search size={34} />
            <h2>Mos mahsulot topilmadi</h2>
            <p>Boshqa qovushqoqlikni tanlang yoki filtrlarni tozalang.</p>
            <button className="button" onClick={() => setFilters(emptyFilters)}>
              Filtrlarni tozalash
            </button>
          </div>
        )}
        <p className="catalog-disclaimer">
          Mahsulot standartlari REGOL katalogi asosida berilgan. Moslikni
          avtomobil ishlab chiqaruvchisining qo‘llanmasi bilan tekshiring.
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
  return (
    <section className="page-intro">
      <div className="shell">
        <div className="breadcrumbs">
          <a href="#/">Bosh sahifa</a>
          <ChevronRight size={13} />
          <span>{breadcrumb}</span>
        </div>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
    </section>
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
  if (!p) return <NotFound />;
  return (
    <section className="shell detail-page">
      <div className="breadcrumbs">
        <a href="#/">Bosh sahifa</a>
        <ChevronRight size={13} />
        <a href="#/katalog">Mahsulotlar</a>
        <ChevronRight size={13} />
        <span>
          {p.viscosity} {p.series}
        </span>
      </div>
      <div className="detail-grid">
        <div className="detail-image">
          <span className="product-series">{p.series}</span>
          <img src={asset(p.image)} alt={p.name} />
          <span className="detail-image-caption">
            Asl mahsulot qadog‘i · {p.volume}
          </span>
        </div>
        <div className="detail-copy">
          <span className="section-kicker">{segment(p.type)}</span>
          <h1>
            REGOL
            <br />
            {p.viscosity}
            {p.series === "Premium" && <small>Premium</small>}
          </h1>
          <span className="detail-formulation">
            {p.formulation === "Ko‘rsatilmagan"
              ? "Dizel motor moyi"
              : p.formulation + " motor moyi"}
          </span>
          <p>{p.description}</p>
          <div className="detail-quick-specs">
            <div>
              <span>Qovushqoqlik</span>
              <strong>{p.viscosity}</strong>
            </div>
            <div>
              <span>Qadoq hajmi</span>
              <strong>{p.volume.replace("L", " L")}</strong>
            </div>
            <div>
              <span>Qo‘shimchalar</span>
              <strong>Germaniya</strong>
            </div>
          </div>
          <button className="button" onClick={() => toggleCompare(p.id)}>
            {compared.includes(p.id) ? (
              <Check size={18} />
            ) : (
              <Scale size={18} />
            )}{" "}
            {compared.includes(p.id)
              ? "Taqqoslashga qo‘shilgan"
              : "Taqqoslashga qo‘shish"}
          </button>
          <button className="download-button" onClick={() => downloadSpecs(p)}>
            <Download size={17} /> Texnik ma’lumotlarni yuklab olish
          </button>
        </div>
      </div>
      <div className="detail-information">
        <section>
          <h2>Ishlash xususiyatlari</h2>
          <ul className="feature-list">
            {p.features.map((f) => (
              <li key={f}>
                <Check size={18} />
                {f}
              </li>
            ))}
          </ul>
        </section>
        <section>
          <h2>Standartlar va spetsifikatsiyalar</h2>
          <div className="standard-pills">
            {p.standards.map((s) => (
              <span key={s}>{s}</span>
            ))}
          </div>
          <p className="small-note">
            Standartlar manbada keltirilganidek berilgan; alohida sertifikat
            yoki rasmiy OEM tasdig‘i sifatida talqin qilinmaydi.
          </p>
          <a
            className="underlined-link source-link"
            href={p.sourceUrl}
            target="_blank"
            rel="noreferrer"
          >
            Manbadagi mahsulot sahifasi <ExternalLink size={15} />
          </a>
        </section>
      </div>
      <div className="technical-table">
        <h2>Texnik ma’lumotlar</h2>
        <dl>
          {[
            ["Mahsulot nomi", p.name],
            ["Dvigatel turi", segment(p.type)],
            ["SAE qovushqoqligi", p.viscosity],
            ["Tarkibi", p.formulation],
            ["Qadoq", p.volume],
            ["Qo‘shimchalar", "Nemis qo‘shimchalari"],
          ].map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div className="related">
        <div className="section-heading">
          <h2>Shu turdagi mahsulotlar</h2>
          <a className="underlined-link" href={`#/katalog?type=${p.type}`}>
            Katalogga qaytish <ArrowUpRight size={18} />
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
function downloadSpecs(p: Product) {
  const content = `RIGOL OIL — MAHSULOT MA’LUMOTI\n\n${p.name}\n\nTavsif: ${p.description}\nQovushqoqlik: ${p.viscosity}\nTarkib: ${p.formulation}\nQadoq: ${p.volume}\nQo‘llanish: ${segment(p.type)}\n\nStandartlar (manbaga ko‘ra):\n${p.standards.join("\n")}\n\nXususiyatlar:\n${p.features.join("\n")}\n\nManba: ${p.sourceUrl}\nO‘rganilgan sana: 2026-12-15\n\nBu katalog ma’lumoti. Rasmiy TDS yoki sertifikat emas. Avtomobil qo‘llanmasidagi talablarni tekshiring.`;
  const blob = new Blob(["\uFEFF" + content], {
    type: "text/plain;charset=utf-8",
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `regol-${p.slug}-texnik-malumot.txt`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
function Technology({ openFinder }: { openFinder: () => void }) {
  return (
    <>
      <PageIntro
        breadcrumb="Texnologiya"
        title="Dvigatel himoyasi nimadan boshlanadi?"
        description="Qovushqoqlik, bazaviy moy va qo‘shimchalar. Moy tanlashda tushunish kerak bo‘lgan asosiy jihatlar."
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
              <h2>Sovuqdagi xususiyat</h2>
              <p>
                “W” qishki sinfni bildiradi. Birinchi raqam moyning past
                haroratdagi xususiyatlari sinfini ko‘rsatadi.
              </p>
            </div>
            <div>
              <Flame />
              <h2>Ish haroratidagi xususiyat</h2>
              <p>
                Ikkinchi raqam moyning yuqori haroratdagi qovushqoqlik sinfini
                bildiradi. Uni dvigatel talabi bo‘yicha tanlang.
              </p>
            </div>
          </div>
          <p className="small-note">
            SAE belgilari aniq tashqi harorat yoki moy sifati reytingi emas.
            Avtomobil qo‘llanmasi asosiy mezondir.
          </p>
        </div>
        <div className="technology-text">
          <span className="section-kicker">Formula va vazifa</span>
          <h2>
            Bir moy.
            <br />
            Bir nechta muhim vazifa.
          </h2>
          <div className="technology-item">
            <ShieldCheck />
            <div>
              <h3>Himoya qatlami</h3>
              <p>
                Moy harakatdagi metall qismlar orasidagi bevosita kontakt va
                yeyilishni kamaytirishga yordam beradi.
              </p>
            </div>
          </div>
          <div className="technology-item">
            <Droplets />
            <div>
              <h3>Tozalik va barqarorlik</h3>
              <p>
                Qo‘shimchalar paketi cho‘kindilarni nazorat qilish va moyning
                ish xususiyatlarini saqlash uchun xizmat qiladi.
              </p>
            </div>
          </div>
          <div className="technology-item">
            <Gauge />
            <div>
              <h3>To‘g‘ri spetsifikatsiya</h3>
              <p>
                Qovushqoqlik bilan birga API, ACEA va avtomobil ishlab
                chiqaruvchisi talablarini ham tekshiring.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="shell faq-section">
        <h2>Ko‘p so‘raladigan savollar</h2>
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
            "Katalogdagi standartlar qayerdan olingan?",
            "Mahsulot xususiyatlari va standartlar regol-oil.com katalogidan olingan. Har bir mahsulot sahifasida asl manbaga havola bor. Katalog ma’lumotlari sertifikat yoki rasmiy texnik pasport o‘rnini bosmaydi.",
          ],
        ].map(([q, a]) => (
          <details key={q}>
            <summary>
              {q}
              <Plus size={19} />
            </summary>
            <p>{a}</p>
          </details>
        ))}
      </section>
      <FinderBanner onClick={openFinder} />
    </>
  );
}
function About() {
  return (
    <>
      <PageIntro
        breadcrumb="Biz haqimizda"
        title="Harakatga bo‘lgan ishonch."
        description="Rigol Oil — motor moylari haqida tushunarli ma’lumot va ehtiyojingizga mos tanlov."
      />
      <section className="section shell about-grid">
        <div>
          <span className="section-kicker">Bizning yondashuv</span>
          <h2>
            Dvigatelga e’tibor —<br />
            detallardan boshlanadi.
          </h2>
          <p>
            Biz ushbu katalogda REGOL motor moylarini bir joyga jamladik: yengil
            avtomobillar uchun 4 litrli moylardan tijorat dizel texnikasi uchun
            20 litrli mahsulotlargacha.
          </p>
          <p>
            Maqsadimiz — qovushqoqlik, tarkib va standartlarni aniq ko‘rsatish,
            mahsulotlarni oson solishtirish va tanlovni tushunarli qilish.
          </p>
          <a className="button" href="#/katalog">
            Katalog bilan tanishing <ArrowUpRight size={18} />
          </a>
        </div>
        <div className="about-product">
          <img src={asset(products[10].image)} alt="REGOL 5W-30 Premium 4L" />
          <span>Texnologiyaga asoslangan tanlov.</span>
        </div>
      </section>
      <section className="about-values shell">
        <div>
          <ShieldCheck />
          <h3>Himoyaga e’tibor</h3>
          <p>
            Yeyilish, harorat va kundalik yuklamalar uchun mahsulotga xos
            formulalar.
          </p>
        </div>
        <div>
          <Scale />
          <h3>Ochiq ma’lumot</h3>
          <p>
            Asl katalogga havolalar, ko‘rsatilgan standartlar va yonma-yon
            taqqoslash.
          </p>
        </div>
        <div>
          <CarFront />
          <h3>Vazifaga mos tanlov</h3>
          <p>
            Yengil avtomobil va dizel texnikasi uchun alohida mahsulot
            guruhlari.
          </p>
        </div>
      </section>
      <section className="source-note shell">
        <h2>Katalog haqida</h2>
        <p>
          Saytdagi mahsulot tavsiflari REGOL katalogi asosida o‘zbekchaga
          moslashtirilgan. Qadoq rasmlarida ishlab chiqaruvchining asl REGOL
          nomi saqlangan. Narx, ombor qoldig‘i va rasmiy distribyutorlik maqomi
          bu katalogda ko‘rsatilmagan.
        </p>
        <a
          href="https://www.regol-oil.com/about"
          className="underlined-link"
          target="_blank"
          rel="noreferrer"
        >
          REGOL haqida asl ma’lumot <ExternalLink size={16} />
        </a>
      </section>
    </>
  );
}
function FinderBanner({ onClick }: { onClick: () => void }) {
  return (
    <section className="finder-banner">
      <div className="shell">
        <div>
          <h2>Qaysi moy mos keladi?</h2>
          <p>
            Dvigatel turi va qo‘llanmada ko‘rsatilgan qovushqoqlikdan boshlang.
          </p>
        </div>
        <button className="button button-white" onClick={onClick}>
          Mos moyni topish <ArrowUpRight size={21} />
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
          aria-label="Oynani yopish"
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
  const [type, setType] = useState("passenger");
  const [viscosity, setViscosity] = useState("");
  const matches = products.filter(
    (p) => p.type === type && (!viscosity || p.viscosity === viscosity),
  );
  return (
    <div className="finder-form">
      <p>
        Avtomobil qo‘llanmasidagi ma’lumotlarga tayangan holda mahsulotlarni
        saralang.
      </p>
      <fieldset>
        <legend>Dvigatel turi</legend>
        <div className="finder-types">
          {[
            ["passenger", "Yengil avtomobil"],
            ["diesel", "Dizel texnikasi"],
          ].map(([v, label]) => (
            <button
              key={v}
              aria-pressed={type === v}
              className={type === v ? "selected" : ""}
              onClick={() => {
                setType(v);
                setViscosity("");
              }}
            >
              {v === "passenger" ? <CarFront /> : <Truck />}
              {label}
            </button>
          ))}
        </div>
      </fieldset>
      <label className="finder-select">
        Qo‘llanmada ko‘rsatilgan qovushqoqlik
        <select
          value={viscosity}
          onChange={(e) => setViscosity(e.target.value)}
        >
          <option value="">Barcha qovushqoqliklar</option>
          {[
            ...new Set(
              products.filter((p) => p.type === type).map((p) => p.viscosity),
            ),
          ]
            .sort((a, b) => parseInt(a) - parseInt(b))
            .map((v) => (
              <option key={v}>{v}</option>
            ))}
        </select>
      </label>
      <p className="finder-result" role="status">
        <Check size={17} />
        {matches.length} ta mahsulot tanlovingizga mos
      </p>
      <a
        className="button"
        href={`#/katalog?type=${type}${viscosity ? "&viscosity=" + viscosity : ""}`}
        onClick={onClose}
      >
        Mahsulotlarni ko‘rish <ArrowRight size={18} />
      </a>
      <p className="small-note">
        Bu filtr avtomobil modeli bo‘yicha moslik kafolati emas. API, ACEA va
        OEM talablarini ham solishtiring.
      </p>
    </div>
  );
}
function NotFound() {
  return (
    <section className="shell empty-state not-found">
      <span>404</span>
      <h1>Sahifa topilmadi</h1>
      <p>Kerakli mahsulotni katalogdan topishingiz mumkin.</p>
      <a className="button" href="#/katalog">
        Katalogga o‘tish <ArrowRight size={18} />
      </a>
    </section>
  );
}
export default App;
