"use client";

import { useRouter } from "next/navigation";

type Tile = {
  slug: string;
  title: string;
  description: string;
  countText?: string;
};

const tiles: Tile[] = [
  {
    slug: "podstawa-programowa",
    title: "Podstawa programowa",
    description: "Podstawy programowe dla wszystkich etapów edukacji",
    countText: "Dokumentów: —",
  },
  {
    slug: "akty-prawne",
    title: "Akty prawne",
    description: "Ustawy, rozporządzenia i akty wykonawcze",
    countText: "Dokumentów: —",
  },
  {
    slug: "wzory-dokumentow",
    title: "Wzory dokumentów",
    description: "Szablony dokumentów i formularzy",
    countText: "Dokumentów: —",
  },
  {
    slug: "procedury",
    title: "Procedury",
    description: "Procedury administracyjne i organizacyjne",
    countText: "Dokumentów: —",
  },
  {
    slug: "awans-zawodowy",
    title: "Awans zawodowy",
    description: "Materiały dotyczące awansu zawodowego nauczycieli",
    countText: "Dokumentów: —",
  },
  {
    // Uwaga: w Twoim kodzie mapy tytułów jest slug "materialy-szkolenia" (bez "i")
    slug: "materialy-szkolenia",
    title: "Materiały i szkolenia",
    description: "Materiały edukacyjne i szkoleniowe",
    countText: "Dokumentów: —",
  },
];

export function KnowledgeBaseTiles() {
  const router = useRouter();

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {tiles.map((t) => (
        <button
          key={t.slug}
          onClick={() => router.push(`/dokumenty?category=${t.slug}`)}
          className="bg-white rounded-lg border border-[#F4F4F6] p-6 text-left hover:shadow-md transition-all"
        >
          <div className="mb-4">
            <div className="h-14 w-14 rounded-2xl bg-[#0C2D48] text-white flex items-center justify-center text-xl">
              {/* Ikony dopracujemy później (tu celowo placeholder) */}
              ☐
            </div>
          </div>

          <h2 className="text-[#0C2D48] font-semibold mb-2">{t.title}</h2>
          <p className="text-sm text-[#2E2E35] opacity-70">{t.description}</p>

          <div className="my-4 h-px bg-[#F4F4F6]" />

          <div className="flex items-center justify-between text-sm text-[#2E2E35] opacity-70">
            <span>{t.countText ?? "Dokumentów: —"}</span>
            <span className="text-[#0C2D48]">→</span>
          </div>
        </button>
      ))}
    </div>
  );
}
