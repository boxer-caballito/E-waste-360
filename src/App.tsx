import { useEffect, useMemo, useRef, useState } from "react";
import type { FormEvent, ReactNode } from "react";
import {
  AnimatePresence,
  motion,
  MotionConfig,
  useReducedMotion,
} from "motion/react";
import {
  ArrowUpRight,
  ArrowRight,
  ArrowDown,
  Plus,
  Search,
  X,
  Leaf,
  Recycle,
  Monitor,
  Laptop,
  Printer,
  Keyboard,
  Package,
  Check,
  Download,
  SlidersHorizontal,
  LayoutGrid,
  List,
  Pencil,
  Trash2,
  MapPin,
  History,
  Heart,
  Sparkles,
  Menu,
  RefreshCw,
  CircleHelp,
  ShieldCheck,
  Wrench,
  TrendingUp,
  Users,
  FileJson,
  Upload,
  Pause,
  Play,
} from "lucide-react";
import {
  initialEquipment,
  statuses,
  team,
  types,
  validEquipment,
} from "./data";
import type { Equipment, Status } from "./data";

import EcoIllustration from "./EcoIllustration";
import SectionSplash from "./SectionSplash";
import { pages, getInventoryStatus, useSectionNavigation } from "./navigation";
import type { Page } from "./navigation";
const money = (n: number) =>
  new Intl.NumberFormat("es-MX", {
    style: "currency",
    currency: "MXN",
    maximumFractionDigits: 0,
  }).format(n);
const normalize = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
const statusClass = (s: Status) =>
  ["review", "repair", "ready", "reused", "special"][statuses.indexOf(s)];
function DeviceIcon({ type, size = 24 }: { type: string; size?: number }) {
  const Icon =
    type === "Laptop"
      ? Laptop
      : type === "Monitor" || type === "Computadora"
        ? Monitor
        : type === "Impresora"
          ? Printer
          : type === "Periférico"
            ? Keyboard
            : Package;
  return <Icon size={size} strokeWidth={1.65} />;
}
function loadData() {
  try {
    const saved = localStorage.getItem("ewaste360.v1");
    if (saved) {
      const data = JSON.parse(saved);
      if (validEquipment(data)) return { data, error: "" };
      return {
        data: initialEquipment,
        error:
          "El inventario guardado no es compatible. Se cargaron los ejemplos.",
      };
    }
  } catch {
    return {
      data: initialEquipment,
      error:
        "No se pudo leer el almacenamiento. Exporta un respaldo antes de salir.",
    };
  }
  return { data: initialEquipment, error: "" };
}
function download(name: string, content: string, type: string) {
  const url = URL.createObjectURL(new Blob([content], { type }));
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
function csvCell(v: unknown) {
  let text = String(v);
  if (/^[=+@\-\t\r]/.test(text)) text = "'" + text;
  return '"' + text.replaceAll('"', '""') + '"';
}

function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      className={["reveal", className].join(" ")}
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.55, delay }}
    >
      {children}
    </motion.div>
  );
}

