// Slots are saved as "Mon 10:00". These functions work out the real date.
import { DAYS } from "@/data/mentors";

// The next date for a day like "Mon", counted from the "from" date
export function getNextDate(day, from) {
  const date = new Date(from);
  const dayNumber = DAYS.indexOf(day) + 1; // Mon = 1 ... Fri = 5
  const daysAhead = (dayNumber - date.getDay() + 7) % 7 || 7; // today means next week
  date.setDate(date.getDate() + daysAhead);
  return date.toLocaleDateString("en-GB", { day: "numeric", month: "short" });
}

// "Mon 10:00" becomes "Mon 28 Dec, 10:00"
export function formatSlot(slot, from = Date.now()) {
  const [day, time] = slot.split(" ");
  return `${day} ${getNextDate(day, from)}, ${time}`;
}
