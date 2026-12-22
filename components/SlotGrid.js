"use client";

import { useSyncExternalStore } from "react";
import { DAYS, TIMES } from "@/data/mentors";
import { formatSlot, getNextDate } from "@/lib/slotDates";

const noUpdates = () => () => {};

export default function SlotGrid({ takenSlots, selectedSlot, onSelect }) {
  // Today's date, read only in the browser (it is empty on the server)
  const today = useSyncExternalStore(noUpdates, () => new Date().toDateString(), () => "");

  return (
    <div>
      <div className="overflow-x-auto">
        <table className="mx-auto border-separate border-spacing-1 sm:border-spacing-2">
          <thead>
            <tr>
              <th></th>
              {DAYS.map((day) => (
                <th key={day} className="text-sm text-[#6B7280]">
                  {day}
                  <span className="block text-xs font-normal">{today && getNextDate(day, today)}</span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {TIMES.map((time) => (
              <tr key={time}>
                <td className="pr-1 text-right text-xs text-[#6B7280] sm:pr-2 sm:text-sm">{time}</td>
                {DAYS.map((day) => {
                  const slot = day + " " + time; // e.g. "Mon 10:00"
                  const isTaken = takenSlots.includes(slot);
                  const isSelected = selectedSlot === slot;

                  let style = "border-2 border-[#16A34A] bg-white hover:bg-[#DCFCE7]"; // free
                  if (isTaken) style = "cursor-not-allowed bg-[#E5E7EB] text-[#9CA3AF]";
                  if (isSelected) style = "bg-[#2563EB] text-white";

                  return (
                    <td key={slot}>
                      <button
                        type="button"
                        aria-label={`${today ? formatSlot(slot, today) : slot}, ${isTaken ? "booked" : "available"}`}
                        aria-pressed={isSelected}
                        disabled={isTaken}
                        onClick={() => onSelect(slot)}
                        className={`h-10 w-10 sm:w-14 rounded-lg text-xs font-medium ${style}`}
                      >
                        {isTaken ? "✕" : time}
                      </button>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-3 flex justify-center gap-4 text-xs text-[#6B7280]">
        <span>🟩 Available</span>
        <span>🟦 Selected</span>
        <span>⬜ Booked</span>
      </div>
    </div>
  );
}