function Home({ go, items }: { go: (p: Page) => void; items: Equipment[] }) {
  return (
    <>
      <section className="hero wrap">
        <Reveal className="hero-copy">
          <div className="eyebrow">
            <span className="live-dot" /> TECNOLOGÍA CON PROPÓSITO
          </div>
          <h1>
            El futuro también
            <br />
            se construye
            <br />
            <span>reutilizando.</span>
            <svg
              className="word-underline"
              viewBox="0 0 390 17"
              aria-hidden="true"
            >
              <path
                d="M4 11Q190-4 385 8M33 15Q201 4 346 12"
                fill="none"
                stroke="currentColor"
                strokeWidth="4"
                strokeLinecap="round"
              />
            </svg>
          </h1>
          <p>
            Cada equipo tiene una historia.
            <br />
            Ayudemos a que tenga un siguiente capítulo.
          </p>
          <div className="hero-actions">
            <button className="btn primary" onClick={() => go("inventario")}>
              Explorar inventario <ArrowUpRight size={19} />
            </button>
            <a
              className="text-link"
              href="#ciclo"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById("ciclo")?.scrollIntoView({
                  behavior: document.querySelector(".reduce-motion")
                    ? "instant"
                    : "smooth",
                });
              }}
            >
              Conoce el proyecto <ArrowDown size={16} />
            </a>
          </div>
          <div className="hero-team">
            <div className="avatar-stack">
              {team.map((p) => (
                <img key={p.name} src={p.photo} alt="" />
              ))}
            </div>
            <span>
              Una idea de estudiantes.
              <br />
              <strong>Un cambio que hacemos juntos.</strong>
            </span>
          </div>
        </Reveal>
        <Reveal className="hero-visual" delay={0.13}>
          <EcoIllustration />
        </Reveal>
        <div className="hero-bottom">
          <span>MENOS DESECHAR. MÁS REIMAGINAR.</span>
          <span>
            DESARROLLO SUSTENTABLE <span className="tiny-star">✳</span> E-WASTE
            360°
          </span>
        </div>
      </section>
      <div className="principles-strip">
        <div className="wrap">
          <span>
            <Leaf size={19} /> Consumo consciente
          </span>
          <span className="strip-star">✳</span>
          <span>
            <Wrench size={19} /> Reparar primero
          </span>
          <span className="strip-star">✳</span>
          <span>
            <RefreshCw size={19} /> Dar otra oportunidad
          </span>
          <span className="strip-star">✳</span>
          <span>
            <Heart size={19} /> Compartir tecnología
          </span>
        </div>
      </div>
      <section className="section wrap" id="ciclo">
        <Reveal className="section-heading">
          <div>
            <div className="eyebrow">01 / EL CICLO CONTINÚA</div>
            <h2>
              El cambio empieza
              <br />
              con una mejor decisión.
            </h2>
          </div>
          <p>
            Antes de desechar, hay mucho por hacer.
            <br />
            Conectamos cada equipo con su siguiente paso.
          </p>
        </Reveal>
        <div className="cycle-grid">
          {[
            {
              n: "01",
              title: "Conocer",
              status: "Por revisar",
              text: "Identifica los equipos fuera de uso y registra su estado. Todo empieza con un buen diagnóstico.",
              icon: Search,
              color: "mint",
            },
            {
              n: "02",
              title: "Recuperar",
              status: "En reparación",
              text: "Prioriza el mantenimiento, la reparación y las actualizaciones que alargan su vida útil.",
              icon: Wrench,
              color: "lilac",
            },
            {
              n: "03",
              title: "Reconectar",
              status: "Disponible",
              text: "Encuentra un nuevo uso para los equipos funcionales y documenta su reasignación.",
              icon: Heart,
              color: "peach",
            },
            {
              n: "04",
              title: "Gestionar",
              status: "Gestión especializada",
              text: "Canaliza lo que no se pueda recuperar y conserva evidencia de su destino responsable.",
              icon: Recycle,
              color: "yellow",
            },
          ].map((c, i) => (
            <Reveal key={c.n} delay={i * 0.08} className="cycle-reveal">
              <a
                className={`cycle-card ${c.color}`}
                href={`#inventario?estado=${encodeURIComponent(c.status)}`}
                aria-label={`${c.title}: ver equipos en estado ${c.status}`}
              >
                <div className="cycle-top">
                  <c.icon size={28} strokeWidth={1.5} />
                  <span>{c.n}</span>
                </div>
                <h3>{c.title}</h3>
                <p>{c.text}</p>
                <ArrowUpRight
                  className="cycle-arrow"
                  size={24}
                  aria-hidden="true"
                />
              </a>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="wrap inventory-teaser">
        <Reveal className="teaser-copy">
          <div className="eyebrow">02 / CADA EQUIPO CUENTA</div>
          <h2>
            De olvidado en un cajón
            <br />a una nueva oportunidad.
          </h2>
          <p>
            Un inventario claro para saber qué tenemos, qué podemos recuperar y
            hacia dónde vamos.
          </p>
          <button className="btn primary" onClick={() => go("inventario")}>
            Abrir el inventario <ArrowRight size={18} />
          </button>
          <span className="small-note">
            Explora con datos de demostración o registra tus equipos.
          </span>
        </Reveal>
        <Reveal className="teaser-panel" delay={0.1}>
          <div className="panel-top">
            <span className="mini-logo">
              <Package size={18} /> Tu inventario, conectado
            </span>
            <span className="demo-tag">DEMO</span>
          </div>
          {items.slice(0, 3).map((item) => (
            <div className="preview-row" key={item.id}>
              <span className={`device-icon ${statusClass(item.status)}`}>
                <DeviceIcon type={item.type} />
              </span>
              <div>
                <strong>{item.name}</strong>
                <small>
                  {item.id} · {item.type}
                </small>
              </div>
              <span className={`status ${statusClass(item.status)}`}>
                {item.status}
              </span>
            </div>
          ))}
          <div className="panel-bottom">
            <span>
              <span className="live-dot" /> Cada registro es una oportunidad
            </span>
            <ShieldCheck size={18} />
          </div>
        </Reveal>
      </section>
      <section className="section wrap">
        <Reveal className="purpose-band">
          <div className="purpose-symbol">
            <Leaf size={62} strokeWidth={1} />
            <span>360°</span>
          </div>
          <div>
            <div className="eyebrow">UN PROYECTO, TRES DIMENSIONES</div>
            <h2>
              Bueno para el planeta.
              <br />
              Valioso para las personas.
            </h2>
            <p>
              Una propuesta que une el cuidado ambiental, el acceso a la
              tecnología y el aprovechamiento de nuestros recursos.
            </p>
          </div>
          <button className="btn light" onClick={() => go("impacto")}>
            Conocer el impacto <ArrowUpRight size={18} />
          </button>
        </Reveal>
      </section>
      <section className="wrap home-team">
        <Reveal>
          <div className="eyebrow">HECHO CON IDEAS Y CONVICCIÓN</div>
          <h2>
            Detrás de cada cambio,
            <br />
            hay un equipo.
          </h2>
          <button className="text-link" onClick={() => go("equipo")}>
            Conoce a quienes lo hacemos posible <ArrowUpRight size={18} />
          </button>
        </Reveal>
        <div className="team-peek">
          {team.map((p, i) => (
            <motion.img
              key={p.name}
              src={p.photo}
              alt={p.name}
              whileHover={{ y: -12, rotate: 0 }}
              style={{ rotate: `${[-8, 5, -4, 8][i]}deg` }}
            />
          ))}
        </div>
      </section>
    </>
  );
}

function StatCard({
  label,
  value,
  note,
  icon: Icon,
  color,
}: {
  label: string;
  value: string | number;
  note: string;
  icon: typeof Leaf;
  color: string;
}) {
  return (
    <div className={`stat-card ${color}`}>
      <div>
        <span>{label}</span>
        <Icon size={20} />
      </div>
      <strong>{value}</strong>
      <small>{note}</small>
    </div>
  );
}
function Modal({
  title,
  children,
  close,
  wide = false,
}: {
  title: string;
  children: ReactNode;
  close: () => void;
  wide?: boolean;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current!;
    d.showModal();
    return () => d.close();
  }, []);
  return (
    <dialog
      ref={ref}
      className={`modal ${wide ? "wide" : ""}`}
      onCancel={close}
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
      aria-labelledby="modal-title"
    >
      <div className="modal-head">
        <h2 id="modal-title">{title}</h2>
        <button
          className="icon-btn"
          aria-label="Cerrar ventana"
          onClick={close}
        >
          <X size={22} />
        </button>
      </div>
      {children}
    </dialog>
  );
}
function EquipmentForm({
  existing,
  save,
  close,
}: {
  existing?: Equipment;
  save: (v: Equipment) => void;
  close: () => void;
}) {
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const value = (k: string) => String(data.get(k) || "").trim();
    if (!value("name") || !value("location")) return;
    const status = value("status") as Status;
    const next: Equipment = {
      id: existing?.id || `EW-${crypto.randomUUID().slice(0, 8).toUpperCase()}`,
      name: value("name"),
      type: value("type"),
      status,
      location: value("location"),
      weight: Number(value("weight")),
      cost: Number(value("cost")),
      replacement: Number(value("replacement")),
      destination: value("destination"),
      notes: value("notes"),
      origin: existing?.origin || "user",
      history: [
        ...(existing?.history || []),
        {
          date: new Date().toISOString(),
          text: existing
            ? existing.status === status
              ? "Información del equipo actualizada."
              : `Estado actualizado: ${existing.status} → ${status}.`
            : "Equipo registrado.",
        },
      ],
    };
    save(next);
  }
  return (
    <Modal
      title={existing ? "Editar equipo" : "Una nueva oportunidad"}
      close={close}
      wide
    >
      <p className="modal-intro">
        {existing
          ? "Actualiza el registro y conserva su historial."
          : "Registra un equipo y comienza a seguir su historia."}
      </p>
      <form onSubmit={submit} className="equipment-form">
        <label className="full">
          Nombre del equipo
          <input
            name="name"
            placeholder="Ej. Laptop Dell Latitude 5490"
            defaultValue={existing?.name}
            required
            maxLength={100}
            pattern=".*\S.*"
            autoFocus
          />
        </label>
        <label>
          Tipo
          <select
            aria-label="Tipo"
            name="type"
            defaultValue={existing?.type || types[0]}
          >
            {types.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </label>
        <label>
          Estado
          <select
            aria-label="Estado"
            name="status"
            defaultValue={existing?.status || statuses[0]}
          >
            {statuses.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </label>
        <label className="full">
          Ubicación
          <input
            name="location"
            placeholder="Ej. Laboratorio de cómputo A"
            defaultValue={existing?.location}
            required
            maxLength={120}
            pattern=".*\S.*"
          />
        </label>
        <label>
          Peso estimado (kg)
          <input
            name="weight"
            type="number"
            min="0"
            max="100000"
            step="0.01"
            defaultValue={existing?.weight || 0}
            required
          />
        </label>
        <label>
          Costo de recuperación (MXN)
          <input
            name="cost"
            type="number"
            min="0"
            max="10000000"
            step="0.01"
            defaultValue={existing?.cost || 0}
            required
          />
        </label>
        <label className="full">
          Costo de reposición estimado (MXN)
          <input
            name="replacement"
            type="number"
            min="0"
            max="10000000"
            step="0.01"
            defaultValue={existing?.replacement || 0}
            required
          />
          <small>
            Se utiliza para estimar el ahorro de equipos reutilizados.
          </small>
        </label>
        <label className="full">
          Destino / referencia del comprobante
          <input
            name="destination"
            placeholder="Área receptora, gestor o folio de entrega"
            defaultValue={existing?.destination}
            maxLength={200}
          />
        </label>
        <label className="full">
          Observaciones
          <textarea
            name="notes"
            placeholder="Diagnóstico, próximos pasos y detalles útiles…"
            defaultValue={existing?.notes}
            maxLength={1000}
            rows={3}
          />
        </label>
        <div className="form-note full">
          <ShieldCheck size={18} /> Evita registrar contraseñas o información
          personal sensible.
        </div>
        <div className="modal-actions full">
          <button type="button" className="btn secondary" onClick={close}>
            Cancelar
          </button>
          <button className="btn primary" type="submit">
            <Check size={18} />
            {existing ? "Guardar cambios" : "Registrar equipo"}
          </button>
        </div>
      </form>
    </Modal>
  );
}

function Inventory({
  items,
  setItems,
  notify,
  storageError,
}: {
  items: Equipment[];
  setItems: (v: Equipment[]) => void;
  notify: (s: string) => void;
  storageError: string;
}) {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState(getInventoryStatus);
  useEffect(() => {
    const syncFilter = () => {
      setStatus(getInventoryStatus());
      setQuery("");
    };
    window.addEventListener("hashchange", syncFilter);
    return () => window.removeEventListener("hashchange", syncFilter);
  }, []);
  const [type, setType] = useState("Todos");
  const [layout, setLayout] = useState<"list" | "grid">(() =>
    window.matchMedia("(max-width: 560px)").matches ? "grid" : "list",
  );
  const [sort, setSort] = useState("recent");
  const [form, setForm] = useState<Equipment | "new" | null>(null);
  const [selected, setSelected] = useState<Equipment | null>(null);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const importRef = useRef<HTMLInputElement>(null);
  const filtered = useMemo(
    () =>
      items
        .filter(
          (i) =>
            (status === "Todos" || i.status === status) &&
            (type === "Todos" || i.type === type) &&
            normalize(`${i.name} ${i.id} ${i.location}`).includes(
              normalize(query),
            ),
        )
        .sort((a, b) =>
          sort === "name"
            ? a.name.localeCompare(b.name, "es")
            : sort === "status"
              ? a.status.localeCompare(b.status, "es")
              : Date.parse(b.history.at(-1)?.date || "") -
                Date.parse(a.history.at(-1)?.date || ""),
        ),
    [items, query, status, type, sort],
  );
  function save(v: Equipment) {
    const exists = items.some((i) => i.id === v.id);
    setItems(
      exists ? items.map((i) => (i.id === v.id ? v : i)) : [v, ...items],
    );
    setForm(null);
    notify(
      exists
        ? "Cambios guardados. Su historia continúa."
        : "Equipo registrado. ¡Una nueva oportunidad!",
    );
  }
  function exportCsv() {
    const rows = [
      [
        "ID",
        "Equipo",
        "Tipo",
        "Estado",
        "Ubicación",
        "Peso (kg)",
        "Recuperación (MXN)",
        "Reposición (MXN)",
        "Destino",
        "Origen",
      ],
      ...filtered.map((i) => [
        i.id,
        i.name,
        i.type,
        i.status,
        i.location,
        i.weight,
        i.cost,
        i.replacement,
        i.destination,
        i.origin === "demo" ? "Simulado" : "Registrado por usuario",
      ]),
    ];
    download(
      "inventario-e-waste-360.csv",
      "\uFEFF" + rows.map((r) => r.map(csvCell).join(",")).join("\r\n"),
      "text/csv;charset=utf-8;",
    );
    notify("Inventario filtrado exportado.");
  }
  async function importBackup(file?: File) {
    if (!file) return;
    if (file.size > 5_000_000) {
      notify("El respaldo debe pesar menos de 5 MB.");
      return;
    }
    try {
      const data = JSON.parse(await file.text());
      if (!validEquipment(data)) throw Error();
      const unique = new Map(items.map((i) => [i.id, i]));
      let added = 0;
      for (const item of data) {
        if (!unique.has(item.id)) {
          unique.set(item.id, item);
          added++;
        }
      }
      setItems([...unique.values()]);
      notify(`${added} registros importados. Los existentes se conservaron.`);
    } catch {
      notify(
        "No se pudo importar. Selecciona un respaldo JSON válido de E-Waste 360°.",
      );
    } finally {
      if (importRef.current) importRef.current.value = "";
    }
  }
  return (
    <section className="wrap app-page">
      <Reveal className="page-heading">
        <div>
          <div className="eyebrow">CADA EQUIPO TIENE UN SIGUIENTE CAPÍTULO</div>
          <h1>
            Inventario <span>circular.</span>
          </h1>
          <p>
            Registra, recupera y acompaña a la tecnología en su próxima vida.
          </p>
        </div>
        <button className="btn primary" onClick={() => setForm("new")}>
          <Plus size={19} /> Registrar equipo
        </button>
      </Reveal>
      <div className="notice">
        <span className="round-icon">
          <CircleHelp size={19} />
        </span>
        <div>
          <strong>Tu espacio de demostración</strong>
          <p>
            Los registros iniciales son simulados. Tus cambios se guardan en
            este navegador; exporta un respaldo para conservarlos.
          </p>
        </div>
        <span className="demo-tag">PROTOTIPO</span>
      </div>
      {storageError && (
        <div className="error-banner" role="alert">
          {storageError}
        </div>
      )}
      <div className="stats-grid">
        <StatCard
          label="Equipos registrados"
          value={items.length}
          note="Todas las oportunidades"
          icon={Package}
          color="mint"
        />
        <StatCard
          label="En recuperación"
          value={items.filter((i) => i.status === "En reparación").length}
          note="Una segunda vida en proceso"
          icon={Wrench}
          color="lilac"
        />
        <StatCard
          label="Listos para volver"
          value={items.filter((i) => i.status === "Disponible").length}
          note="Disponibles para reasignar"
          icon={Sparkles}
          color="peach"
        />
        <StatCard
          label="Ya reutilizados"
          value={items.filter((i) => i.status === "Reutilizado").length}
          note="Historias que continúan"
          icon={RefreshCw}
          color="yellow"
        />
      </div>
      <div className="inventory-workspace">
        <div className="inventory-toolbar">
          <div>
            <h2>
              Todos los equipos{" "}
              <span className="count-badge">{items.length}</span>
            </h2>
            <p>Una vista completa, mejores decisiones.</p>
          </div>
          <div className="toolbar-actions">
            <button
              className="btn secondary compact"
              onClick={exportCsv}
              disabled={!filtered.length}
            >
              <Download size={16} /> Exportar CSV
            </button>
            <div className="view-toggle">
              <button
                aria-label="Ver como lista"
                aria-pressed={layout === "list"}
                className={layout === "list" ? "active" : ""}
                onClick={() => setLayout("list")}
              >
                <List size={19} />
              </button>
              <button
                aria-label="Ver como tarjetas"
                aria-pressed={layout === "grid"}
                className={layout === "grid" ? "active" : ""}
                onClick={() => setLayout("grid")}
              >
                <LayoutGrid size={17} />
              </button>
            </div>
          </div>
        </div>
        <div className="filters">
          <div className="search-input">
            <Search size={18} />
            <input
              aria-label="Buscar equipo"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar equipo, ID o ubicación…"
            />
            {query && (
              <button
                aria-label="Limpiar búsqueda"
                onClick={() => setQuery("")}
              >
                <X size={16} />
              </button>
            )}
          </div>
          <label className="select-filter">
            <SlidersHorizontal size={16} />
            <select
              aria-label="Filtrar por estado"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              <option value="Todos">Todos los estados</option>
              {statuses.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </label>
          <select
            aria-label="Filtrar por tipo"
            value={type}
            onChange={(e) => setType(e.target.value)}
          >
            <option value="Todos">Todos los tipos</option>
            {types.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
          <select
            aria-label="Ordenar inventario"
            value={sort}
            onChange={(e) => setSort(e.target.value)}
          >
            <option value="recent">Más recientes</option>
            <option value="name">Nombre A–Z</option>
            <option value="status">Por estado</option>
          </select>
        </div>
        {filtered.length === 0 ? (
          <div className="empty-state">
            <Search size={38} />
            <h3>
              {items.length
                ? "No encontramos ese equipo"
                : "Aquí empieza una nueva historia"}
            </h3>
            <p>
              {items.length
                ? "Prueba otra búsqueda o cambia los filtros."
                : "Registra tu primer equipo para comenzar."}
            </p>
            <button
              className="btn secondary"
              onClick={() => {
                if (items.length) {
                  setQuery("");
                  setStatus("Todos");
                  setType("Todos");
                } else setForm("new");
              }}
            >
              {items.length ? "Limpiar filtros" : "Registrar equipo"}
            </button>
          </div>
        ) : layout === "list" ? (
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Equipo</th>
                  <th>Estado</th>
                  <th>Ubicación</th>
                  <th>Origen</th>
                  <th>
                    <span className="sr-only">Acciones</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((item, i) => (
                  <motion.tr
                    key={item.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: Math.min(i * 0.035, 0.3) }}
                  >
                    <td>
                      <div className="equipment-cell">
                        <span
                          className={`device-icon ${statusClass(item.status)}`}
                        >
                          <DeviceIcon type={item.type} />
                        </span>
                        <div>
                          <button
                            className="equipment-name"
                            onClick={() => {
                              setSelected(item);
                              setConfirmDelete(false);
                            }}
                          >
                            {item.name}
                          </button>
                          <small>
                            {item.id} · {item.type}
                          </small>
                        </div>
                      </div>
                    </td>
                    <td>
                      <span className={`status ${statusClass(item.status)}`}>
                        <span />
                        {item.status}
                      </span>
                    </td>
                    <td>
                      <span className="location">
                        <MapPin size={14} />
                        {item.location}
                      </span>
                    </td>
                    <td>
                      <span className="origin-label">
                        {item.origin === "demo" ? "Simulado" : "Tu registro"}
                      </span>
                    </td>
                    <td>
                      <button
                        className="icon-btn"
                        aria-label={`Ver ${item.name}`}
                        onClick={() => {
                          setSelected(item);
                          setConfirmDelete(false);
                        }}
                      >
                        <ArrowUpRight size={20} />
                      </button>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="equipment-grid">
            {filtered.map((item) => (
              <motion.button
                layout
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                className="equipment-card"
                key={item.id}
                onClick={() => {
                  setSelected(item);
                  setConfirmDelete(false);
                }}
              >
                <div className={`equipment-art ${statusClass(item.status)}`}>
                  <DeviceIcon type={item.type} size={64} />
                  <span className="origin-label">
                    {item.origin === "demo" ? "Simulado" : "Tu registro"}
                  </span>
                </div>
                <div className="equipment-card-body">
                  <span className={`status ${statusClass(item.status)}`}>
                    {item.status}
                  </span>
                  <h3>{item.name}</h3>
                  <p>
                    {item.id} · {item.type}
                  </p>
                  <div>
                    <span>
                      <MapPin size={14} />
                      {item.location}
                    </span>
                    <ArrowUpRight size={19} />
                  </div>
                </div>
              </motion.button>
            ))}
          </div>
        )}
        <div className="inventory-foot">
          <span>
            Mostrando {filtered.length} de {items.length} equipos
          </span>
          <span>
            <span className="live-dot" />
            {storageError
              ? "Almacenamiento no disponible"
              : "Guardado local en este navegador"}
          </span>
        </div>
      </div>
      <div className="backup-bar">
        <div>
          <ShieldCheck size={22} />
          <span>
            <strong>Tu inventario, siempre contigo.</strong>
            <small>
              Descarga un respaldo JSON. Al importar se agregan registros nuevos
              sin sobrescribir los existentes.
            </small>
          </span>
        </div>
        <div>
          <button
            className="text-link"
            onClick={() => {
              download(
                "respaldo-e-waste-360.json",
                JSON.stringify(items, null, 2),
                "application/json",
              );
              notify("Respaldo descargado.");
            }}
          >
            <FileJson size={16} /> Respaldar
          </button>
          <button
            className="text-link"
            onClick={() => importRef.current?.click()}
          >
            <Upload size={16} /> Importar
          </button>
          <input
            className="sr-only"
            tabIndex={-1}
            type="file"
            accept=".json,application/json"
            ref={importRef}
            onChange={(e) => importBackup(e.target.files?.[0])}
          />
        </div>
      </div>
      {form && (
        <EquipmentForm
          existing={form === "new" ? undefined : form}
          save={save}
          close={() => setForm(null)}
        />
      )}
      {selected && (
        <Modal title={selected.name} close={() => setSelected(null)}>
          <div className="detail-top">
            <span className={`device-icon ${statusClass(selected.status)}`}>
              <DeviceIcon type={selected.type} size={32} />
            </span>
            <div>
              <span className={`status ${statusClass(selected.status)}`}>
                {selected.status}
              </span>
              <p>
                {selected.id} ·{" "}
                {selected.origin === "demo"
                  ? "Datos simulados"
                  : "Registrado por usuario"}
              </p>
            </div>
          </div>
          <dl className="detail-grid">
            <div>
              <dt>Tipo</dt>
              <dd>{selected.type}</dd>
            </div>
            <div>
              <dt>Ubicación</dt>
              <dd>{selected.location}</dd>
            </div>
            <div>
              <dt>Peso estimado</dt>
              <dd>{selected.weight} kg</dd>
            </div>
            <div>
              <dt>Recuperación</dt>
              <dd>{money(selected.cost)}</dd>
            </div>
            <div>
              <dt>Reposición estimada</dt>
              <dd>{money(selected.replacement)}</dd>
            </div>
            <div>
              <dt>Destino / referencia</dt>
              <dd>{selected.destination || "Pendiente de documentar"}</dd>
            </div>
          </dl>
          <div className="detail-notes">
            <h3>Observaciones</h3>
            <p>{selected.notes || "Sin observaciones por ahora."}</p>
          </div>
          <div className="history">
            <h3>
              <History size={17} /> La historia de este equipo
            </h3>
            {[...selected.history].reverse().map((h, i) => (
              <div className="history-row" key={`${h.date}-${i}`}>
                <span />
                <div>
                  <p>{h.text}</p>
                  <small>
                    {new Date(h.date).toLocaleString("es-MX", {
                      dateStyle: "medium",
                      timeStyle: "short",
                    })}
                  </small>
                </div>
              </div>
            ))}
          </div>
          {confirmDelete ? (
            <div className="delete-confirm">
              <p>¿Eliminar este registro? Esta acción no se puede deshacer.</p>
              <div>
                <button
                  className="btn secondary compact"
                  onClick={() => setConfirmDelete(false)}
                >
                  Conservar
                </button>
                <button
                  className="btn danger compact"
                  onClick={() => {
                    setItems(items.filter((i) => i.id !== selected.id));
                    setSelected(null);
                    notify("Equipo eliminado del inventario.");
                  }}
                >
                  Confirmar eliminación
                </button>
              </div>
            </div>
          ) : (
            <div className="modal-actions">
              <button
                className="btn ghost-danger"
                onClick={() => setConfirmDelete(true)}
              >
                <Trash2 size={17} /> Eliminar
              </button>
              <button
                className="btn primary"
                onClick={() => {
                  setForm(selected);
                  setSelected(null);
                }}
              >
                <Pencil size={16} /> Editar equipo
              </button>
            </div>
          )}
        </Modal>
      )}
    </section>
  );
}

function Impact({ items }: { items: Equipment[] }) {
  const [scope, setScope] = useState<"demo" | "user">("demo");
  const records = items.filter((i) => i.origin === scope);
  const reused = records.filter((i) => i.status === "Reutilizado");
  const documented = records.filter((i) => i.destination.trim());
  const saving = reused.reduce((sum, i) => sum + i.replacement - i.cost, 0);
  const total = records.length;
  const distribution = statuses.map((s) => ({
    status: s,
    count: records.filter((i) => i.status === s).length,
  }));
  return (
    <section className="wrap app-page">
      <Reveal className="page-heading">
        <div>
          <div className="eyebrow">
            LO QUE PODEMOS MEDIR, LO PODEMOS MEJORAR
          </div>
          <h1>
            Pequeñas acciones.
            <br />
            <span>Nuevas posibilidades.</span>
          </h1>
          <p>Una mirada ambiental, social y económica a cada decisión.</p>
        </div>
        <div className="impact-emblem">
          <TrendingUp size={44} strokeWidth={1.3} />
          <span>
            EL CAMBIO
            <br />
            SE CONSTRUYE
          </span>
        </div>
      </Reveal>
      <div className="impact-source">
        <div className="segmented">
          <button
            className={scope === "demo" ? "active" : ""}
            onClick={() => setScope("demo")}
          >
            Datos simulados
          </button>
          <button
            className={scope === "user" ? "active" : ""}
            onClick={() => setScope("user")}
          >
            Mis registros
          </button>
        </div>
        <p>
          {scope === "demo"
            ? "Ejercicio ilustrativo. Estas cifras no representan resultados reales."
            : "Cálculos sobre tus registros; requieren evidencia para considerarse resultados verificados."}
        </p>
      </div>
      <div className="stats-grid">
        <StatCard
          label="Equipos reutilizados"
          value={reused.length}
          note={`${total ? Math.round((reused.length / total) * 100) : 0}% del inventario seleccionado`}
          icon={RefreshCw}
          color="mint"
        />
        <StatCard
          label="Peso reutilizado estimado"
          value={`${reused.reduce((n, i) => n + i.weight, 0).toFixed(1)} kg`}
          note="Suma del peso registrado"
          icon={Leaf}
          color="lilac"
        />
        <StatCard
          label="Ahorro neto estimado"
          value={money(saving)}
          note="Reposición evitada − recuperación"
          icon={TrendingUp}
          color="peach"
        />
        <StatCard
          label="Con destino registrado"
          value={`${total ? Math.round((documented.length / total) * 100) : 0}%`}
          note={`${documented.length} de ${total} · por verificar`}
          icon={ShieldCheck}
          color="yellow"
        />
      </div>
      <div className="impact-panels">
        <Reveal className="distribution-panel">
          <div className="eyebrow">UNA FOTO DEL INVENTARIO</div>
          <h2>¿En qué punto estamos?</h2>
          <div className="distribution-layout">
            <div
              className="donut"
              style={{
                background: total
                  ? `conic-gradient(${distribution
                      .map((d, i) => {
                        const start =
                          (distribution
                            .slice(0, i)
                            .reduce((n, x) => n + x.count, 0) /
                            total) *
                          100;
                        return `${["#d8ccf1", "#f3d5b8", "#b5d9c0", "#63866d", "#e8d985"][i]} ${start}% ${start + (d.count / total) * 100}%`;
                      })
                      .join(",")})`
                  : "#e8ece5",
              }}
            >
              <div>
                <strong>{total}</strong>
                <span>equipos</span>
              </div>
            </div>
            <div className="chart-legend">
              {distribution.map((d) => (
                <div key={d.status}>
                  <span className={`legend-dot ${statusClass(d.status)}`} />
                  <span>{d.status}</span>
                  <strong>{d.count}</strong>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
        <Reveal className="method-panel">
          <div className="eyebrow">DATOS CON CONTEXTO</div>
          <h2>Medir con honestidad.</h2>
          <p>
            Reutilizar equipos y registrar su destino nos ayuda a tomar
            decisiones. Los indicadores son estimaciones, no certificaciones
            ambientales.
          </p>
          <ul>
            <li>
              <Check size={17} /> Los ejemplos se separan de tus registros.
            </li>
            <li>
              <Check size={17} /> El ahorro considera solo equipos reutilizados.
            </li>
            <li>
              <Check size={17} /> Un destino escrito debe respaldarse con
              evidencia.
            </li>
          </ul>
          <span className="method-foot">
            No se calculan emisiones evitadas sin una metodología validada.
          </span>
        </Reveal>
      </div>
      <div className="section-heading impact-heading">
        <div>
          <div className="eyebrow">SUSTENTABILIDAD EN 360°</div>
          <h2>Más allá de reciclar.</h2>
        </div>
      </div>
      <div className="dimension-grid">
        {[
          {
            title: "Ambiental",
            icon: Leaf,
            color: "mint",
            text: "Extender la vida útil, prevenir residuos y dar seguimiento al tratamiento de los equipos que ya no pueden recuperarse.",
            tag: "Cuidar los recursos",
          },
          {
            title: "Social",
            icon: Users,
            color: "lilac",
            text: "Promover el acceso a la tecnología mediante la reutilización responsable y compartir hábitos de consumo consciente.",
            tag: "Conectar oportunidades",
          },
          {
            title: "Económica",
            icon: TrendingUp,
            color: "peach",
            text: "Comparar el costo de reparar con el de reemplazar, y planear los recursos necesarios para una gestión viable.",
            tag: "Aprovechar mejor",
          },
        ].map((d) => (
          <Reveal className={`dimension-card ${d.color}`} key={d.title}>
            <d.icon size={30} strokeWidth={1.4} />
            <h3>{d.title}</h3>
            <p>{d.text}</p>
            <span>{d.tag}</span>
          </Reveal>
        ))}
      </div>
      <div className="faq-section">
        <div>
          <div className="eyebrow">ANTES DE DAR EL SIGUIENTE PASO</div>
          <h2>
            Buenas decisiones,
            <br />
            desde el principio.
          </h2>
          <p>Una guía breve para usar el inventario con responsabilidad.</p>
        </div>
        <div className="faq-list">
          {[
            {
              q: "¿Qué significa cada estado?",
              a: "Por revisar: requiere diagnóstico. En reparación: se está recuperando. Disponible: puede reasignarse. Reutilizado: ya tiene un nuevo uso. Gestión especializada: requiere canalización a un gestor adecuado.",
            },
            {
              q: "¿Cómo se documenta el destino de un equipo?",
              a: "Registra el área receptora o gestor, y una referencia del acta o comprobante. Conserva la evidencia fuera del prototipo: escribir un destino no demuestra por sí solo una entrega responsable.",
            },
            {
              q: "¿Qué debo considerar antes de reutilizar?",
              a: "Verifica el funcionamiento con apoyo técnico, respalda y elimina de forma segura la información del usuario anterior y confirma que el nuevo uso sea adecuado. Evita manipular baterías dañadas o componentes peligrosos.",
            },
            {
              q: "¿Se comparten los datos con todo el equipo?",
              a: "Esta versión guarda el inventario únicamente en tu navegador. Puedes exportar un respaldo JSON e importarlo en otro equipo. Una versión multiusuario requeriría servidor, base de datos y control de acceso.",
            },
          ].map((f) => (
            <details key={f.q}>
              <summary>
                {f.q}
                <Plus size={19} />
              </summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function Team() {
  return (
    <section className="wrap app-page team-page">
      <Reveal className="team-intro">
        <div className="eyebrow">
          <span className="live-dot" /> LAS PERSONAS DETRÁS DE LA IDEA
        </div>
        <h1>
          Cinco perspectivas.
          <br />
          <span>Un mismo propósito.</span>
        </h1>
        <p>
          Somos el equipo detrás de E-Waste 360°.
          <br />
          Creemos que la tecnología puede seguir siendo parte de la solución.
        </p>
        <div className="team-scribble">
          <Heart size={23} /> Hecho en equipo, pensado para todos.
        </div>
      </Reveal>
      <div className="team-grid">
        {team.map((p, i) => (
          <Reveal className="person-card" key={p.name} delay={i * 0.08}>
            <div className={`portrait ${p.color}`}>
              <img src={p.photo} alt={`Fotografía de ${p.name}`} />
              <span className="portrait-number">0{i + 1}</span>
              <span className="portrait-spark">✳</span>
            </div>
            <div className="person-info">
              <h2>{p.name}</h2>
              <span>Integrante del equipo</span>
            </div>
          </Reveal>
        ))}
      </div>
      <Reveal className="team-manifesto">
        <span className="manifesto-star">✳</span>
        <div>
          <div className="eyebrow">NUESTRA IDEA ES SIMPLE</div>
          <h2>
            La tecnología cambia.
            <br />
            Nuestra responsabilidad permanece.
          </h2>
          <p>
            E-Waste 360° nace como un proyecto académico de Desarrollo
            Sustentable. Unimos herramientas de Ingeniería en Sistemas
            Computacionales con una propuesta de economía circular: conocer lo
            que tenemos, recuperar lo que aún sirve y gestionar responsablemente
            lo demás.
          </p>
        </div>
      </Reveal>
      <div className="team-values">
        <span>
          <Leaf size={18} /> Conciencia ambiental
        </span>
        <span>
          <Users size={18} /> Colaboración
        </span>
        <span>
          <Monitor size={18} /> Tecnología con sentido
        </span>
      </div>
    </section>
  );
}

export default function App() {
  const [initial] = useState(loadData);
  const [items, setItems] = useState<Equipment[]>(initial.data);
  const [storageError, setStorageError] = useState(initial.error);
  const [toast, setToast] = useState("");
  const [mobile, setMobile] = useState(false);
  const reduced = useReducedMotion();
  const [pause, setPause] = useState(false);
  const { page, splash } = useSectionNavigation(pause || !!reduced);
  const activePage = splash?.page || page;
  const mainRef = useRef<HTMLElement>(null);
  const mounted = useRef(false);
  useEffect(() => {
    try {
      localStorage.setItem("ewaste360.v1", JSON.stringify(items));
      setStorageError("");
    } catch {
      setStorageError(
        "No se pudieron guardar los cambios en este navegador. Descarga un respaldo JSON para conservarlos.",
      );
    }
  }, [items]);
  useEffect(() => {
    const change = () => {
      setMobile(false);
      setToast("");
    };
    window.addEventListener("hashchange", change);
    return () => window.removeEventListener("hashchange", change);
  }, []);
  useEffect(() => {
    document.title = `${{ inicio: "Otra vida es posible", inventario: "Inventario circular", impacto: "Nuestro impacto", equipo: "Nuestro equipo" }[page]} · E-Waste 360°`;
    if (mounted.current && !splash)
      mainRef.current?.focus({ preventScroll: true });
    mounted.current = true;
  }, [page, splash]);
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(""), 4500);
    return () => clearTimeout(t);
  }, [toast]);
  function go(p: Page) {
    window.location.hash = p;
    setMobile(false);
  }
  return (
    <MotionConfig reducedMotion={pause ? "always" : "user"}>
      <div className={`app ${pause || reduced ? "reduce-motion" : ""}`}>
        <a
          className="skip-link"
          href="#main"
          onClick={(event) => {
            event.preventDefault();
            mainRef.current?.focus();
          }}
        >
          Ir al contenido
        </a>
        <header className="site-header" inert={!!splash}>
          <div className="wrap header-inner">
            <a
              className="brand"
              href="#inicio"
              aria-label="E-Waste 360°, inicio"
            >
              <span className="brand-mark">
                <Leaf size={24} />
              </span>
              <span>
                E-Waste <b>360°</b>
                <small>OTRA VIDA ES POSIBLE</small>
              </span>
            </a>
            <nav
              className={mobile ? "is-open" : ""}
              aria-label="Navegación principal"
            >
              {pages.map((p) => (
                <a
                  key={p}
                  href={`#${p}`}
                  aria-current={activePage === p ? "page" : undefined}
                  className={activePage === p ? "active" : ""}
                >
                  {p === "inicio"
                    ? "Inicio"
                    : p === "inventario"
                      ? "Inventario"
                      : p === "impacto"
                        ? "Impacto"
                        : "El equipo"}
                  {activePage === p && (
                    <motion.span layoutId="nav-dot" className="nav-dot" />
                  )}
                </a>
              ))}
            </nav>
            <div className="header-right">
              <span className="project-pill">
                <span className="live-dot" /> Proyecto sustentable
              </span>
              <button
                className="icon-btn motion-toggle"
                aria-label={
                  pause ? "Activar animaciones" : "Reducir animaciones"
                }
                title={pause ? "Activar animaciones" : "Reducir animaciones"}
                onClick={() => setPause(!pause)}
              >
                {pause ? <Play size={16} /> : <Pause size={16} />}
              </button>
              <button
                className="icon-btn mobile-toggle"
                aria-label={mobile ? "Cerrar menú" : "Abrir menú"}
                aria-expanded={mobile}
                onClick={() => setMobile(!mobile)}
              >
                {mobile ? <X /> : <Menu />}
              </button>
            </div>
          </div>
        </header>
        {splash && <SectionSplash state={splash} />}
        <main
          id="main"
          ref={mainRef}
          tabIndex={-1}
          inert={!!splash}
          aria-busy={!!splash}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={page}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
            >
              {page === "inicio" ? (
                <Home go={go} items={items} />
              ) : page === "inventario" ? (
                <Inventory
                  items={items}
                  setItems={setItems}
                  notify={setToast}
                  storageError={storageError}
                />
              ) : page === "impacto" ? (
                <Impact items={items} />
              ) : (
                <Team />
              )}
            </motion.div>
          </AnimatePresence>
        </main>
        <footer className="site-footer" inert={!!splash}>
          <div className="wrap footer-top">
            <a href="#inicio" className="brand">
              <span className="brand-mark">
                <Leaf size={23} />
              </span>
              <span>
                E-Waste <b>360°</b>
                <small>OTRA VIDA ES POSIBLE</small>
              </span>
            </a>
            <p>
              Repensar la tecnología.
              <br />
              <strong>Reconectar con el futuro.</strong>
            </p>
            <a href="#equipo" className="text-link">
              Hecho por nuestro equipo <ArrowUpRight size={17} />
            </a>
          </div>
          <div className="wrap footer-bottom">
            <span>Proyecto académico · Desarrollo Sustentable</span>
            <span>
              Diseñado con propósito <Heart size={13} />
            </span>
            <span>Prototipo local · Datos de ejemplo identificados</span>
          </div>
        </footer>
        <div className="toast-region" aria-live="polite" aria-atomic="true">
          <AnimatePresence>
            {toast && (
              <motion.div
                className="toast"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
              >
                <Check size={19} />
                <span>{toast}</span>
                <button
                  className="icon-btn"
                  aria-label="Cerrar notificación"
                  onClick={() => setToast("")}
                >
                  <X size={16} />
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </MotionConfig>
  );
}
