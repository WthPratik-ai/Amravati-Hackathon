import { useState } from "react";
import { Loader2 } from "lucide-react";
import { supabase } from "@/lib/supabase";

export const OAUTH_PENDING_ROLE_KEY = "oauth_pending_role";

type AuthRole = "patient" | "doctor" | "pharmacist" | "hospital";

interface GoogleAuthButtonProps {
  label?: string;
  role?: AuthRole;
  disabled?: boolean;
  onError?: (message: string) => void;
  onLoadingChange?: (loading: boolean) => void;
}

function GoogleLogo() {
  return (
    <svg className="h-5 w-5 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"
      />
    </svg>
  );
}

export function GoogleAuthButton({
  label = "Continue with Google",
  role,
  disabled = false,
  onError,
  onLoadingChange,
}: GoogleAuthButtonProps) {
  const [isLoading, setIsLoading] = useState(false);

  const handleGoogleAuth = async () => {
    if (disabled || isLoading) return;

    setIsLoading(true);
    onLoadingChange?.(true);
    onError?.("");

    try {
      try {
        if (role) {
          localStorage.setItem(OAUTH_PENDING_ROLE_KEY, role);
        } else {
          localStorage.removeItem(OAUTH_PENDING_ROLE_KEY);
        }
      } catch {
        // Ignore storage errors (e.g., blocked third-party/private storage)
      }

      const { error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: {
          redirectTo: `${window.location.origin}/dashboard`,
        },
      });

      if (error) throw error;
    } catch (err: unknown) {
      try {
        localStorage.removeItem(OAUTH_PENDING_ROLE_KEY);
      } catch {
        // Ignore storage errors
      }
      const message =
        err instanceof Error ? err.message : "Failed to continue with Google";
      onError?.(message);
      setIsLoading(false);
      onLoadingChange?.(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleGoogleAuth}
      disabled={disabled || isLoading}
      className="w-full h-12 rounded-xl border border-border/80 bg-background hover:bg-muted/50 text-foreground text-sm font-semibold transition-colors flex items-center justify-center gap-3 disabled:opacity-50 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      {isLoading ? (
        <>
          <Loader2 className="h-4 w-4 animate-spin" />
          Redirecting to Google...
        </>
      ) : (
        <>
          <GoogleLogo />
          {label}
        </>
      )}
    </button>
  );
}
