"use client";
import React from "react";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export const Pagination = ({ currentPage, totalPages, onPageChange }: PaginationProps) => {
  if (totalPages <= 1) return null;

  return (
    <section className="mt-40 flex justify-center items-center gap-16">
      {/* Garis Dekoratif Kiri */}
      <div className="h-[1px] w-24 bg-gradient-to-r from-transparent to-white/10" />
      
      <div className="flex gap-10 text-[11px] font-bold tracking-[0.8em]">
        {[...Array(totalPages)].map((_, idx) => {
          const pageNum = idx + 1;
          const isActive = currentPage === pageNum;

          return (
            <button
              key={pageNum}
              onClick={() => onPageChange(pageNum)}
              className={`transition-colors duration-500 uppercase ${
                isActive 
                  ? "text-amber-500" 
                  : "text-slate-800 hover:text-white"
              }`}
            >
              {String(pageNum).padStart(2, '0')}
            </button>
          );
        })}
      </div>

      {/* Garis Dekoratif Kanan */}
      <div className="h-[1px] w-24 bg-gradient-to-l from-transparent to-white/10" />
    </section>
  );
};