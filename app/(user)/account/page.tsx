"use client";
import React, { useState, useMemo } from "react";
import {
  MapPin,
  LogOut,
  Star,
  Download,
  XCircle,
  ArrowLeft,
  Settings,
  Clock,
  CheckCircle2,
} from "lucide-react";
import Link from "next/link";

import { users, bookings, rooms, dashboardQuickActions } from "@/src/data/data";

import {
  getUserBookings,
  attachRoomToBookings,
} from "@/src/lib/booking-relations.helper";
import { formatIDRCurrency } from "@/src/lib/currency.helper";
import { formatDate } from "@/src/lib/date.helper";
import {
  calculateTotalSpent,
  countCompletedBookings,
} from "@/src/lib/booking-summary.helper";
import { determineMemberTier } from "@/src/lib/membership.helper";

export default function GuestDashboard() {
  const [isCancelled, setIsCancelled] = useState(false);

  /** =========================
   * MOCKED AUTH USER
   * ========================= */
  const currentUser = users[0];

  /** =========================
   * USER BOOKINGS
   * ========================= */
  const userBookings = useMemo(() => {
    const raw = getUserBookings(currentUser.id, bookings);
    return attachRoomToBookings(raw, rooms);
  }, [currentUser.id]);

  /** =========================
   * UPCOMING BOOKING
   * ========================= */
  const upcomingBooking = userBookings.find((b) => b.status === "CONFIRMED");

  /** =========================
   * HISTORY BOOKINGS
   * ========================= */
  const historyBookings = userBookings.filter((b) => b.status === "COMPLETED");

  /** =========================
   * MEMBERSHIP
   * ========================= */
  const totalSpent = calculateTotalSpent(userBookings);
  const memberTier = determineMemberTier(totalSpent);
  const completedCount = countCompletedBookings(userBookings);

  /** =========================
   * ACTIONS
   * ========================= */
  const handleDownloadInvoice = (bookingId: string) => {
    alert(`Generating secure document for ${bookingId}...`);
  };

  const handleCancelBooking = (bookingId: string) => {
    const confirmCancel = confirm(
      "Are you sure you want to cancel your stay? This action is permanent and will notify your personal butler.",
    );
    if (confirmCancel) {
      setIsCancelled(true);
    }
  };

  return (
    <main className="bg-[#050505] min-h-screen text-white selection:bg-amber-500/30 overflow-x-hidden">
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[5%] left-[-5%] w-[40%] h-[40%] bg-amber-500/[0.02] blur-[120px] rounded-full" />
        <div className="absolute bottom-[5%] right-[-5%] w-[30%] h-[30%] bg-slate-500/[0.02] blur-[100px] rounded-full" />
      </div>

      <section className="relative z-10 pt-44 pb-32 px-6 md:px-12 max-w-[1600px] mx-auto">
        {/* NAV */}
        <div className="mb-16">
          <Link
            href="/home"
            className="group inline-flex items-center gap-4 text-[9px] font-bold uppercase tracking-[0.5em] text-slate-500 hover:text-amber-500 transition-all"
          >
            <ArrowLeft
              size={14}
              className="group-hover:-translate-x-2 transition-transform"
            />
            Back to Sanctuary
          </Link>
        </div>

        {/* PROFILE HEADER */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-12 border-b border-white/5 pb-16">
          <div className="space-y-4">
            <span className="text-amber-500 font-bold tracking-[1em] uppercase text-[9px] block">
              {memberTier} Member
            </span>
            <h1 className="text-6xl md:text-9xl font-serif leading-[0.8] tracking-tighter">
              {currentUser.name.split(" ")[0]} <br />
              <span className="italic text-slate-800">
                {currentUser.name.split(" ")[1] || ""}
              </span>
            </h1>
          </div>

          <div className="flex flex-col items-end gap-6 w-full md:w-auto">
            <div className="flex items-center gap-4 text-slate-600">
              <span className="text-[9px] font-bold uppercase tracking-widest">
                UID: {currentUser.id}
              </span>
              <div className="h-4 w-[1px] bg-white/10" />
              <button className="hover:text-red-500 transition-colors flex items-center gap-2 text-[9px] font-bold uppercase tracking-widest">
                Logout <LogOut size={14} />
              </button>
            </div>
            <Link
  href={`/account/${currentUser.id}`}
  className="w-full md:w-auto px-10 py-5 bg-white text-black text-[9px] font-bold uppercase tracking-[0.4em] hover:bg-amber-600 hover:text-white transition-all duration-500 flex items-center justify-center gap-3"
>
  Edit Account <Settings size={14} />
</Link>
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-20">
          {/* UPCOMING */}
          <div className="lg:col-span-7 space-y-12">
            {upcomingBooking && (
              <div className="group">
                <div className="flex justify-between items-center mb-8">
                  <h3 className="text-[10px] font-bold uppercase tracking-[0.5em] text-amber-500">
                    Upcoming Residency
                  </h3>
                  <button
                    onClick={() =>
                      handleDownloadInvoice(upcomingBooking.bookingCode)
                    }
                    className="text-[9px] font-bold uppercase tracking-[0.3em] text-slate-500 hover:text-white transition-colors flex items-center gap-2"
                  >
                    <Download size={14} /> Download Invoice
                  </button>
                </div>

                <div className="relative aspect-[16/9] overflow-hidden border border-white/5 bg-zinc-900 shadow-2xl">
                  <img
                    src={upcomingBooking.room?.gallery[0]?.url}
                    className={`w-full h-full object-cover transition-all duration-[3s] ${isCancelled ? "grayscale opacity-20" : "grayscale group-hover:grayscale-0 scale-105 group-hover:scale-100"}`}
                    alt="Current Room"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent" />

                  <div className="absolute bottom-10 left-10 right-10">
                    <div className="flex justify-between items-end mb-8">
                      <div className="space-y-4">
                        <div className="flex gap-3 items-center">
                          <span
                            className={`px-4 py-1.5 text-[8px] font-bold uppercase tracking-[0.2em] border ${isCancelled ? "border-red-500 text-red-500 bg-red-500/5" : "border-amber-500 text-amber-500 bg-amber-500/5"}`}
                          >
                            {isCancelled
                              ? "Reservation Cancelled"
                              : "Confirmed Booking"}
                          </span>
                          <span className="text-[9px] text-slate-500 font-mono italic">
                            #{upcomingBooking.bookingCode}
                          </span>
                        </div>
                        <h4 className="text-5xl font-serif italic text-white leading-none">
                          {upcomingBooking.room?.name}
                        </h4>
                        <p className="flex items-center gap-2 text-[9px] uppercase tracking-[0.3em] text-slate-400">
                          <MapPin size={12} className="text-amber-500" />{" "}
                          Indonesia
                        </p>
                      </div>

                      <div className="text-right hidden md:block">
                        <p className="text-[9px] uppercase tracking-widest text-slate-500 mb-1 font-bold">
                          Residency Period
                        </p>
                        <p className="text-xl font-serif italic">
                          {formatDate(upcomingBooking.checkIn)} —{" "}
                          {formatDate(upcomingBooking.checkOut)}
                        </p>
                      </div>
                    </div>

                    {!isCancelled && (
                      <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
                        <div className="flex items-center gap-3">
                          <Clock size={14} className="text-amber-500/50" />
                          <p className="text-[9px] uppercase tracking-widest text-slate-500 italic">
                            Free cancellation until{" "}
                            {formatDate(upcomingBooking.cancellationDeadline!)}
                          </p>
                        </div>

                        <button
                          onClick={() =>
                            handleCancelBooking(upcomingBooking.bookingCode)
                          }
                          className="group flex items-center gap-3 text-[9px] font-bold uppercase tracking-[0.3em] text-slate-500 hover:text-red-500 transition-all duration-500"
                        >
                          <span className="opacity-0 group-hover:opacity-100 translate-x-4 group-hover:translate-x-0 transition-all">
                            Cancel Reservation
                          </span>
                          <XCircle
                            size={18}
                            className="group-hover:rotate-90 transition-transform"
                          />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* QUICK SERVICES */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {dashboardQuickActions.map((action) => (
                <div
                  key={action.id}
                  className="p-8 border border-white/5 bg-white/[0.01] hover:border-amber-500/30 transition-all cursor-pointer group"
                >
                  <p className="text-[9px] font-bold uppercase tracking-[0.4em] text-slate-600 group-hover:text-amber-500 mb-2 transition-colors">
                    {action.label}
                  </p>
                  <div className="h-[1px] w-0 group-hover:w-full bg-amber-500/30 transition-all duration-700" />
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="lg:col-span-5 space-y-20">
            {/* MEMBERSHIP */}
            <div className="p-12 bg-white/[0.02] border border-white/5 relative overflow-hidden group">
              <div className="relative z-10 space-y-12">
                <div className="flex justify-between items-start">
                  <p className="text-[9px] font-bold uppercase tracking-[0.5em] text-slate-500">
                    Membership Tier
                  </p>
                  <Star
                    size={20}
                    className="text-amber-600"
                    fill="currentColor"
                  />
                </div>
                <div>
                  <h5 className="text-5xl font-serif tracking-tighter mb-2">
                    {memberTier}
                  </h5>
                  <p className="text-[8px] uppercase tracking-[0.4em] text-amber-500 font-bold italic">
                    Total Spent: {formatIDRCurrency(totalSpent)}
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-8 pt-8 border-t border-white/5">
                  <div>
                    <p className="text-3xl font-serif italic">
                      {completedCount}
                    </p>
                    <p className="text-[8px] uppercase tracking-widest text-slate-600">
                      Journeys Completed
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-3xl font-serif italic">
                      {Math.floor(totalSpent / 10000)}
                    </p>
                    <p className="text-[8px] uppercase tracking-widest text-slate-600">
                      Reward Points
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* HISTORY */}
            <div className="space-y-10">
              <div className="flex items-center gap-4">
                <h3 className="text-[10px] font-bold uppercase tracking-[0.5em] text-slate-500 italic">
                  Past Journeys
                </h3>
                <div className="h-[1px] flex-grow bg-white/5" />
              </div>

              <div className="space-y-4">
                {historyBookings.map((history) => (
                  <div
                    key={history.id}
                    className="flex justify-between items-center py-8 border-b border-white/5 group hover:px-4 transition-all duration-500 bg-transparent hover:bg-white/[0.01]"
                  >
                    <div className="space-y-2">
                      <p className="font-serif italic text-xl text-white/80 group-hover:text-amber-500 transition-colors">
                        {history.room?.name}
                      </p>
                      <div className="flex items-center gap-3">
                        <span className="text-[8px] uppercase tracking-widest text-slate-600">
                          {formatDate(history.checkIn)}
                        </span>
                        <div className="w-1 h-1 rounded-full bg-emerald-500/40" />
                        <span className="text-[8px] text-emerald-500 uppercase tracking-widest flex items-center gap-1">
                          <CheckCircle2 size={10} /> {history.status}
                        </span>
                      </div>
                    </div>
                    <div className="text-right space-y-3">
                      <p className="text-sm font-serif text-slate-500">
                        {formatIDRCurrency(history.totalPrice)}
                      </p>
                      <button
                        onClick={() =>
                          handleDownloadInvoice(history.bookingCode)
                        }
                        className="text-slate-700 hover:text-white transition-colors flex items-center gap-2 ml-auto"
                      >
                        <span className="text-[8px] uppercase tracking-widest">
                          Receipt
                        </span>
                        <Download size={14} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
