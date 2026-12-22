"use client";

import { AuthProvider } from "@/context/AuthContext";
import { MentorProvider } from "@/context/MentorContext";

export default function Providers({ children }) {
  return (
    <AuthProvider>
      <MentorProvider>{children}</MentorProvider>
    </AuthProvider>
  );
}