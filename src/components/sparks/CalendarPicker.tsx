"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface CalendarPickerProps {
  dateFrom?: string;
  dateTo?: string;
  onChange: (_from: string | undefined, _to: string | undefined) => void;
}

function getDaysInMonth(year: number, month: number): number {
  return new Date(year, month + 1, 0).getDate();
}

function getFirstDayOfMonth(year: number, month: number): number {
  return new Date(year, month, 1).getDay();
}

function formatDate(year: number, month: number, day: number): string {
  return `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

const WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
const MONTH_NAMES = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

export default function CalendarPicker({
  dateFrom,
  dateTo,
  onChange,
}: CalendarPickerProps) {
  const today = new Date();
  const [viewYear, setViewYear] = useState(today.getFullYear());
  const [viewMonth, setViewMonth] = useState(today.getMonth());
  const [selectingEnd, setSelectingEnd] = useState(false);

  const daysInMonth = getDaysInMonth(viewYear, viewMonth);
  const firstDay = getFirstDayOfMonth(viewYear, viewMonth);

  function prevMonth() {
    if (viewMonth === 0) {
      setViewYear(viewYear - 1);
      setViewMonth(11);
    } else {
      setViewMonth(viewMonth - 1);
    }
  }

  function nextMonth() {
    if (viewMonth === 11) {
      setViewYear(viewYear + 1);
      setViewMonth(0);
    } else {
      setViewMonth(viewMonth + 1);
    }
  }

  function handleDayClick(day: number) {
    const clicked = formatDate(viewYear, viewMonth, day);

    if (!selectingEnd || !dateFrom) {
      // Start new selection
      onChange(clicked, undefined);
      setSelectingEnd(true);
    } else {
      // End selection
      if (clicked < dateFrom) {
        onChange(clicked, dateFrom);
      } else {
        onChange(dateFrom, clicked);
      }
      setSelectingEnd(false);
    }
  }

  function isInRange(day: number): boolean {
    if (!dateFrom || !dateTo) return false;
    const d = formatDate(viewYear, viewMonth, day);
    return d >= dateFrom && d <= dateTo;
  }

  function isStart(day: number): boolean {
    if (!dateFrom) return false;
    return formatDate(viewYear, viewMonth, day) === dateFrom;
  }

  function isEnd(day: number): boolean {
    if (!dateTo) return false;
    return formatDate(viewYear, viewMonth, day) === dateTo;
  }

  function isToday(day: number): boolean {
    return (
      viewYear === today.getFullYear() &&
      viewMonth === today.getMonth() &&
      day === today.getDate()
    );
  }

  // Build the grid cells
  const cells: (number | null)[] = [];
  for (let i = 0; i < firstDay; i++) {
    cells.push(null);
  }
  for (let d = 1; d <= daysInMonth; d++) {
    cells.push(d);
  }

  return (
    <div>
      {/* Month navigation */}
      <div className="flex items-center justify-between mb-3">
        <button
          onClick={prevMonth}
          className="p-1.5 rounded-lg hover:bg-parchment-dark text-ink-light transition-colors"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
        <span className="font-heading text-sm font-semibold text-ink">
          {MONTH_NAMES[viewMonth]} {viewYear}
        </span>
        <button
          onClick={nextMonth}
          className="p-1.5 rounded-lg hover:bg-parchment-dark text-ink-light transition-colors"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* Weekday headers */}
      <div className="grid grid-cols-7 gap-0 mb-1">
        {WEEKDAYS.map((wd) => (
          <div
            key={wd}
            className="text-center text-[10px] font-medium text-ink-faint py-1"
          >
            {wd}
          </div>
        ))}
      </div>

      {/* Day grid */}
      <div className="grid grid-cols-7 gap-0">
        {cells.map((day, i) => {
          if (day === null) {
            return <div key={`empty-${i}`} className="h-8" />;
          }

          const inRange = isInRange(day);
          const start = isStart(day);
          const end = isEnd(day);
          const todayDay = isToday(day);
          const selected = start || end;

          return (
            <button
              key={day}
              onClick={() => handleDayClick(day)}
              className={`h-8 text-xs font-medium rounded-lg transition-all relative ${
                selected
                  ? "bg-primary text-white"
                  : inRange
                    ? "bg-primary/15 text-primary"
                    : todayDay
                      ? "bg-parchment-dark text-ink font-semibold"
                      : "text-ink hover:bg-parchment-dark"
              }`}
            >
              {day}
            </button>
          );
        })}
      </div>

      {/* Selection info */}
      {(dateFrom || dateTo) && (
        <div className="mt-2 flex items-center justify-between">
          <span className="text-[10px] text-ink-light">
            {dateFrom && !dateTo && "Tap end date..."}
            {dateFrom && dateTo && `${dateFrom} → ${dateTo}`}
          </span>
          <button
            onClick={() => {
              onChange(undefined, undefined);
              setSelectingEnd(false);
            }}
            className="text-[10px] text-accent font-medium"
          >
            Clear
          </button>
        </div>
      )}
    </div>
  );
}
