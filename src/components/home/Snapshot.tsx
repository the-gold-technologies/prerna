"use client";

import React, { useState } from "react";
import confetti from "canvas-confetti";
import { ArrowRight, Download, RotateCcw, Share2 } from "lucide-react";
import { calculatePythagoreanNumerology } from "@/data/prernaData";
import { BIRTH_CITIES, castChart, localToUtc } from "@/lib/chart";
import { RASHI, SIGNS, ayanamsha, moonTropical, sunTropical } from "@/lib/sky";
import PlaceInput from "../shared/PlaceInput";
import Reveal from "./Reveal";
import { useBooking } from "./BookingProvider";

/*
 * Homepage quick-start strip → free, shareable snapshot.
 * Every field is optional: the snapshot shows whatever the details allow
 * (name → Expression & Soul Urge; date → Sun, Moon, Life Path, Personal Year;
 * time + listed birthplace → Ascendant). Leads to the ₹499 report.
 */

const SIGN_TRAITS = [
  "Bold, driven, pioneering",
  "Steady, loyal, sensual",
  "Curious, witty, adaptable",
  "Nurturing, intuitive, protective",
  "Radiant, generous, confident",
  "Precise, thoughtful, helpful",
  "Harmonious, fair, charming",
  "Intense, perceptive, transformative",
  "Free-spirited, wise, optimistic",
  "Disciplined, ambitious, grounded",
  "Original, humane, independent",
  "Compassionate, dreamy, spiritual",
];

const NUMBER_TRAITS: Record<number, string> = {
  1: "Leader, independent, original",
  2: "Peacemaker, sensitive, cooperative",
  3: "Creative, expressive, joyful",
  4: "Builder, steady, practical",
  5: "Free spirit, adventurous, adaptable",
  6: "Nurturer, responsible, loving",
  7: "Seeker, reflective, wise",
  8: "Achiever, ambitious, powerful",
  9: "Humanitarian, compassionate, generous",
  11: "Intuitive, inspiring, visionary",
  22: "Master builder, visionary, practical",
  33: "Master teacher, compassionate, healing",
};

const norm = (a: number) => ((a % 360) + 360) % 360;
const digitSum = (n: number | string) =>
  String(n)
    .replace(/\D/g, "")
    .split("")
    .reduce((a, c) => a + Number(c), 0);
const reduceTo9 = (n: number) => {
  while (n > 9) n = digitSum(n);
  return n;
};

type Sign = { idx: number; note?: string } | null;
type Num = { value: number } | null;
type Snap = {
  firstName: string;
  sun: Sign;
  moon: Sign;
  asc: Sign;
  ascHint?: string;
  lifePath: Num;
  expression: Num;
  soulUrge: Num;
  personalYear: Num;
  year: number;
};

function computeSnapshot(f: {
  name: string;
  date: string;
  time: string;
  place: string;
}): Snap {
  const name = f.name.trim();
  const hasName = /[a-z]/i.test(name);
  const year = new Date().getFullYear();
  const num = calculatePythagoreanNumerology(name, f.date);

  let sun: Sign = null;
  let moon: Sign = null;
  let asc: Sign = null;
  let ascHint: string | undefined;

  if (f.date) {
    const city = BIRTH_CITIES.find(
      (c) => c.name.toLowerCase() === f.place.trim().toLowerCase()
    );
    const at = localToUtc(
      f.date,
      f.time || "12:00",
      city?.tz ?? "Asia/Kolkata"
    );
    const ay = ayanamsha(at);
    sun = { idx: Math.floor(norm(sunTropical(at) - ay) / 30) };
    moon = {
      idx: Math.floor(norm(moonTropical(at) - ay) / 30),
      note: f.time
        ? undefined
        : "Approximate. Add your birth time for accuracy.",
    };
    if (f.time && city) {
      asc = { idx: castChart(at, city.lat, city.lon).ascSign };
    } else if (!f.time) {
      ascHint = "Add your birth time and place to reveal your Ascendant.";
    } else {
      ascHint =
        "Choose your birthplace from the suggestions to reveal your Ascendant.";
    }
  } else {
    ascHint = "Add your date, time and place of birth to reveal your signs.";
  }

  let personalYear: Num = null;
  if (f.date) {
    const [, m, d] = f.date.split("-");
    personalYear = {
      value: reduceTo9(digitSum(d) + digitSum(m) + digitSum(year)),
    };
  }

  return {
    firstName: hasName ? name.split(/\s+/)[0] : "",
    sun,
    moon,
    asc,
    ascHint,
    lifePath: f.date ? { value: num.lifePathNumber } : null,
    expression: hasName ? { value: num.destinyNumber } : null,
    soulUrge:
      hasName && /[aeiou]/i.test(name) ? { value: num.soulUrgeNumber } : null,
    personalYear,
    year,
  };
}

