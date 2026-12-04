import type { Page, SplashState } from "./navigation";
import { Leaf } from "lucide-react";

const scenes = {
  inicio: {
    name: "Inicio",
    title: "Otra vida es posible.",
    note: "Volvamos a imaginar el futuro.",
    color: "mint",
  },
  inventario: {
    name: "Inventario",
    title: "Cada equipo cuenta.",
    note: "Una nueva historia está por comenzar.",
    color: "lilac",
  },
  impacto: {
    name: "Impacto",
    title: "El cambio está creciendo.",
    note: "Pequeñas acciones, nuevas posibilidades.",
    color: "peach",
  },
  equipo: {
    name: "El equipo",
    title: "Juntos, un poco más lejos.",
    note: "Las personas detrás de cada idea.",
    color: "yellow",
  },
};
function Smile({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`} fill="#365b47">
      <g className="splash-eyes">
        <circle cx="-12" r="3" />
        <circle cx="12" r="3" />
      </g>
      <path
        d="M-7 12 Q0 19 7 12"
        fill="none"
        stroke="#365b47"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </g>
  );
}
function Scene({ page }: { page: Page }) {
  return (
    <svg viewBox="0 0 300 240" className="splash-scene" aria-hidden="true">
      <ellipse cx="150" cy="213" rx="82" ry="9" fill="#294b3910" />
      {page === "inicio" && (
        <g className="splash-bob">
          <path d="M132 174h36v23h-36z" fill="#99ae89" />
          <rect x="112" y="193" width="76" height="10" rx="5" fill="#aec29d" />
          <rect x="64" y="52" width="174" height="128" rx="19" fill="#adc19f" />
          <rect
            x="58"
            y="46"
            width="174"
            height="128"
            rx="19"
            fill="#fbfcf3"
            stroke="#b9cbaa"
            strokeWidth="3"
          />
          <rect x="72" y="60" width="146" height="93" rx="10" fill="#d8e8c4" />
          <Smile x={145} y={102} />
          <circle cx="145" cy="164" r="3" fill="#8ea57c" />
          <g className="splash-wave" style={{ transformOrigin: "224px 128px" }}>
            <path
              d="M226 131q27 0 31-25"
              stroke="#9ab78a"
              strokeWidth="6"
              strokeLinecap="round"
              fill="none"
            />
            <path d="M256 108q-16-24 5-33 15 19-5 33Z" fill="#8eaf7c" />
          </g>
          <path
            d="M61 130q-22 1-29-15"
            stroke="#9ab78a"
            strokeWidth="6"
            strokeLinecap="round"
            fill="none"
          />
        </g>
      )}
      {page === "inventario" && (
        <g className="splash-bob">
          <g className="splash-file">
            <rect
              x="94"
              y="36"
              width="116"
              height="134"
              rx="12"
              fill="#fcfafc"
              stroke="#c6b7d9"
              strokeWidth="3"
            />
            <rect x="110" y="55" width="64" height="8" rx="4" fill="#d3c4e5" />
            <path
              d="m111 83 5 5 10-11m-15 35 5 5 10-11"
              stroke="#8aa578"
              strokeWidth="4"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M137 85h48m-48 29h48"
              stroke="#e2d9eb"
              strokeWidth="6"
              strokeLinecap="round"
            />
          </g>
          <path
            d="M66 117h64l13 14h94v64q0 14-14 14H79q-13 0-13-14Z"
            fill="#c1b0d6"
          />
          <path
            d="M58 137q0-9 10-9h61l13 12h88l-10 60q-2 10-13 10H77q-12 0-14-12Z"
            fill="#e5d9f0"
            stroke="#c3b0d6"
            strokeWidth="2"
          />
          <Smile x={146} y={165} />
          <path
            d="M60 164q-20-2-24-19m190 20q20 0 27-19"
            fill="none"
            stroke="#b5a0ce"
            strokeWidth="5"
            strokeLinecap="round"
          />
        </g>
      )}
      {page === "impacto" && (
        <>
          <g className="splash-sprout">
            <path
              d="M150 154V82"
              stroke="#6d9467"
              strokeWidth="7"
              strokeLinecap="round"
            />
            <path d="M148 117Q92 118 91 65q55-3 57 52Z" fill="#b3cc93" />
            <path d="M152 98q0-60 58-64 5 56-58 64Z" fill="#83ab7b" />
            <path
              d="m151 99 36-41m-40 59-34-31"
              fill="none"
              stroke="#e8efcf"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </g>
          <ellipse cx="150" cy="150" rx="48" ry="12" fill="#edc7a9" />
          <path d="m104 151 10 49q2 13 36 13t36-13l10-49Z" fill="#edb991" />
          <ellipse cx="150" cy="151" rx="37" ry="7" fill="#aa8369" />
          <path d="M150 151v-15" stroke="#6d9467" strokeWidth="6" />
          <Smile x={150} y={173} />
          <g className="splash-drop">
            <path d="M231 91q-17 20 0 24 17-4 0-24Z" fill="#b9d4d4" />
            <path d="M67 119q-12 15 0 18 12-3 0-18Z" fill="#d9c4df" />
          </g>
        </>
      )}
      {page === "equipo" && (
        <g>
          {[
            { x: 73, y: 112, c: "#d0dfb8", d: "0s" },
            { x: 126, y: 81, c: "#d8c9e8", d: ".08s" },
            { x: 182, y: 82, c: "#efc6a6", d: ".16s" },
            { x: 232, y: 114, c: "#e7daa0", d: ".24s" },
          ].map((p, i) => (
            <g
              key={p.x}
              className="splash-friend"
              style={{ animationDelay: p.d }}
            >
              <path
                d={`M${p.x - 23} ${p.y + 42}q23-16 46 0l7 53h-60Z`}
                fill={p.c}
              />
              <circle cx={p.x} cy={p.y + 11} r="28" fill={p.c} />
              <g transform={`translate(${p.x} ${p.y + 8}) scale(.55)`}>
                <Smile x={0} y={0} />
              </g>
              <path
                d={`M${p.x + (i % 2 ? 25 : -25)} ${p.y + 51}q${i % 2 ? 14 : -14} -4 ${i % 2 ? 18 : -18} -18`}
                fill="none"
                stroke={p.c}
                strokeWidth="7"
                strokeLinecap="round"
              />
            </g>
          ))}
          <path
            className="splash-heart"
            d="M150 46c-24-15-17-34-4-25l4 4 4-4c13-9 20 10-4 25Z"
            fill="#ae879c"
          />
        </g>
      )}
      <g className="splash-sparkle" fill="#9eae84">
        <path d="m43 66 3 8 8 3-8 3-3 8-3-8-8-3 8-3Z" />
        <path d="m248 46 3 8 8 3-8 3-3 8-3-8-8-3 8-3Z" />
      </g>
    </svg>
  );
}
export default function SectionSplash({ state }: { state: SplashState }) {
  const scene = scenes[state.page];
  return (
    <div
      key={state.serial}
      className={`section-splash splash-${state.page} ${scene.color} ${state.leaving ? "is-leaving" : ""}`}
      role="status"
      aria-live="polite"
      aria-label={`Entrando a ${scene.name}`}
      data-section={state.page}
    >
      <div className="splash-brand" aria-hidden="true">
        <Leaf size={17} /> E-Waste 360°
      </div>
      <div className="splash-content" aria-hidden="true">
        <div className="splash-halo">
          <span />
          <span />
          <Scene page={state.page} />
        </div>
        <span className="splash-section">{scene.name}</span>
        <h2>{scene.title}</h2>
        <p>{scene.note}</p>
        <div className="splash-trail">
          <span />
          <span />
          <span />
        </div>
      </div>
      <span className="splash-foot" aria-hidden="true">
        TECNOLOGÍA CON PROPÓSITO
      </span>
    </div>
  );
}
