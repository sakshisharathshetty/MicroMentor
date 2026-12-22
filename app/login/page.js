"use client";
// OWNER: Saniha — Issue #18 (Login and register pages)
// Logs in with Firebase: email + password, or Google.

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import Input from "@/components/Input";
import Button from "@/components/Button";
import GoogleButton from "@/components/GoogleButton";
import { getAuthErrorMessage } from "@/lib/authErrors";
import { getPageAfterLogin } from "@/lib/savedSlot";

export default function LoginPage() {
  const { login } = useAuth();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault(); // stop the page from reloading
    if (!email.includes("@")) {
      setError("Please enter a valid email");
      return;
    }
    if (password === "") {
      setError("Please enter your password");
      return;
    }

    setError("");
    setSubmitting(true);
    try {
      await login(email, password);
      setPassword(""); // Next.js remembers this page, so do not keep the password
      router.push(getPageAfterLogin());
    } catch (error) {
      setError(getAuthErrorMessage(error));
    }
    setSubmitting(false);
  }

  return (
    <div className="mx-auto max-w-md px-4 py-16">
      <form onSubmit={handleSubmit} className="space-y-4 rounded-xl border border-[#E5E7EB] bg-white p-8">
        <h1 className="text-2xl font-bold">Welcome back</h1>
        <p className="text-sm text-[#6B7280]">Log in to book sessions with mentors.</p>

        <Input label="Email" type="email" placeholder="you@college.edu" value={email} onChange={(e) => setEmail(e.target.value)} />
        <Input label="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />

        {error && <p className="text-sm text-[#DC2626]">{error}</p>}

        <div className="flex flex-col gap-3">
          <Button type="submit" disabled={submitting}>{submitting ? "Logging in…" : "Log in"}</Button>
          <p className="text-center text-sm text-[#6B7280]">or</p>
          <GoogleButton onError={setError} />
        </div>

        <p className="text-sm text-[#6B7280]">
          New here?{" "}
          <Link href="/register" className="font-medium text-[#2563EB] hover:underline">
            Create an account
          </Link>
        </p>
      </form>
    </div>
  );
}
