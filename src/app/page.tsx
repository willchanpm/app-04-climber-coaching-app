"use client";
import Link from "next/link";
import dynamic from "next/dynamic";

const WorldMap = dynamic(() => import("@/components/WorldMap"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[400px] rounded-lg overflow-hidden my-8 bg-gray-800 animate-pulse" />
  ),
});
export default function Home() {
  return (
    <div className="field">
      <section className="face">
        <div>
          <small>London / One-to-one coaching</small>
          <h1>
            Climb with
            <br />
            <em>Will Chan.</em>
          </h1>
          <p>
            Bring a move you’re stuck on. We’ll work through foot placement,
            balance and timing, then build drills you can take back to the wall.
          </p>
          <Link href="/booking">Book a session　↗</Link>{" "}
          <Link href="/progress/journal">Open journal →</Link>
        </div>
        <svg
          viewBox="0 0 430 420"
          aria-label="Illustrated climbing route on a sandstone face"
          role="img"
        >
          <rect width="430" height="420" fill="#dfe3cb" />
          <circle cx="110" cy="115" r="67" fill="#ee7845" />
          <path fill="#a6b393" d="M0 307L85 245 134 270 350 150 430 420H0Z" />
          <path
            fill="#4a624e"
            d="M40 420L119 307 102 282 184 225 167 190 235 129 220 107 299 26 430 0V420"
          />
          <path
            fill="#213e36"
            d="M430 14L315 34 252 129 288 130 188 222 224 240 110 420H430"
          />
          {Array.from({ length: 14 }, (_, i) => (
            <path
              key={i}
              transform={"translate(" + i * 16 + " " + i * 3 + ")"}
              stroke="#91a58c"
              strokeWidth="1.3"
              opacity=".52"
              fill="none"
              d="M134 420L210 313 201 295 263 244 238 199 300 150 284 121 330 43"
            />
          ))}
          <path
            stroke="#ffbb78"
            strokeWidth="4"
            fill="none"
            strokeDasharray="7 5"
            d="M196 390L263 294 242 223 316 146 300 70"
          />
          {[
            [196, 390],
            [263, 294],
            [242, 223],
            [316, 146],
            [300, 70],
          ].map(([x, y]) => (
            <circle
              key={x}
              cx={x}
              cy={y}
              r="7"
              fill="#fff7df"
              stroke="#172e25"
              strokeWidth="3"
            />
          ))}
        </svg>
      </section>
      <section className="notes">
        <div>
          <small>01 / Your session</small>
          <h2>From the wall to the journal</h2>
          <p>
            Choose a boulder or sport route. Try a different sequence, repeat
            it, and record what changed.
          </p>
          <Link href="/progress">Track your progress →</Link>
        </div>
        <div>
          <small>02 / Your coach</small>
          <h2>17 years on rock and resin</h2>
          <p>
            I’m based in London and climb both indoors and outdoors, with
            ascents up to V12 and 8b+.
          </p>
          <Link href="/qa">Ask a question →</Link>
        </div>
      </section>
      <h2>Places I’ve climbed</h2>
      <WorldMap />
    </div>
  );
}