/* ---------- Shareable image (1080×1350, Instagram portrait) ---------- */
async function snapshotImage(s: Snap): Promise<Blob> {
  const W = 1080;
  const H = 1350;
  const c = document.createElement("canvas");
  c.width = W;
  c.height = H;
  const g = c.getContext("2d")!;

  const bg = g.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, "#221a4c");
  bg.addColorStop(1, "#3a2c6e");
  g.fillStyle = bg;
  g.fillRect(0, 0, W, H);

  // star dust
  g.fillStyle = "rgba(255,246,224,0.55)";
  for (let i = 0; i < 90; i++) {
    const x = (i * 197) % W;
    const y = (i * 331) % H;
    g.beginPath();
    g.arc(x, y, (i % 3) * 0.7 + 0.8, 0, Math.PI * 2);
    g.fill();
  }

  // frame
  g.strokeStyle = "rgba(243,220,196,0.45)";
  g.lineWidth = 2;
  g.strokeRect(48, 48, W - 96, H - 96);

  g.textAlign = "center";
  g.fillStyle = "#f3dcc4";
  g.font = "600 30px Georgia, serif";
  g.fillText("P R E R N A", W / 2, 140);

  g.fillStyle = "#fffcf6";
  g.font = "italic 64px Georgia, serif";
  g.fillText(
    s.firstName ? `${s.firstName}'s cosmic snapshot` : "My cosmic snapshot",
    W / 2,
    230
  );

  const rows: [string, string, string][] = [];
  const signRow = (label: string, v: Sign) =>
    v &&
    rows.push([label, `${SIGNS[v.idx]} · ${RASHI[v.idx]}`, SIGN_TRAITS[v.idx]]);
  signRow("SUN", s.sun);
  signRow("MOON", s.moon);
  signRow("ASCENDANT", s.asc);
  const numRow = (label: string, v: Num) =>
    v && rows.push([label, String(v.value), NUMBER_TRAITS[v.value] ?? ""]);
  numRow("LIFE PATH", s.lifePath);
  numRow("EXPRESSION", s.expression);
  numRow("SOUL URGE", s.soulUrge);
  numRow(`PERSONAL YEAR ${s.year}`, s.personalYear);

  const top = 320;
  const step = Math.min(130, 860 / Math.max(rows.length, 1));
  rows.forEach(([k, v, t], i) => {
    const y = top + i * step;
    g.fillStyle = "rgba(243,220,196,0.7)";
    g.font = "600 22px Helvetica, Arial, sans-serif";
    g.fillText(k, W / 2, y);
    g.fillStyle = "#f3dcc4";
    g.font = "46px Georgia, serif";
    g.fillText(v, W / 2, y + 52);
    g.fillStyle = "rgba(255,252,246,0.7)";
    g.font = "24px Helvetica, Arial, sans-serif";
    g.fillText(t, W / 2, y + 88);
  });

  g.fillStyle = "#c4935e";
  g.font = "italic 34px Georgia, serif";
  g.fillText("Purpose · Presence · Peace", W / 2, H - 140);
  g.fillStyle = "rgba(255,252,246,0.6)";
  g.font = "22px Helvetica, Arial, sans-serif";
  g.fillText(
    "Get your free snapshot with PRERNA · Astro-Therapy",
    W / 2,
    H - 96
  );

  return new Promise((res) => c.toBlob((b) => res(b!), "image/png"));
}

