"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { BusinessCard, THEMES, type CardData, type CardTheme } from "./BusinessCard";
import { PHONE, ROSTER } from "@/lib/roster";

const CARDS_PER_SHEET = 10;
const PNG_SCALE = 3; // 350x200 viewBox -> 1050x600 px = 300 DPI at 3.5x2in

const noopSubscribe = () => () => {};

/** Clicks a temporary link to download `href`, then revokes the object URL once the download has started. */
function downloadObjectUrl(href: string, filename: string) {
  const a = document.createElement("a");
  a.href = href;
  a.download = filename;
  a.click();
  setTimeout(() => URL.revokeObjectURL(href), 1000);
}

export function CardStudio() {
  const [data, setData] = useState<CardData>({
    name: ROSTER[0].name,
    title: ROSTER[0].title,
    phone: PHONE,
    tagline: ROSTER[0].tagline,
    theme: "noir",
  });
  const [preset, setPreset] = useState("0");
  const frontRef = useRef<SVGSVGElement>(null);
  const backRef = useRef<SVGSVGElement>(null);
  const mounted = useSyncExternalStore(noopSubscribe, () => true, () => false);

  const update = (patch: Partial<CardData>) => setData((d) => ({ ...d, ...patch }));

  const choosePreset = (value: string) => {
    setPreset(value);
    if (value === "custom") return;
    const op = ROSTER[Number(value)];
    update({ name: op.name, title: op.title, tagline: op.tagline });
  };

  const download = async (side: "front" | "back", format: "svg" | "png") => {
    const svg = side === "front" ? frontRef.current : backRef.current;
    if (!svg) return;
    const markup = new XMLSerializer().serializeToString(svg);
    const svgUrl = URL.createObjectURL(new Blob([markup], { type: "image/svg+xml;charset=utf-8" }));
    const fileSlug = data.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "card";
    const filename = `quiet-hours-${fileSlug}-${side}.${format}`;
    if (format === "svg") {
      downloadObjectUrl(svgUrl, filename);
      return;
    }
    const img = new Image();
    img.src = svgUrl;
    await img.decode();
    const canvas = document.createElement("canvas");
    canvas.width = 350 * PNG_SCALE;
    canvas.height = 200 * PNG_SCALE;
    canvas.getContext("2d")!.drawImage(img, 0, 0, canvas.width, canvas.height);
    URL.revokeObjectURL(svgUrl);
    canvas.toBlob((blob) => {
      if (!blob) return;
      downloadObjectUrl(URL.createObjectURL(blob), filename);
    }, "image/png");
  };

  const sheet = Array.from({ length: CARDS_PER_SHEET }, (_, i) => i);

  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
      <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
        <Field label="Operative">
          <select className="input" value={preset} onChange={(e) => choosePreset(e.target.value)}>
            {ROSTER.map((op, i) => (
              <option key={op.name} value={i}>
                {op.name} — {op.title}
              </option>
            ))}
            <option value="custom">Custom (become an operative yourself)</option>
          </select>
        </Field>
        <Field label="Name">
          <input
            className="input"
            maxLength={32}
            value={data.name}
            onChange={(e) => {
              setPreset("custom");
              update({ name: e.target.value });
            }}
          />
        </Field>
        <Field label="Title">
          <input
            className="input"
            maxLength={40}
            value={data.title}
            onChange={(e) => {
              setPreset("custom");
              update({ title: e.target.value });
            }}
          />
        </Field>
        <Field label="Phone">
          <input className="input" maxLength={24} value={data.phone} onChange={(e) => update({ phone: e.target.value })} />
        </Field>
        <Field label="Tagline">
          <input
            className="input"
            maxLength={60}
            value={data.tagline}
            onChange={(e) => {
              setPreset("custom");
              update({ tagline: e.target.value });
            }}
          />
        </Field>
        <fieldset>
          <legend className="label">Card stock</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {(Object.keys(THEMES) as CardTheme[]).map((key) => (
              <label
                key={key}
                className={`cursor-pointer border px-3 py-2 font-mono text-xs uppercase tracking-widest transition ${
                  data.theme === key ? "border-blood bg-blood text-bone" : "border-bone/25 hover:border-bone/60"
                }`}
              >
                <input
                  type="radio"
                  name="theme"
                  value={key}
                  checked={data.theme === key}
                  onChange={() => update({ theme: key })}
                  className="sr-only"
                />
                {THEMES[key].label}
              </label>
            ))}
          </div>
        </fieldset>
      </form>

      <div className="space-y-6">
        <div className="grid gap-4 sm:grid-cols-2">
          <figure>
            <BusinessCard ref={frontRef} data={data} side="front" className="card-shadow w-full" />
            <figcaption className="mt-2 font-mono text-[11px] uppercase tracking-widest text-ash">Front</figcaption>
          </figure>
          <figure>
            <BusinessCard ref={backRef} data={data} side="back" className="card-shadow w-full" />
            <figcaption className="mt-2 font-mono text-[11px] uppercase tracking-widest text-ash">Back</figcaption>
          </figure>
        </div>
        <div className="flex flex-wrap gap-3">
          <button type="button" className="btn-primary" onClick={() => window.print()}>
            Print sheet (10 per page)
          </button>
          <button type="button" className="btn-ghost" onClick={() => download("front", "png")}>
            Front .png
          </button>
          <button type="button" className="btn-ghost" onClick={() => download("back", "png")}>
            Back .png
          </button>
          <button type="button" className="btn-ghost" onClick={() => download("front", "svg")}>
            Front .svg
          </button>
          <button type="button" className="btn-ghost" onClick={() => download("back", "svg")}>
            Back .svg
          </button>
        </div>
        <p className="font-mono text-xs leading-relaxed text-ash">
          Prints on US Letter at actual size (3.5&Prime; &times; 2&Prime;). Page 1 = fronts, page 2 = backs for duplex.
          Set scale to 100% and enable &ldquo;background graphics&rdquo;. PNGs export at 300&nbsp;DPI.
        </p>
      </div>

      {mounted &&
        createPortal(
          <div className="print-sheets" aria-hidden>
            <div className="print-page">
              {sheet.map((i) => (
                <BusinessCard key={i} data={data} side="front" className="print-card" />
              ))}
            </div>
            <div className="print-page">
              {sheet.map((i) => (
                <BusinessCard key={i} data={data} side="back" className="print-card" />
              ))}
            </div>
          </div>,
          document.body,
        )}
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="label">{label}</span>
      <span className="mt-2 block">{children}</span>
    </label>
  );
}
