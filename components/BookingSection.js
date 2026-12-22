"use client";
// OWNER: Sakshi — Issue #22 (Booking confirmation)
// The "Book a session" box on a mentor's profile:
// pick a slot -> confirm in a popup -> booking saved in Firebase by BookingContext.

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useBookings } from "@/context/BookingContext";
import { useAuth } from "@/context/AuthContext";
import SlotGrid from "./SlotGrid";
import { formatSlot } from "@/lib/slotDates";
import { clearSavedSlot, getSavedSlot, saveSlot } from "@/lib/savedSlot";
import Button from "./Button";
import Modal from "./Modal";

const noUpdates = () => () => {};

export default function BookingSection({ mentor }) {
  const { bookings, loading: bookingsLoading, addBooking } = useBookings();
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();

  const [clickedSlot, setClickedSlot] = useState(null);
  const [showPopup, setShowPopup] = useState(false);
  const [success, setSuccess] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  // Slots I can't pick = taken by others (dummy data) + ones I already booked
  const myBookedSlots = bookings.filter((b) => b.mentorId === mentor.id).map((b) => b.slot);
  const takenSlots = [...mentor.bookedSlots, ...myBookedSlots];

  // The slot chosen before login (read only in the browser, it is null on the server)
  const savedSlot = useSyncExternalStore(noUpdates, () => getSavedSlot(mentor.id), () => null);
  const wantedSlot = clickedSlot || savedSlot;
  const selectedSlot = takenSlots.includes(wantedSlot) ? null : wantedSlot;

  function handleBookClick() {
    if (!user) {
      saveSlot(mentor.id, selectedSlot); // so we can come back to it
      router.push("/login"); // must log in before booking
      return;
    }
    setError("");
    setShowPopup(true);
  }

  async function confirmBooking() {
    setSaving(true);
    setError("");
    try {
      await addBooking(mentor.id, mentor.name, selectedSlot, mentor.price);
      setShowPopup(false);
      clearSavedSlot();
      setClickedSlot(null);
      setSuccess(true);
    } catch {
      setError("Could not save your booking. Please try again.");
    }
    setSaving(false);
  }

  return (
    <div className="rounded-xl border border-[#E5E7EB] bg-white p-6">
      <h2 className="text-2xl font-semibold">Book a 30-minute session</h2>
      <p className="mb-4 text-sm text-[#6B7280]">Pick a free slot in the next 7 days.</p>

      {success && (
        <div className="mb-4 rounded-lg bg-[#DCFCE7] p-3 text-sm text-[#16A34A]">
          ✅ Booking confirmed! See it in{" "}
          <Link href="/dashboard" className="font-semibold underline">My Bookings</Link>.
        </div>
      )}

      <SlotGrid
        takenSlots={takenSlots}
        selectedSlot={selectedSlot}
        onSelect={(slot) => {
          setClickedSlot(slot);
          setSuccess(false);
        }}
      />

      <div className="mt-6 flex items-center justify-between gap-3">
        <p className="text-sm text-[#6B7280]">
          {selectedSlot ? "Selected: " + formatSlot(selectedSlot) : "No slot selected"}
        </p>
        <Button disabled={!selectedSlot || authLoading || bookingsLoading} onClick={handleBookClick}>
          Book Now · ₹{mentor.price}
        </Button>
      </div>

      <Modal open={showPopup} title="Confirm your booking" onClose={() => setShowPopup(false)}>
        <p><span className="text-[#6B7280]">Mentor:</span> {mentor.name}</p>
        <p><span className="text-[#6B7280]">Slot:</span> {wantedSlot && formatSlot(wantedSlot)}</p>
        <p><span className="text-[#6B7280]">Price:</span> ₹{mentor.price}</p>
        {error && <p className="mt-3 text-sm text-[#DC2626]">{error}</p>}
        <div className="mt-6 flex justify-end gap-3">
          <Button variant="secondary" onClick={() => setShowPopup(false)}>Cancel</Button>
          <Button disabled={saving} onClick={confirmBooking}>{saving ? "Saving…" : "Confirm"}</Button>
        </div>
      </Modal>
    </div>
  );
}