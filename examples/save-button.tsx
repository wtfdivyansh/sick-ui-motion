"use client";

import { HeartIcon } from "@sickui/icons/glossy";
import { BreatheLoader } from "@sickui/loaders";

export function SaveButton({ saving, onSave }: { saving: boolean; onSave: () => void }) {
  return (
    <button type="button" disabled={saving} aria-busy={saving} onClick={onSave}>
      {saving ? <BreatheLoader size={20} aria-hidden /> : <HeartIcon size={20} aria-hidden />}
      {saving ? "Saving…" : "Save"}
    </button>
  );
}
