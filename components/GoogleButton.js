"use client";
// OWNER: Sakshi — Google sign-in
// "Continue with Google" button, used on the login and register pages.

import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { getAuthErrorMessage } from "@/lib/authErrors";
import { getPageAfterLogin } from "@/lib/savedSlot";
import Button from "./Button";

export default function GoogleButton({ onError }) {
  const { loginWithGoogle } = useAuth();
  const router = useRouter();

  async function handleClick() {
    onError("");
    try {
      await loginWithGoogle();
      router.push(getPageAfterLogin());
    } catch (error) {
      onError(getAuthErrorMessage(error));
    }
  }

  return (
    <Button variant="secondary" onClick={handleClick}>
      Continue with Google
    </Button>
  );
}
