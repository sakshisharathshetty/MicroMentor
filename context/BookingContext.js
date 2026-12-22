"use client";
// OWNER: Sakshi — Issue #16 (Booking context)
// Stores the booked sessions in Firebase Realtime Database.
// Every user has their own list at bookings/<uid>/<bookingId>.
// Any page can use it with useBookings().

import { createContext, useContext, useEffect, useState } from "react";
import { onValue, push, ref, remove, serverTimestamp, set, update } from "firebase/database";
import { db } from "@/lib/firebase";
import { useAuth } from "./AuthContext";

const BookingContext = createContext();

const EMPTY = { uid: null, bookings: [], error: "" };

export function BookingProvider({ children }) {
  const { user } = useAuth();
  const uid = user?.uid;

  // We also remember whose bookings these are, so one user
  // never sees the bookings of the user before them.
  const [data, setData] = useState(EMPTY);

  // READ: runs now, and again every time the bookings change
  useEffect(() => {
    if (!uid) return;

    const stopListening = onValue(
      ref(db, `bookings/${uid}`),
      (snapshot) => {
        const bookings = [];
        snapshot.forEach((child) => {
          bookings.push({ id: child.key, ...child.val() });
        });
        setData({ uid, bookings, error: "" });
      },
      (error) => {
        console.error("Could not load the bookings:", error);
        setData({ uid, bookings: [], error: "Could not load your bookings. Please refresh the page." });
      }
    );

    return () => {
      stopListening();
      setData(EMPTY);
    };
  }, [uid]);

  const isMine = Boolean(uid) && data.uid === uid;
  const bookings = isMine ? data.bookings : [];
  const error = isMine ? data.error : "";
  const loading = Boolean(uid) && !isMine;

  // CREATE
  async function addBooking(mentorId, mentorName, slot, price) {
    const newBookingRef = push(ref(db, `bookings/${uid}`)); // makes a unique id
    await set(newBookingRef, {
      mentorId: mentorId,
      mentorName: mentorName,
      slot: slot,
      price: price,
      createdAt: serverTimestamp(),
    });
  }

  // UPDATE: move a booking to another slot
  async function rescheduleBooking(bookingId, newSlot) {
    await update(ref(db, `bookings/${uid}/${bookingId}`), { slot: newSlot, createdAt: serverTimestamp() });
  }

  // DELETE
  async function cancelBooking(bookingId) {
    await remove(ref(db, `bookings/${uid}/${bookingId}`));
  }

  return (
    <BookingContext.Provider value={{ bookings, loading, error, addBooking, rescheduleBooking, cancelBooking }}>
      {children}
    </BookingContext.Provider>
  );
}

export function useBookings() {
  return useContext(BookingContext);
}