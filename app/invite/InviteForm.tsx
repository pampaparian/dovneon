"use client";

import { useActionState } from "react";
import { invite, type InviteState } from "./actions";

const DAYS = [
  [7, "One week"],
  [14, "Two weeks"],
  [30, "One month"],
  [90, "Three months"],
] as const;

export function InviteForm({ ready }: { ready: boolean }) {
  const [state, action, pending] = useActionState<InviteState, FormData>(invite, { step: "edit" });
  const d = state.draft;

  if (state.step === "done" && state.sent) {
    const failed = state.sent.filter((s) => !s.ok).length;
    return (
      <div className="invite">
        <h2 className="invite-title">{failed ? `${failed} invitation${failed > 1 ? "s" : ""} could not be sent.` : "The invitations are sent."}</h2>
        <table className="invite-table">
          <thead>
            <tr>
              <th>Recipient</th>
              <th>Access code</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {state.sent.map((s) => (
              <tr key={s.to}>
                <td>{s.to}</td>
                <td className="code">{s.code}</td>
                <td>{s.ok ? "Sent" : "Not sent"}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="invite-note">
          The codes are valid until {state.expires}. To withdraw one, add it to DOVNEON_REVOKED in Vercel.
        </p>
        <p className="more">
          <a href="/invite">Write another invitation</a>
        </p>
      </div>
    );
  }

  if (state.step === "confirm" && d) {
    return (
      <form action={action} className="invite">
        <h2 className="invite-title">Are you sure?</h2>
        <p className="invite-note">
          {d.recipients.length === 1 ? "One person" : `${d.recipients.length} people`} will each receive this email with a
          personal access code, valid until {state.expires}. It is sent separately to each address.
        </p>
        <ul className="invite-list">
          {d.recipients.map((r) => (
            <li key={r}>{r}</li>
          ))}
        </ul>
        <iframe className="invite-preview" title="Invitation preview" srcDoc={state.preview} sandbox="" />
        <input type="hidden" name="recipients" value={d.recipients.join("\n")} />
        <input type="hidden" name="message" value={d.message} />
        <input type="hidden" name="days" value={d.days} />
        {state.error ? <p className="invite-error">{state.error}</p> : null}
        <div className="invite-actions">
          <button type="submit" name="intent" value="send" className="button" disabled={pending || !ready}>
            {pending ? "Sending" : "Send invitations"}
          </button>
          <button type="submit" name="intent" value="edit" className="button button-quiet" disabled={pending}>
            Edit
          </button>
        </div>
      </form>
    );
  }

  return (
    <form action={action} className="invite">
      <label className="label" htmlFor="recipients">
        Recipients
      </label>
      <textarea
        id="recipients"
        name="recipients"
        className="field"
        rows={3}
        defaultValue={d?.recipients.join("\n")}
        placeholder="One or more email addresses, separated by commas or new lines"
        required
      />
      <label className="label" htmlFor="message">
        Message
      </label>
      <textarea id="message" name="message" className="field" rows={8} defaultValue={d?.message} required />
      <label className="label" htmlFor="days">
        Access lasts
      </label>
      <select id="days" name="days" className="field" defaultValue={d?.days ?? 30}>
        {DAYS.map(([n, text]) => (
          <option key={n} value={n}>
            {text}
          </option>
        ))}
      </select>
      {state.error ? <p className="invite-error">{state.error}</p> : null}
      {!ready ? <p className="invite-error">Email is not configured yet, so invitations can be reviewed but not sent.</p> : null}
      <div className="invite-actions">
        <button type="submit" name="intent" value="review" className="button" disabled={pending}>
          Review invitation
        </button>
      </div>
    </form>
  );
}
