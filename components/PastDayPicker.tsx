"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { fromDayNumber, isValidDateString, toDayNumber } from "@/lib/date";

// History only lists days that have an entry, so this is the way into a
// day that was missed. It opens the same /history/[date] form as editing,
// which fills in a new entry when there isn't one yet.
export function PastDayPicker({ today }: { today: string }) {
  const router = useRouter();
  const yesterday = fromDayNumber(toDayNumber(today) - 1);
  const [date, setDate] = useState(yesterday);
  const valid = isValidDateString(date) && date <= yesterday;

  return (
    <form
      className="flex w-full max-w-xl flex-wrap items-end gap-3"
      onSubmit={(event) => {
        event.preventDefault();
        if (valid) router.push(`/history/${date}`);
      }}
    >
      <label className="flex flex-col gap-1.5">
        <span className="eyebrow">Fill in a past day</span>
        <input
          type="date"
          value={date}
          max={yesterday}
          required
          onChange={(event) => setDate(event.target.value)}
          className="focus-ring rounded-[10px] border border-line bg-surface px-3 py-2 text-sm text-ink"
        />
      </label>
      <button
        type="submit"
        disabled={!valid}
        className="focus-ring rounded-full bg-pill px-4 py-2 text-sm font-medium text-pill-ink transition disabled:opacity-50"
      >
        Open
      </button>
    </form>
  );
}
