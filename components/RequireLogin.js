"use client";
// OWNER: Sakshi — Issue #11 (Login protection)
// Wrap a page in <RequireLogin> and anyone not logged in
// is sent to the login page.

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import LoadingSpinner from "@/components/LoadingSpinner";

export default function RequireLogin({ children }) {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    // Wait until Firebase has checked, or a refresh would send you to login
    if (!loading && !user) {
      router.push("/login");
    }
  }, [user, loading, router]);

  if (loading) {
    return <LoadingSpinner />;
  }
  if (!user) {
    return <LoadingSpinner text="Redirecting to login…" />;
  }
  return children;
}
