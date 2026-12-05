"use client";
import React, { Suspense, useState, useMemo, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Maximize2, Users2, ArrowRight, ChevronDown } from "lucide-react";
import { getRooms } from "@/src/features/rooms/api/rooms.api";
import type { Room, RoomType } from "@/src/types";
import Link from "next/link";
import { Pagination } from "@/src/components/ui/Pagination";
import { useLanguage } from "@/src/context/LanguageContext";
import { pickLocale } from "@/src/lib/locale.helper";

export default function RoomListing() {
  return (
    <Suspense fallback={null}>
      <RoomListingContent />
    </Suspense>
  );
}

type FilterKey = "all" | RoomType;
type SortKey = "default" | "nameAsc" | "nameDesc" | "priceAsc" | "priceDesc";

const FILTER_KEYS: FilterKey[] = ["all", "master", "villa", "private"];
const SORT_KEYS: SortKey[] = ["default", "nameAsc", "nameDesc", "priceAsc", "priceDesc"];

function normalizeFilterParam(value: string): FilterKey {
  const lower = value.toLowerCase();
  return (FILTER_KEYS as string[]).includes(lower) ? (lower as FilterKey) : "all";
}

function RoomListingContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { lang, dict } = useLanguage();

  // --- GET PARAMS FROM URL ---
  const queryName = searchParams.get("slug") || searchParams.get("name") || "";
  const queryType = normalizeFilterParam(searchParams.get("type") || "all");
  const queryCapacity = searchParams.get("guests") || searchParams.get("capacity") || "0";

  // --- STATES ---
  const [rooms, setRooms] = useState<Room[] | null>(null);
  // Default active filter
  const [activeFilter, setActiveFilter] = useState<FilterKey>(queryType);
  const [sortBy, setSortBy] = useState<SortKey>("default");
  const [isSortOpen, setIsSortOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  useEffect(() => {
    getRooms().then(setRooms);
  }, []);

  // Sync state jika URL berubah (User Search Ulang) — pola "adjusting state during
  // render" ala React, bukan lewat useEffect, supaya tidak memicu render effect ganda.
  const searchKey = `${queryType}|${queryName}|${queryCapacity}`;
  const [prevSearchKey, setPrevSearchKey] = useState(searchKey);
  if (searchKey !== prevSearchKey) {
    setPrevSearchKey(searchKey);
    setActiveFilter(queryType);
    setCurrentPage(1);
  }

  // --- LOGIC: FILTER & SORT ---
  const processedRooms = useMemo(() => {
    if (!rooms) return [];

    // 1. FILTER BY CATEGORY (Tabs)
    let result =
      activeFilter === "all" ? [...rooms] : rooms.filter((room) => room.type === activeFilter);

    // 2. FILTER BY SEARCH NAME/SLUG (From SearchBar) — cek kedua bahasa supaya
    // pencarian tetap berfungsi terlepas dari bahasa aktif saat ini.
    if (queryName) {
      const q = queryName.toLowerCase();
      result = result.filter(
        (room) =>
          room.nameId.toLowerCase().includes(q) ||
          room.nameEn.toLowerCase().includes(q) ||
          room.slug.toLowerCase().includes(q),
      );
    }

    // 3. FILTER BY CAPACITY (From SearchBar)
    if (queryCapacity !== "0") {
      result = result.filter(
        (room) => room.maxGuests >= parseInt(queryCapacity),
      );
    }

    // 4. SORTING — nama diurutkan berdasarkan field bahasa yang sedang aktif.
    const sortedResult = [...result];
    switch (sortBy) {
      case "nameAsc":
        sortedResult.sort((a, b) => pickLocale(lang, a.nameId, a.nameEn).localeCompare(pickLocale(lang, b.nameId, b.nameEn)));
        break;
      case "nameDesc":
        sortedResult.sort((a, b) => pickLocale(lang, b.nameId, b.nameEn).localeCompare(pickLocale(lang, a.nameId, a.nameEn)));
        break;
      case "priceAsc":
        sortedResult.sort((a, b) => a.price - b.price);
        break;
      case "priceDesc":
        sortedResult.sort((a, b) => b.price - a.price);
        break;
      default:
        break;
    }
    return sortedResult;
  }, [rooms, activeFilter, sortBy, queryName, queryCapacity, lang]);

  // --- LOGIC: PAGINATION ---
  const totalPages = Math.ceil(processedRooms.length / itemsPerPage);
  const currentData = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return processedRooms.slice(startIndex, startIndex + itemsPerPage);
  }, [processedRooms, currentPage]);

  // --- HANDLERS ---
  const handleFilterChange = (filter: FilterKey) => {
    setActiveFilter(filter);
    setCurrentPage(1);
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 400, behavior: "smooth" });
  };

  const filterLabel = (key: FilterKey) => dict.rooms.filters[key];
  const sortLabel = (key: SortKey) => dict.rooms.sort[key];

  return (
    <main className="bg-[#050505] text-white min-h-screen pb-40 selection:bg-amber-500/30">
      {/* --- HEADER & FILTERS --- */}
      <section className="pt-44 px-6 md:px-12 max-w-[1600px] mx-auto">
        <div className="flex flex-col space-y-20">
          <div className="relative">
            <span className="absolute -top-16 left-0 text-[12vw] font-serif italic text-white/[0.02] leading-none uppercase pointer-events-none whitespace-nowrap">
              {dict.rooms.eyebrow}
            </span>
            <h1 className="text-7xl md:text-[110px] font-serif leading-none tracking-tighter relative z-10">
              {dict.rooms.titleLine1} <br />{" "}
              <span className="italic text-slate-700">{dict.rooms.titleLine2}</span>
            </h1>
            {/* Status pencarian jika ada filter dari SearchBar */}
            {(queryName ||
              (queryCapacity !== "0" && queryCapacity !== null)) && (
              <div className="mt-8 flex items-center gap-4">
                <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-amber-500/80">
                  {dict.rooms.filteredByPrefix} {queryName && `"${queryName}"`}{" "}
                  {queryCapacity !== "0" &&
                    queryCapacity !== null &&
                    `• ${dict.rooms.minGuestsTemplate.replace("{count}", queryCapacity)}`}
                </p>

                <button
                  onClick={() => router.push("/rooms")} // Mengarahkan ke URL bersih
                  className="group flex items-center gap-2 px-3 py-1 border border-white/10 hover:border-amber-500/50 transition-colors"
                >
                  <span className="text-[8px] font-bold uppercase tracking-[0.2em] text-slate-500 group-hover:text-amber-500">
                    {dict.rooms.clearFilter}
                  </span>
                  <div className="w-3 h-3 flex items-center justify-center">
                    <span className="text-[10px] text-slate-500 group-hover:text-amber-500">
                      ✕
                    </span>
                  </div>
                </button>
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-x-12 gap-y-10 border-y border-white/5 py-10">
            {/* CUSTOM SORT DROPDOWN */}
            <div className="flex items-center gap-6 relative">
              <span className="text-[9px] font-bold uppercase tracking-[0.4em] text-amber-500/60">
                {dict.rooms.sortByLabel}
              </span>
              <div className="relative">
                <button
                  onClick={() => setIsSortOpen(!isSortOpen)}
                  className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.2em] text-white/90 hover:text-amber-500 transition-colors"
                >
                  {sortLabel(sortBy)}
                  <ChevronDown
                    size={10}
                    className={`text-amber-500/60 transition-transform ${isSortOpen ? "rotate-180" : ""}`}
                  />
                </button>

                {isSortOpen && (
                  <>
                    <div
                      className="fixed inset-0 z-30"
                      onClick={() => setIsSortOpen(false)}
                    />
                    <div className="absolute top-full left-0 mt-6 w-56 bg-[#0a0a0a] border border-white/10 py-4 z-40 shadow-2xl backdrop-blur-xl">
                      {SORT_KEYS.map((option) => (
                        <button
                          key={option}
                          className={`w-full text-left px-6 py-3 text-[9px] font-bold uppercase tracking-[0.2em] transition-colors ${
                            sortBy === option
                              ? "text-amber-500 bg-white/5"
                              : "text-slate-500 hover:text-white hover:bg-white/5"
                          }`}
                          onClick={() => {
                            setSortBy(option);
                            setIsSortOpen(false);
                            setCurrentPage(1);
                          }}
                        >
                          {sortLabel(option)}
                        </button>
                      ))}
                    </div>
                  </>
                )}
              </div>
            </div>

            {/* CATEGORY FILTER */}
            <div className="flex flex-wrap gap-8">
              {FILTER_KEYS.map((filter) => (
                <button
                  key={filter}
                  onClick={() => handleFilterChange(filter)}
                  className={`text-[10px] font-bold uppercase tracking-[0.3em] transition-all duration-500 relative pb-1 ${
                    activeFilter === filter ? "text-white" : "text-slate-600 hover:text-white"
                  }`}
                >
                  {filterLabel(filter)}
                  {activeFilter === filter && (
                    <span className="absolute bottom-0 left-0 w-full h-[1px] bg-amber-500" />
                  )}
                </button>
              ))}
            </div>

            <div className="ml-auto hidden lg:block text-right">
              <span className="text-[9px] font-bold uppercase tracking-[0.4em] text-slate-700 italic">
                {processedRooms.length} {dict.rooms.availableUnitsSuffix}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* --- ROOM LISTING (Interlocking Grid) --- */}
      <section className="mt-20 px-6 md:px-12 max-w-[1600px] mx-auto min-h-[60vh]">
        {rooms === null ? (
          <div className="h-[40vh] flex items-center justify-center">
            <p className="font-serif italic text-xl text-slate-600">{dict.rooms.curating}</p>
          </div>
        ) : processedRooms.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-x-10 lg:gap-x-16 gap-y-32">
            {currentData.map((room, i) => {
              const isRight = i % 2 !== 0;
              const globalIndex = (currentPage - 1) * itemsPerPage + i + 1;
              const roomName = pickLocale(lang, room.nameId, room.nameEn);

              return (
                <div
                  key={room.id || i}
                  className={`relative flex flex-col md:col-span-6 ${isRight ? "md:mt-24" : ""}`}
                >
                  <div className="relative group overflow-hidden bg-zinc-900 border border-white/5">
                    <div className="absolute inset-0 bg-black/40 group-hover:bg-transparent transition-colors duration-1000 z-10" />
                    <div className="aspect-[16/10] overflow-hidden">
                      <img
                        src={room.gallery[0].url}
                        className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-[2s] ease-out group-hover:scale-105"
                        alt={pickLocale(lang, room.gallery[0].altId, room.gallery[0].altEn)}
                      />
                    </div>
                    <div className="absolute bottom-6 left-6 z-20">
                      <p className="text-xl font-serif italic text-white opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                        IDR {(room.price / 1000000).toFixed(1)}M
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-col space-y-4">
                    <div className="flex items-center gap-3">
                      <span className="text-[8px] font-bold uppercase tracking-[0.5em] text-amber-500/50">
                        {String(globalIndex).padStart(2, "0")}
                      </span>
                      <div className="h-[1px] w-8 bg-white/10" />
                      <span className="text-[8px] font-bold uppercase tracking-[0.3em] text-slate-500">
                        {room.type}
                      </span>
                    </div>

                    <div className="flex justify-between items-start gap-4">
                      <h3 className="text-3xl md:text-4xl lg:text-5xl font-serif italic leading-none tracking-tighter">
                        {roomName}
                      </h3>
                      <Link
                        href={`/rooms/${room.slug}`}
                        className="flex-shrink-0 w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-amber-500 hover:text-black transition-all duration-500"
                      >
                        <ArrowRight size={14} />
                      </Link>
                    </div>

                    <div className="flex gap-6 text-[9px] font-bold uppercase tracking-[0.3em] text-slate-600 border-t border-white/5 pt-4">
                      <span className="flex items-center gap-2 italic">
                        <Maximize2 size={10} /> {room.sizeSqm} M²
                      </span>
                      <span className="flex items-center gap-2 italic">
                        <Users2 size={10} /> {room.maxGuests} {dict.rooms.guestsLabel}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="h-[40vh] flex flex-col items-center justify-center text-center">
            <p className="font-serif italic text-2xl text-slate-500">
              {dict.rooms.noMatch}
            </p>
            <button
              onClick={() => router.push("/rooms")}
              className="mt-6 text-[9px] font-bold uppercase tracking-[0.5em] text-amber-500 border-b border-amber-500/30 pb-1"
            >
              {dict.rooms.resetDiscovery}
            </button>
          </div>
        )}
      </section>

      {/* --- PAGINATION --- */}
      {totalPages > 1 && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
        />
      )}
    </main>
  );
}
