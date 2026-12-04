import { Leaf, RefreshCw, Recycle } from "lucide-react";

export default function EcoIllustration() {
  return (
    <div
      className="eco-art"
      role="img"
      aria-label="Computadora con un brote en pantalla, teclado y dos plantas en macetas: una segunda vida para la tecnología"
    >
      <div className="art-orbit orbit-one" />
      <div className="art-orbit orbit-two" />
      <svg viewBox="0 0 620 510" aria-hidden="true">
        <defs>
          <linearGradient id="eco-screen" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#e9f2cd" />
            <stop offset="1" stopColor="#b9d9bb" />
          </linearGradient>
          <linearGradient id="eco-case" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#faf9f1" />
            <stop offset="1" stopColor="#dce1d1" />
          </linearGradient>
          <linearGradient id="eco-pot" x1="0" x2="1">
            <stop stopColor="#b8c8a5" />
            <stop offset="1" stopColor="#a0b48c" />
          </linearGradient>
          <filter id="eco-shadow" x="-50%" y="-100%" width="200%" height="300%">
            <feGaussianBlur stdDeviation="9" />
          </filter>
        </defs>
        <ellipse
          cx="310"
          cy="447"
          rx="199"
          ry="20"
          fill="#507552"
          opacity=".12"
          filter="url(#eco-shadow)"
        />
        {/* The rear plant has a visible pot; every leaf joins a branch. Only foliage sways. */}
        <g className="rear-planter">
          <path d="M454 368h60l-8 47q-23 12-44 0Z" fill="url(#eco-pot)" />
          <ellipse cx="484" cy="369" rx="30" ry="8" fill="#d0ddbc" />
          <ellipse cx="484" cy="369" rx="22" ry="5" fill="#899376" />
          <g className="rear-foliage">
            <path
              d="M484 370Q478 302 486 243Q489 213 503 190M483 311Q507 300 517 279M484 283Q468 264 462 242"
              fill="none"
              stroke="#698b65"
              strokeWidth="5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M495 211Q478 176 514 153Q530 193 495 211Z"
              fill="#91b98c"
            />
            <path
              d="M484 281Q444 269 446 224Q484 233 484 281Z"
              fill="#759d73"
            />
            <path
              d="M504 299Q502 258 543 249Q544 291 504 299Z"
              fill="#a8c794"
            />
            <path
              d="M482 335Q454 328 453 299Q485 302 482 335Z"
              fill="#96b286"
            />
            <path
              d="M496 209 508 172M482 278l-24-38m47 56 24-31"
              fill="none"
              stroke="#e1edcb"
              strokeWidth="1.8"
              strokeLinecap="round"
              opacity=".65"
            />
          </g>
        </g>
        <g className="computer">
          <path d="m253 354-7 44 68-7 2-43" fill="#a9b69f" />
          <path
            d="m221 401 101-11 34 16-111 13-36-10Z"
            fill="#e4e9da"
            stroke="#b9c5ae"
            strokeWidth="2"
          />
          <path
            d="m167 152 247-24 24 18-14 199-263 29-17-16Z"
            fill="#a9b79f"
            strokeLinejoin="round"
          />
          <path
            d="m161 146 246-24q14-1 14 14l-12 197q-1 16-16 18l-239 25q-14 1-13-14l10-201q1-13 10-15Z"
            fill="url(#eco-case)"
            stroke="#bac6b0"
            strokeWidth="2.5"
          />
          <path d="m170 169 231-23-10 173-230 25Z" fill="#385a48" />
          <path d="m181 180 208-21-9 149-209 23Z" fill="url(#eco-screen)" />
          <path d="m181 180 208-21-2 22-207 22Z" fill="#ffffff" opacity=".13" />
          <path
            d="M282 299q6-38 10-58"
            fill="none"
            stroke="#4e7752"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <path d="M286 276Q240 266 248 220Q289 226 286 276Z" fill="#5d8c5d" />
          <path d="M290 262Q291 215 342 201Q344 246 290 262Z" fill="#4f825c" />
          <path
            d="m283 268-23-30m33 16 32-34"
            fill="none"
            stroke="#d0e2b7"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <circle cx="274" cy="346" r="3" fill="#78946b" />
          <path
            d="m369 335 16-2"
            stroke="#a5b398"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </g>
        {/* One affine plane keeps rows parallel; the spacebar owns its own row. */}
        <g className="keyboard">
          <g transform="matrix(1 -.12 .82 .44 190 435)">
            <rect x="0" y="9" width="166" height="74" rx="6" fill="#a9b79e" />
            <rect
              width="166"
              height="74"
              rx="6"
              fill="#f2f2e7"
              stroke="#c1cbb6"
              strokeWidth="2"
            />
            {[0, 1, 2].map((row) => (
              <g key={row} className="key-row">
                {Array.from({ length: 12 }, (_, col) => (
                  <rect
                    key={col}
                    x={8 + col * 12.5}
                    y={8 + row * 15}
                    width="10"
                    height="9"
                    rx="1.7"
                    fill={row === 0 ? "#bbc7ad" : "#c6cfbb"}
                    stroke="#aebda0"
                    strokeWidth=".6"
                  />
                ))}
              </g>
            ))}
            {[
              { x: 8, w: 14 },
              { x: 26, w: 14 },
              { x: 46, w: 76 },
              { x: 128, w: 12 },
              { x: 144, w: 12 },
            ].map((key, i) => (
              <rect
                className={i === 2 ? "spacebar" : undefined}
                key={key.x}
                x={key.x}
                y="54"
                width={key.w}
                height="10"
                rx="2"
                fill="#c6cfbb"
                stroke="#aebda0"
                strokeWidth=".6"
              />
            ))}
          </g>
        </g>
        <g className="front-planter">
          <path d="M94 370h64l-8 58q-23 14-47 0Z" fill="#e5b391" />
          <path
            d="m103 379 5 44"
            stroke="#edc19f"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <ellipse cx="126" cy="370" rx="32" ry="9" fill="#f4c8a7" />
          <ellipse cx="126" cy="370" rx="23" ry="5" fill="#96775b" />
          <g className="front-foliage">
            <path
              d="M126 371q3-54-12-81m12 56q14-25 27-35m-27 37q-18-16-30-23"
              fill="none"
              stroke="#557b54"
              strokeWidth="4.5"
              strokeLinecap="round"
            />
            <path d="M117 305Q95 285 108 257Q135 279 117 305Z" fill="#a7bf86" />
            <path
              d="M128 342Q131 303 170 299Q166 335 128 342Z"
              fill="#638a5e"
            />
            <path d="M117 344Q79 342 77 309Q111 309 117 344Z" fill="#8cac79" />
            <path
              d="m131 335 23-23m-40 25-24-17"
              stroke="#d4dfb7"
              strokeWidth="1.5"
              fill="none"
              strokeLinecap="round"
              opacity=".6"
            />
          </g>
        </g>
        <g className="mouse" transform="translate(462 439) rotate(-35)">
          <rect x="-20" y="-28" width="40" height="59" rx="20" fill="#adbca2" />
          <rect
            x="-20"
            y="-31"
            width="40"
            height="59"
            rx="20"
            fill="#eeeee3"
            stroke="#c0cab5"
            strokeWidth="2"
          />
          <path d="M0-29v22m-19-1h38" stroke="#c2ccb7" strokeWidth="1.5" />
          <rect
            x="-2.5"
            y="-23"
            width="5"
            height="11"
            rx="2.5"
            fill="#a7b99b"
          />
        </g>
        <path d="m148 96 4 12 12 4-12 4-4 12-4-12-12-4 12-4Z" fill="#a7bd8c" />
        <path d="m533 326 3 9 9 3-9 3-3 9-3-9-9-3 9-3Z" fill="#c2a4c7" />
        <circle cx="391" cy="85" r="5" fill="#dfbc8e" />
      </svg>
      <div className="float-label label-one">
        <span className="round-icon mint">
          <Leaf size={18} />
        </span>
        <span>
          Más vida útil.
          <br />
          <strong>Menos residuos.</strong>
        </span>
      </div>
      <div className="float-label label-two">
        <span className="round-icon lilac">
          <RefreshCw size={19} />
        </span>
        <span>
          Diseñado para
          <br />
          <strong>volver a empezar</strong>
        </span>
      </div>
      <div className="art-sticker">
        <Recycle size={24} />
        <span>
          OTRA VIDA
          <br />
          ES POSIBLE
        </span>
      </div>
    </div>
  );
}
