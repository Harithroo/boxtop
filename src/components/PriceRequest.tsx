"use client";
import { useActionState, useState } from "react";
import { submitEnquiry } from "@/app/actions/enquiry";

/** For boxes sold on request: saves the request under Enquiries and alerts the owner. */
export function PriceRequest({ box }: { box: { name: string; code: string | null } }) {
  const [s, action, pending] = useActionState(submitEnquiry, {});
  const [f, setF] = useState({ name: "", phone: "", date: "", note: "" });
  const set = (k: keyof typeof f) => (e: { target: { value: string } }) => setF((v) => ({ ...v, [k]: e.target.value }));
  const label = `${box.name}${box.code ? ` (${box.code})` : ""}`;

  if (s.ok)
    return <p role="status" className="rounded-md bg-brand-soft p-4 text-sm"><b>Thank you, we&apos;ve got it.</b> We&apos;ll contact you with today&apos;s price for {box.name} and the earliest delivery day.</p>;

  return (
    <form action={action} className="space-y-3">
      <p className="text-sm text-ink-muted">This box is priced when you order, because what goes in it changes with the season. Leave your number and we&apos;ll come back with today&apos;s price and the earliest delivery day.</p>
      <input type="hidden" name="kind" value="CUSTOM" />
      <input type="hidden" name="message" value={`Price request: ${label}${f.note.trim() ? `\n${f.note.trim()}` : ""}`} />
      <input type="text" name="website" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden />
      <div className="grid gap-3 sm:grid-cols-2">
        <div><label className="label" htmlFor="pr-name">Your name</label><input id="pr-name" name="name" className="input" required maxLength={120} autoComplete="name" value={f.name} onChange={set("name")} /></div>
        <div><label className="label" htmlFor="pr-phone">Mobile number</label><input id="pr-phone" name="phone" className="input" required inputMode="tel" autoComplete="tel" placeholder="077 123 4567" value={f.phone} onChange={set("phone")} /></div>
      </div>
      <div><label className="label" htmlFor="pr-date">Needed by <span className="font-normal text-ink-muted">(optional)</span></label><input id="pr-date" name="date" type="date" className="input" value={f.date} onChange={set("date")} /></div>
      <div><label className="label" htmlFor="pr-note">Delivery area or anything else <span className="font-normal text-ink-muted">(optional)</span></label><textarea id="pr-note" rows={2} maxLength={1000} className="input" value={f.note} onChange={set("note")} /></div>
      {s.error && <p role="alert" className="text-sm font-medium text-danger">{s.error}</p>}
      <button className="btn-primary w-full" disabled={pending}>{pending ? "Sending…" : "Ask for the price"}</button>
    </form>
  );
}
