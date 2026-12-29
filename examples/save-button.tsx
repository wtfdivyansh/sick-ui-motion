"use client";

import { GlossyHeart } from "@sickui/icons/heart";
import { BreatheLoader } from "@sickui/loaders/breathe";

export function SaveButton({ saving, onSave }: { saving: boolean; onSave: () => void }) {
  return (
    <button type="button" disabled={saving} aria-busy={saving} onClick={onSave}>
      {saving ? <BreatheLoader size={20} aria-hidden /> : <GlossyHeart size={20} aria-hidden />}
      {saving ? "Saving…" : "Save"}
    </button>
  );
}
