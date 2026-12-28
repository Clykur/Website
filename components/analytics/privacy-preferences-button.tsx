"use client";

import { openPrivacyPreferences } from "@/lib/privacy/consent";

export function PrivacyPreferencesButton({ className }: { className?: string }) {
  return (
    <button
      type="button"
      onClick={openPrivacyPreferences}
      className={className}
    >
      Privacy Preferences
    </button>
  );
}
