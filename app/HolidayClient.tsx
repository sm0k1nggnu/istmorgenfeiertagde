"use client";

import { useEffect, useMemo, useState } from "react";
import type { FeiertagApiPayload } from "@/lib/feiertagApi";
import { feiertagInfoUrl } from "@/lib/feiertagApi";
import { formatGermanDate } from "@/lib/formatGermanDate";
import { holidayDescriptions } from "@/lib/holidayDescriptions";

function decodeHtml(html: string): string {
  if (typeof document === "undefined") return html;
  const txt = document.createElement("textarea");
  txt.innerHTML = html;
  return txt.value;
}

function normalizeTitle(v: string): string {
  return v
    .toLowerCase()
    .replace(/&szlig;/g, "ß")
    .replace(/ß/g, "ss")
    .replace(/ä/g, "ae")
    .replace(/ö/g, "oe")
    .replace(/ü/g, "ue")
    .replace(/[^a-z0-9]/g, "");
}

const badgeTextShadow = {
  yes: "rgb(83, 61, 74) 1px 1px, rgb(83, 61, 74) 2px 2px, rgb(83, 61, 74) 3px 3px, rgb(43, 159, 94) 4px 4px",
  no: "rgb(83, 61, 74) 1px 1px, rgb(83, 61, 74) 2px 2px, rgb(83, 61, 74) 3px 3px, rgb(229, 86, 67) 4px 4px",
};

export function HolidayClient() {
  const todayDisplay = useMemo(() => formatGermanDate("today"), []);

  const [loaded, setLoaded] = useState(false);
  const [isHoliday, setIsHoliday] = useState(false);
  const [holidayTitle, setHolidayTitle] = useState("");
  const [holidayDescription, setHolidayDescription] = useState("");
  const [holidayLocation, setHolidayLocation] = useState("");

  useEffect(() => {
    const tomorrow = formatGermanDate("tomorrow");
    const url = feiertagInfoUrl(tomorrow);

    fetch(url)
      .then((res) => res.json())
      .then((data: FeiertagApiPayload) => {
        if (Number(data.isFeiertag) === 1 && data.title) {
          setIsHoliday(true);
          const decodedTitle = decodeHtml(data.title);
          setHolidayTitle(`Morgen ist ${decodedTitle}`);

          const match = holidayDescriptions.find(
            (desc) =>
              normalizeTitle(desc.title) === normalizeTitle(data.title!)
          );
          setHolidayDescription(match?.desc ?? "");

          const locs = data.locs ?? [];
          const locText = locs.reduce((total, num) => `${total}${num},`, "");
          setHolidayLocation(
            `${decodeHtml(data.title!)} ist ein Feiertag in ${locText}`
          );
        }
      })
      .catch((err) => {
        console.error(err);
      })
      .finally(() => {
        setLoaded(true);
      });
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-gradient-to-b from-brand-yellow/10 via-white to-white">
      <header className="shrink-0 px-6 py-5 sm:px-8">
        <div className="mx-auto flex max-w-3xl justify-end">
          <time className="rounded-full bg-white/80 px-4 py-1.5 text-sm tabular-nums text-brand-shadow/70 shadow-sm ring-1 ring-brand-shadow/10 backdrop-blur-sm">
            Heute: {todayDisplay}
          </time>
        </div>
      </header>

      <main className="flex flex-1 flex-col items-center justify-center px-6 pb-12 sm:px-8">
        <div className="flex w-full max-w-2xl flex-col items-center text-center">
          <div
            className={`transition-all duration-300 ${
              loaded ? "scale-100 opacity-100" : "scale-95 opacity-80"
            }`}
          >
            <div
              className={`font-lobster flex h-36 w-44 -skew-x-12 items-center justify-center text-7xl leading-none text-white shadow-holiday sm:h-40 sm:w-48 sm:text-8xl ${
                isHoliday ? "bg-brand-green" : "bg-brand-red"
              }`}
              style={{
                textShadow: isHoliday
                  ? badgeTextShadow.yes
                  : badgeTextShadow.no,
              }}
              aria-live="polite"
              aria-label={
                loaded
                  ? isHoliday
                    ? "Ja, morgen ist Feiertag"
                    : "Nein, morgen ist kein Feiertag"
                  : "Lade Feiertagsinformationen"
              }
            >
              <span className="skew-x-12">
                {isHoliday ? "Ja" : "Nein"}
              </span>
            </div>
          </div>

          <div className="mt-10 w-full space-y-4">
            {isHoliday && holidayTitle ? (
              <h1 className="text-2xl font-medium tracking-tight text-brand-shadow sm:text-3xl">
                {holidayTitle}
              </h1>
            ) : loaded ? (
              <p className="text-lg text-brand-shadow/70 sm:text-xl">
                Morgen ist kein Feiertag.
              </p>
            ) : (
              <p className="text-lg text-brand-shadow/40 sm:text-xl">
                Prüfe morgen …
              </p>
            )}

            {holidayDescription ? (
              <p className="mx-auto max-w-lg text-base leading-relaxed text-brand-shadow/80 sm:text-lg">
                {holidayDescription}
              </p>
            ) : null}

            {holidayLocation ? (
              <p className="mx-auto max-w-lg text-sm leading-relaxed text-brand-shadow/55 sm:text-base">
                {holidayLocation}
              </p>
            ) : null}
          </div>
        </div>
      </main>

      <footer className="shrink-0 border-t border-brand-shadow/10 bg-white/60 px-6 py-5 text-right text-xs leading-relaxed text-brand-shadow/60 backdrop-blur-sm sm:px-8 sm:text-sm">
        <div className="mx-auto max-w-3xl">
          <strong className="text-brand-shadow">istmorgenfeiertag.de</strong>{" "}
          warnt seit 2013 vor plötzlichen Feiertagen
          <br />
          Ein kostenloser Service von David May /impressum /diesdas
          <br />
          v2.1_2022: jetzt mit Feiertags-API von{" "}
          <a href="https://ipty.de/feiertag/">iPTY</a>
          <br />
          Feiertags-Beschreibung: Wikipedia
        </div>
      </footer>
    </div>
  );
}