function shareText(s: Snap) {
  const parts: string[] = [];
  if (s.sun) parts.push(`Sun in ${SIGNS[s.sun.idx]}`);
  if (s.moon) parts.push(`Moon in ${SIGNS[s.moon.idx]}`);
  if (s.asc) parts.push(`${SIGNS[s.asc.idx]} rising`);
  if (s.lifePath) parts.push(`Life Path ${s.lifePath.value}`);
  return `My PRERNA cosmic snapshot: ${parts.join(" · ")}. Get yours free:`;
}

/* ---------- UI ---------- */
const field =
  "w-full border-0 border-b border-paper/25 bg-transparent px-0 pb-2.5 pt-1.5 text-[15px] text-paper placeholder:text-paper/40 outline-none transition focus:border-gold-soft [color-scheme:dark]";
const lbl =
  "text-[10px] font-semibold uppercase tracking-[0.2em] text-paper/55";

function Row({
  label,
  role,
  value,
  sub,
  traits,
  empty,
}: {
  label: string;
  role: string;
  value?: string;
  sub?: string;
  traits?: string;
  empty?: string;
}) {
  return (
    <div className="flex items-start justify-between gap-4 border-t border-paper/12 py-4 first:border-t-0 first:pt-0">
      <div className="min-w-0">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-soft/80">
          {label}
        </p>
        <p className="mt-0.5 text-xs text-paper/50">{role}</p>
        {value ? (
          <p className="mt-2 text-sm text-paper/75">{traits}</p>
        ) : (
          <p className="mt-2 text-sm italic text-paper/45">{empty}</p>
        )}
        {sub && <p className="mt-1 text-xs italic text-paper/45">{sub}</p>}
      </div>
      <p className="shrink-0 text-right font-display text-3xl leading-none text-gold-soft sm:text-4xl">
        {value ?? "—"}
      </p>
    </div>
  );
}

