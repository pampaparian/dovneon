"use client";

import { useActionState } from "react";
import { enter, type EnterState } from "./actions";

export function EnterForm({ next }: { next: string }) {
  const [state, action, pending] = useActionState<EnterState, FormData>(enter, {});
  return (
    <form action={action} className="gate-form">
      <input type="hidden" name="next" value={next} />
      <label htmlFor="code" className="label">
        Access code
      </label>
      <input
        id="code"
        name="code"
        className="field field-code"
        autoComplete="one-time-code"
        autoCapitalize="characters"
        spellCheck={false}
        placeholder="XXXX-XXXX-XXXX-XXXX"
        required
        autoFocus
      />
      <button type="submit" className="button" disabled={pending}>
        {pending ? "Opening" : "Enter"}
      </button>
      <p className="gate-note" role="status" aria-live="polite">
        {state.error ?? "The code is in your invitation from David Stenbeck."}
      </p>
    </form>
  );
}
