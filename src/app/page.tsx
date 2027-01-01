"use client";
import { useState } from "react";
import { sessions } from "./sessions";
import Link from "next/link";
import dynamic from "next/dynamic";

const WorldMap = dynamic(() => import("@/components/WorldMap"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[400px] rounded-lg overflow-hidden my-8 bg-gray-800 animate-pulse" />
  ),
});
export default function Home() {
  const [active, setActive] = useState(0);
  const focus = sessions[active];
  return (
    <div className="field">
      <section className="lesson">
        <div className="planner">
          <p className="location">One-to-one coaching in Brisbane</p>
          <h1>What do you want to work on?</h1>
        </div>
        <figure className="topo">
          <svg
            viewBox="0 0 460 410"
            role="group"
            aria-label="Choose a coaching focus by selecting a route"
          >
            <g aria-hidden="true">
              <rect width="460" height="390" fill="#d6e1db" />
              <circle cx="83" cy="80" r="47" fill="#ef854b" />
              <path
                fill="#a3b6a4"
                d="M0 182L45 131 114 176 152 136 205 204 434 56 460 136V390H0Z"
              />
              <path
                fill="#59776a"
                d="M0 257L106 205 126 147 147 138 169 76 235 46 274 66 317 51 356 29 420 45 460 128V390H0Z"
              />
              <path
                fill="#304f42"
                d="M43 364L98 259 92 214 145 152 177 83 231 53 252 69 276 78 352 42 388 43 460 134V390H0Z"
              />
              <path
                fill="#1c382f"
                d="M135 390L175 297 164 267 208 173 184 157 236 51 258 65 224 120 268 165 296 103 320 81 352 42 313 139 344 194 420 45 395 173 426 175 460 129V390Z"
              />
              <g stroke="#92aa8a" opacity=".52" fill="none">
                {Array.from({ length: 18 }, (_, i) => (
                  <path
                    key={i}
                    transform={"translate(" + i * 3 + " " + i * 2 + ")"}
                    d="M38 389l48-106-4-40 49-78 23-16 29-64 43-26M137 395l39-83-7-40 45-108-12-23 32-64M259 376l35-96-19-45 32-87 12-17 30-68M350 390l50-129-10-54 39-78"
                  />
                ))}
              </g>
              <path
                d="M0 359l80-17 155 26 125-21 100 14v49H0Z"
                fill="#152f28"
              />
            </g>
            {sessions.map(({ id, points, label }, i) => (
              <g
                key={id}
                className="route"
                role="button"
                tabIndex={0}
                aria-label={label}
                aria-pressed={active === i}
                onClick={() => setActive(i)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActive(i);
                  }
                }}
              >
                <g pointerEvents="none" aria-hidden="true">
                  <polyline
                    points={points.map((p) => p.join(",")).join(" ")}
                    stroke={i === active ? "#ff9866" : "#eff0dc"}
                    strokeWidth={i === active ? 5 : 3}
                    strokeDasharray={i === active ? "" : "5 6"}
                    strokeLinejoin="round"
                    fill="none"
                  />
                  {points.map(([x, y]) => (
                    <circle
                      key={y}
                      cx={x}
                      cy={y}
                      r={active === i ? 6 : 3}
                      fill="#fffbe6"
                      stroke="#152f28"
                      strokeWidth="2"
                    />
                  ))}
                  <circle
                    cx={points[0][0]}
                    cy={points[0][1]}
                    className="marker"
                    r="20"
                    fill={active === i ? "#ff9866" : "#eff0dc"}
                  />
                  <text
                    x={points[0][0]}
                    y={points[0][1] + 5}
                    textAnchor="middle"
                    fontSize="18"
                    fontWeight="bold"
                    fill="#152f28"
                  >
                    {i + 1}
                  </text>
                  <text
                    x={points[0][0]}
                    y={391}
                    textAnchor="middle"
                    fontSize={18}
                    fontWeight="600"
                    fill={active === i ? "#ffac82" : "#fffbe6"}
                  >
                    {label}
                  </text>
                </g>
                <polyline
                  points={points.map((p) => p.join(",")).join(" ")}
                  fill="none"
                  stroke="transparent"
                  strokeWidth="62"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                />
                <rect
                  x={points[0][0] - 72}
                  y={310}
                  width="144"
                  height="100"
                  fill="transparent"
                />
              </g>
            ))}
          </svg>
        </figure>
        <div className="sessionDetails">
          <div className="exercise" aria-live="polite">
            <h2>
              <span className="sr-only">{focus.label} · </span>
              {focus.title}
            </h2>
            <p>{focus.description}</p>
          </div>
          <div className="actions">
            <Link href={"/booking?focus=" + focus.id}>
              Book a session <span aria-hidden="true">↗</span>
            </Link>
            <Link href="/progress/journal">Open journal</Link>
          </div>
        </div>
      </section>
      <section className="coach">
        <div>
          <h2>Will Chan</h2>
          <p>
            I’ve been climbing for 17 years, from the Blue Mountains to the
            cliffs of Chulilla. I coach both bouldering and sport climbing.
          </p>
          <Link href="/qa">Ask me a question →</Link>
        </div>
        <dl>
          <div>
            <dt>Based in</dt>
            <dd>Brisbane, Australia</dd>
          </div>
          <div>
            <dt>Hardest boulder</dt>
            <dd>V12</dd>
          </div>
          <div>
            <dt>Hardest sport climb</dt>
            <dd>8b+</dd>
          </div>
        </dl>
      </section>
      <h2>Places I’ve climbed</h2>
      <WorldMap />
    </div>
  );
}
