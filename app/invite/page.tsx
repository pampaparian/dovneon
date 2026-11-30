import type { Metadata } from "next";
import Link from "next/link";
import { mailReady, sender } from "@/access/mail";
import { InviteForm } from "./InviteForm";

export const metadata: Metadata = { title: "Invitations", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default function Invite() {
  return (
    <section className="hero hero-small invite-page">
      <p className="label">Invitations</p>
      <h1 className="statement">Invite someone to the portfolio.</h1>
      <p className="invite-note">
        Each recipient gets their own access code by email, sent from {sender()}. Only you can open this page.
      </p>
      <InviteForm ready={mailReady()} />
      <div className="invite-foot">
        <Link href="/">View the portfolio</Link>
        <form action="/leave" method="post">
          <button type="submit" className="link-button">
            Sign out
          </button>
        </form>
      </div>
    </section>
  );
}
