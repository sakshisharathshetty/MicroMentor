"use client";

import { AuthProvider } from "@/context/AuthContext";
import { MentorProvider } from "@/context/MentorContext";
import { BookingProvider } from "@/context/BookingContext";

export default function Providers({ children }) {
  return (
    <AuthProvider>
      <MentorProvider>
        <BookingProvider>{children}</BookingProvider>
      </MentorProvider>
    </AuthProvider>
  );
}