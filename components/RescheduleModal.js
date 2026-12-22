"use client";
// OWNER: Sakshi — Reschedule a booking
// Popup on the dashboard: pick a new slot for a booking you already have.

import { useState } from "react";
import { useBookings } from "@/context/BookingContext";
import { useMentors } from "@/context/MentorContext";
import Button from "./Button";
import Modal from "./Modal";
import SlotGrid from "./SlotGrid";
import { formatSlot } from "@/lib/slotDates";

export default function RescheduleModal({ booking, onClose }) {
  const { bookings, rescheduleBooking } = useBookings();
  const { getMentorById } = useMentors();
  const [newSlot, setNewSlot] = useState(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const mentor = getMentorById(booking.mentorId);
  const myBookedSlots = bookings.filter((b) => b.mentorId === booking.mentorId).map((b) => b.slot);
  const takenSlots = [...(mentor?.bookedSlots ?? []), ...myBookedSlots];

  async function handleSave() {
    setSaving(true);
    setError("");
    try {
      await rescheduleBooking(booking.id, newSlot);
      onClose();
    } catch {
      setError("Could not change the slot. Please try again.");
      setSaving(false);
    }
  }

  return (
    <Modal open title={"Reschedule with " + booking.mentorName} onClose={onClose}>
      <p className="mb-2 text-sm text-[#6B7280]">Current slot: {formatSlot(booking.slot, booking.createdAt)}</p>
      <SlotGrid takenSlots={takenSlots} selectedSlot={newSlot} onSelect={setNewSlot} />
      {error && <p className="mt-3 text-sm text-[#DC2626]">{error}</p>}
      <div className="mt-6 flex justify-end gap-3">
        <Button variant="secondary" onClick={onClose}>Keep current slot</Button>
        <Button disabled={!newSlot || saving} onClick={handleSave}>
          {saving ? "Saving…" : "Save"}
        </Button>
      </div>
    </Modal>
  );
}