export default function Snapshot() {
  const { openBooking } = useBooking();
  const [form, setForm] = useState({ name: "", date: "", time: "", place: "" });
  const [snap, setSnap] = useState<Snap | null>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const set =
    (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
      setForm({ ...form, [k]: e.target.value });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.date && !/[a-z]/i.test(form.name))
      return setError(
        "Add your date of birth or your name to see your snapshot."
      );
    setError("");
    setSnap(computeSnapshot(form));
    try {
      confetti({
        particleCount: 60,
        spread: 60,
        origin: { y: 0.6 },
        colors: ["#f3dcc4", "#c4935e", "#fffcf6"],
      });
    } catch {}
  };

  const download = (blob: Blob) => {
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "prerna-snapshot.png";
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const shareImage = async () => {
    if (!snap) return;
    setBusy(true);
    try {
      const blob = await snapshotImage(snap);
      const file = new File([blob], "prerna-snapshot.png", {
        type: "image/png",
      });
      if (navigator.canShare?.({ files: [file] })) {
        await navigator.share({
          files: [file],
          title: "My PRERNA snapshot",
          text: `${shareText(snap)} ${location.origin}`,
        });
      } else {
        download(blob);
      }
    } catch {
      /* share sheet dismissed */
    } finally {
      setBusy(false);
    }
  };

  const saveImage = async () => {
    if (!snap) return;
    download(await snapshotImage(snap));
  };

  const whatsapp = snap
    ? `https://wa.me/?text=${encodeURIComponent(
        `${shareText(snap)} ${typeof location !== "undefined" ? location.origin : ""}`
      )}`
    : "#";

  return (
    <section
      id="free-insight"
      className="scroll-mt-24 px-3 py-16 sm:px-5 lg:py-20"
    >
      <div className="relative mx-auto max-w-[1400px] overflow-hidden rounded-[32px] bg-ink text-paper sm:rounded-[44px]">
        {/* star dust */}
        <div
          className="pointer-events-none absolute inset-0 opacity-60"
          style={{
            backgroundImage:
              "radial-gradient(1px 1px at 20% 30%, #fff6e0 50%, transparent 51%), radial-gradient(1px 1px at 70% 15%, #fff6e0 50%, transparent 51%), radial-gradient(1.5px 1.5px at 85% 60%, #f3dcc4 50%, transparent 51%), radial-gradient(1px 1px at 40% 80%, #fff6e0 50%, transparent 51%), radial-gradient(1px 1px at 10% 70%, #f3dcc4 50%, transparent 51%)",
            backgroundSize: "340px 340px",
          }}
        />
        <div className="pointer-events-none absolute -right-32 -top-32 h-[460px] w-[460px] rounded-full bg-astro/40 blur-3xl" />

        <div className="relative mx-auto max-w-6xl px-5 py-14 sm:px-10 sm:py-16 lg:py-20">
          {/* Quick-start strip */}
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-gold-soft">
              Step 1 · Free snapshot · 1 minute
            </p>
            <h2 className="mt-4 max-w-2xl font-display text-4xl font-normal leading-[1.05] sm:text-5xl">
              Begin with your <em>free snapshot.</em>
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-paper/70 sm:text-lg">
              Every field is optional. The more you share, the more your
              snapshot reveals: your cosmic identity and your core numbers.
            </p>

            <form
              onSubmit={submit}
              className="mt-8 grid gap-x-6 gap-y-5 rounded-[24px] border border-paper/15 bg-paper/[0.04] p-5 sm:grid-cols-2 sm:p-7 lg:grid-cols-[1.2fr_1fr_0.8fr_1.3fr_auto] lg:items-end"
            >
              <label className="grid min-w-0">
                <span className={lbl}>Name</span>
                <input
                  className={field}
                  placeholder="Full name"
                  value={form.name}
                  onChange={set("name")}
                  autoComplete="name"
                />
              </label>
              <label className="grid min-w-0">
                <span className={lbl}>Date of birth</span>
                <input
                  type="date"
                  min="1900-01-01"
                  max="2049-12-31"
                  className={field}
                  value={form.date}
                  onChange={set("date")}
                />
              </label>
              <label className="grid min-w-0">
                <span className={lbl}>Time</span>
                <input
                  type="time"
                  className={field}
                  value={form.time}
                  onChange={set("time")}
                />
              </label>
              <div className="grid min-w-0">
                <span className={lbl}>Place of birth</span>
                <PlaceInput
                  className={field}
                  value={form.place}
                  onChange={(place) => setForm({ ...form, place })}
                />
              </div>
              <button
                type="submit"
                className="group flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-gold-soft px-7 py-4 font-semibold text-ink transition hover:bg-paper sm:col-span-2 lg:col-span-1"
              >
                {snap ? "Update" : "Reveal my snapshot"}
                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
              </button>
            </form>
            {error && <p className="mt-3 text-sm text-gold-soft">{error}</p>}
            {!snap && (
              <p className="mt-4 text-xs text-paper/45">
                Vedic astrology + Pythagorean numerology · Your details stay
                private.
              </p>
            )}
          </Reveal>

          {/* Snapshot */}
          {snap && (
            <div className="rise mt-12">
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-gold-soft">
                {snap.firstName ? `${snap.firstName}, here is` : "Here is"} your
                snapshot
              </p>

              <div className="mt-5 grid gap-4 lg:grid-cols-2">
                <div className="rounded-[24px] border border-paper/15 bg-paper/[0.05] p-6 sm:p-8">
                  <h3 className="font-display text-2xl sm:text-3xl">
                    Cosmic identity
                  </h3>
                  <div className="mt-5">
                    <Row
                      label="Sun"
                      role="Your core self"
                      value={snap.sun ? SIGNS[snap.sun.idx] : undefined}
                      traits={
                        snap.sun
                          ? `${RASHI[snap.sun.idx]} · ${SIGN_TRAITS[snap.sun.idx]}`
                          : ""
                      }
                      empty="Add your date of birth."
                    />
                    <Row
                      label="Moon"
                      role="Your emotional nature"
                      value={snap.moon ? SIGNS[snap.moon.idx] : undefined}
                      traits={
                        snap.moon
                          ? `${RASHI[snap.moon.idx]} · ${SIGN_TRAITS[snap.moon.idx]}`
                          : ""
                      }
                      sub={snap.moon?.note}
                      empty="Add your date of birth."
                    />
                    <Row
                      label="Ascendant"
                      role="How you meet the world"
                      value={snap.asc ? SIGNS[snap.asc.idx] : undefined}
                      traits={
                        snap.asc
                          ? `${RASHI[snap.asc.idx]} · ${SIGN_TRAITS[snap.asc.idx]}`
                          : ""
                      }
                      empty={snap.ascHint}
                    />
                  </div>
                </div>

                <div className="rounded-[24px] border border-paper/15 bg-paper/[0.05] p-6 sm:p-8">
                  <h3 className="font-display text-2xl sm:text-3xl">
                    Your numbers
                  </h3>
                  <div className="mt-5">
                    {(
                      [
                        [
                          "Life Path",
                          "Your life's direction",
                          snap.lifePath,
                          "Add your date of birth.",
                        ],
                        [
                          "Expression",
                          "Your natural talents",
                          snap.expression,
                          "Add your full name.",
                        ],
                        [
                          "Soul Urge",
                          "What your heart desires",
                          snap.soulUrge,
                          "Add your full name.",
                        ],
                        [
                          "Personal Year",
                          `Your theme for ${snap.year}`,
                          snap.personalYear,
                          "Add your date of birth.",
                        ],
                      ] as const
                    ).map(([label, role, n, empty]) => (
                      <Row
                        key={label}
                        label={label}
                        role={role}
                        value={n ? String(n.value) : undefined}
                        traits={n ? NUMBER_TRAITS[n.value] : ""}
                        empty={empty}
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* Share */}
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <span className="mr-1 text-sm text-paper/60">
                  Share your snapshot:
                </span>
                <button
                  onClick={shareImage}
                  disabled={busy}
                  className="flex items-center gap-2 rounded-full border border-paper/25 px-5 py-2.5 text-sm font-semibold transition hover:border-gold-soft hover:text-gold-soft disabled:opacity-60"
                >
                  <Share2 className="h-4 w-4" /> Instagram &amp; more
                </button>
                <a
                  href={whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 rounded-full border border-paper/25 px-5 py-2.5 text-sm font-semibold transition hover:border-gold-soft hover:text-gold-soft"
                >
                  WhatsApp
                </a>
                <button
                  onClick={saveImage}
                  className="flex items-center gap-2 rounded-full border border-paper/25 px-5 py-2.5 text-sm font-semibold transition hover:border-gold-soft hover:text-gold-soft"
                >
                  <Download className="h-4 w-4" /> Save image
                </button>
                <button
                  onClick={() => setSnap(null)}
                  className="flex items-center gap-2 px-3 py-2.5 text-sm text-paper/60 transition hover:text-paper"
                >
                  <RotateCcw className="h-4 w-4" /> Start over
                </button>
              </div>

              {/* Next step: the report */}
              <div className="mt-10 flex flex-col gap-6 rounded-[24px] bg-gold-soft p-6 text-ink sm:p-8 lg:flex-row lg:items-center lg:justify-between">
                <div className="max-w-xl">
                  <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gold-deep">
                    Step 2 · Understand
                  </p>
                  <p className="mt-2 font-display text-2xl leading-snug sm:text-3xl">
                    Your snapshot is the beginning. Your personalised report
                    explains the why.
                  </p>
                </div>
                <div className="flex flex-col items-start gap-3 lg:items-end">
                  <button
                    type="button"
                    onClick={() => openBooking()}
                    className="group inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-ink px-7 py-4 font-semibold text-paper transition hover:bg-violet"
                  >
                    Get my report · ₹499
                    <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                  </button>
                  <button
                    onClick={() => openBooking()}
                    className="text-sm font-semibold text-ink/70 underline-offset-4 hover:text-ink hover:underline"
                  >
                    Or book an optional 1-1 session
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
