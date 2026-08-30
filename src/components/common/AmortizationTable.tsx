"use client";

import React, { useState } from "react";
import { AmortizationRow } from "@/lib/math/amortization";
import { useCurrency } from "@/context/CurrencyContext";
import { ChevronDown, ChevronUp, Download, Calendar, Table as TableIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface AmortizationTableProps {
  monthlySchedule: AmortizationRow[];
  yearlySchedule: {
    year: number;
    principalPaid: number;
    interestPaid: number;
    endingBalance: number;
  }[];
}

export function AmortizationTable({ monthlySchedule, yearlySchedule }: AmortizationTableProps) {
  const { formatAmount } = useCurrency();
  const [viewMode, setViewMode] = useState<"yearly" | "monthly">("yearly");
  const [isExpanded, setIsExpanded] = useState<boolean>(true);
  const [page, setPage] = useState<number>(1);
  const pageSize = 12;

  const totalPages = Math.ceil(monthlySchedule.length / pageSize);
  const displayedMonthly = monthlySchedule.slice((page - 1) * pageSize, page * pageSize);

  const exportCSV = () => {
    const headers = ["Period (Month)", "Payment", "Principal", "Interest", "Extra Payment", "Total Interest", "Balance"];
    const rows = monthlySchedule.map((r) => [
      r.period,
      r.payment.toFixed(2),
      r.principalPayment.toFixed(2),
      r.interestPayment.toFixed(2),
      r.extraPayment.toFixed(2),
      r.totalInterestPaid.toFixed(2),
      r.remainingBalance.toFixed(2),
    ]);

    const csvContent = "data:text/csv;charset=utf-8," + [headers.join(","), ...rows.map((e) => e.join(","))].join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `amortization_schedule.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="flex flex-col w-full bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden mt-6">
      {/* Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-4 sm:p-5 bg-slate-50 border-b border-slate-200">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-lg bg-brand-100 text-brand-700">
            <TableIcon className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-900">Amortization Schedule</h3>
            <p className="text-xs text-slate-500">Detailed breakdown of principal and interest payments</p>
          </div>
        </div>

        <div className="flex items-center gap-2 hide-on-print no-print">
          <div className="flex items-center p-1 bg-slate-200/70 rounded-lg text-xs font-semibold">
            <button
              onClick={() => setViewMode("yearly")}
              className={cn(
                "px-3 py-2 min-h-[36px] rounded-md transition-all touch-manipulation",
                viewMode === "yearly" ? "bg-white text-slate-900 shadow-sm" : "text-slate-600 hover:text-slate-900"
              )}
            >
              Annual
            </button>
            <button
              onClick={() => setViewMode("monthly")}
              className={cn(
                "px-3 py-2 min-h-[36px] rounded-md transition-all touch-manipulation",
                viewMode === "monthly" ? "bg-white text-slate-900 shadow-sm" : "text-slate-600 hover:text-slate-900"
              )}
            >
              Monthly
            </button>
          </div>

          <button
            onClick={exportCSV}
            className="flex items-center gap-1.5 px-3 py-2 min-h-[36px] rounded-lg border border-slate-300 bg-white text-slate-700 text-xs font-semibold hover:bg-slate-50 transition-colors shadow-sm touch-manipulation"
          >
            <Download className="w-3.5 h-3.5" />
            CSV
          </button>

          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="p-2 min-h-[36px] min-w-[36px] rounded-lg text-slate-500 hover:bg-slate-200/60 transition-colors touch-manipulation flex items-center justify-center"
          >
            {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Table Content */}
      {isExpanded && (
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="bg-slate-100/70 text-slate-700 font-bold border-b border-slate-200 uppercase text-[11px] tracking-wider">
                <th className="py-3 px-4">{viewMode === "yearly" ? "Year" : "Month"}</th>
                <th className="py-3 px-4 text-right">Principal Paid</th>
                <th className="py-3 px-4 text-right">Interest Paid</th>
                {viewMode === "monthly" && <th className="py-3 px-4 text-right">Extra Paid</th>}
                <th className="py-3 px-4 text-right">Ending Balance</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-mono">
              {viewMode === "yearly"
                ? yearlySchedule.map((row) => (
                    <tr key={row.year} className="hover:bg-slate-50/80 transition-colors">
                      <td className="py-3 px-4 font-sans font-semibold text-slate-900 flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-slate-400" />
                        Year {row.year}
                      </td>
                      <td className="py-3 px-4 text-right text-emerald-700 font-bold">
                        {formatAmount(row.principalPaid)}
                      </td>
                      <td className="py-3 px-4 text-right text-amber-700 font-medium">
                        {formatAmount(row.interestPaid)}
                      </td>
                      <td className="py-3 px-4 text-right text-slate-900 font-extrabold">
                        {formatAmount(row.endingBalance)}
                      </td>
                    </tr>
                  ))
                : displayedMonthly.map((row) => (
                    <tr key={row.period} className="hover:bg-slate-50/80 transition-colors">
                      <td className="py-2.5 px-4 font-sans text-slate-700 font-medium">
                        Month {row.period}
                      </td>
                      <td className="py-2.5 px-4 text-right text-emerald-700 font-semibold">
                        {formatAmount(row.principalPayment)}
                      </td>
                      <td className="py-2.5 px-4 text-right text-amber-700">
                        {formatAmount(row.interestPayment)}
                      </td>
                      <td className="py-2.5 px-4 text-right text-sky-700">
                        {row.extraPayment > 0 ? formatAmount(row.extraPayment) : "—"}
                      </td>
                      <td className="py-2.5 px-4 text-right text-slate-900 font-bold">
                        {formatAmount(row.remainingBalance)}
                      </td>
                    </tr>
                  ))}
            </tbody>
          </table>

          {/* Pagination for monthly view */}
          {viewMode === "monthly" && totalPages > 1 && (
            <div className="flex items-center justify-between px-4 py-3 bg-slate-50 border-t border-slate-200 text-xs font-semibold text-slate-600 hide-on-print no-print">
              <span>
                Page {page} of {totalPages} ({monthlySchedule.length} months)
              </span>
              <div className="flex items-center gap-2">
                <button
                  disabled={page === 1}
                  onClick={() => setPage(page - 1)}
                  className="px-3 py-1 rounded border border-slate-300 bg-white disabled:opacity-40 hover:bg-slate-100"
                >
                  Previous
                </button>
                <button
                  disabled={page === totalPages}
                  onClick={() => setPage(page + 1)}
                  className="px-3 py-1 rounded border border-slate-300 bg-white disabled:opacity-40 hover:bg-slate-100"
                >
                  Next
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
