// Remembers the mentor and slot when someone has to log in before booking.
// sessionStorage keeps it only in this browser tab, until the tab is closed.

const SLOT_KEY = "savedSlot";
const PAGE_KEY = "pageAfterLogin";

// Called when a logged-out user clicks "Book Now"
export function saveSlot(mentorId, slot) {
  sessionStorage.setItem(SLOT_KEY, mentorId + "|" + slot); // e.g. "3|Mon 10:00"
  sessionStorage.setItem(PAGE_KEY, "/mentors/" + mentorId);
}

// The slot saved for this mentor, or null if there isn't one
export function getSavedSlot(mentorId) {
  const saved = sessionStorage.getItem(SLOT_KEY);
  if (!saved) return null;
  const [savedMentorId, slot] = saved.split("|");
  return savedMentorId === String(mentorId) ? slot : null;
}

export function clearSavedSlot() {
  sessionStorage.removeItem(SLOT_KEY);
}

// Where to go after login: back to the mentor, or the mentors page.
// It is used only once, so the next login works normally.
export function getPageAfterLogin() {
  const page = sessionStorage.getItem(PAGE_KEY);
  sessionStorage.removeItem(PAGE_KEY);
  return page || "/mentors";
}