"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { EmptyCart, field, label, OrderSummary, Steps, totals } from "@/components/checkout";
import { Chip } from "@/components/ui";
import { inr } from "@/lib/data";
import { useStore } from "@/lib/store";

const METHODS = ["UPI", "Card", "Net banking"] as const;

export default function Payment() {
  const router = useRouter();
  const { cart, placeOrder } = useStore();
  const idInput = useRef<HTMLInputElement>(null);
  const [idFile, setIdFile] = useState<string | null>(null);
  const [method, setMethod] = useState<(typeof METHODS)[number]>("UPI");
  const [upi, setUpi] = useState("");
  const [card, setCard] = useState({ num: "", exp: "", cvv: "" });
  const [bank, setBank] = useState("HDFC Bank");
  const [agree, setAgree] = useState(false);
  const [tried, setTried] = useState(false);
  const [failed, setFailed] = useState(false);
  const [paying, setPaying] = useState(false);
  if (!cart.length) return <EmptyCart />;
  const t = totals(cart);

  const payOk =
    method === "UPI" ? /^[\w.-]+@[\w]+$/.test(upi) :
    method === "Card" ? card.num.replace(/\s/g, "").length >= 15 && /^\d\d\/\d\d$/.test(card.exp) && /^\d{3,4}$/.test(card.cvv) : true;
  const ok = idFile && payOk && agree;

  const pay = () => {
    setTried(true);
    if (!ok) return;
    setPaying(true);
    setTimeout(() => {
      setPaying(false);
      // Prototype hook: a UPI ID containing "fail" shows the "payment failed" state (screen 22b).
      if (method === "UPI" && upi.includes("fail")) { setFailed(true); return; }
      const d = JSON.parse(sessionStorage.getItem("live_in.delivery") || "{}");
      const order = placeOrder({ address: [d.address, d.area, d.pin].filter(Boolean).join(", "), slot: `${d.day ?? "Fri 11 Dec"}, ${(d.slot ?? "Afternoon, 12 to 4").split(", ")[1]}` });
      router.push(`/checkout/confirmed?order=${order.id}`);
    }, 1200);
  };

  return (
    <div className="flex flex-col gap-10 px-5 pb-20 pt-10 md:px-10 lg:flex-row lg:justify-between">
      <div className="flex max-w-[720px] flex-1 flex-col gap-4">
        <Steps step={2} />
        <p className="mt-2 text-[11px] font-medium tracking-[0.08em] text-muted">CHECKOUT</p>
        <h1 className="font-display text-[36px] md:text-[44px]">Verify and pay.</h1>
        {failed && (
          <div className="border-[1.5px] border-black bg-red px-5 py-4 text-white" role="alert">
            <p className="text-[17px] font-semibold">Payment didn’t go through.</p>
            <p className="text-[14px]">You haven’t been charged. Try again or pick another way to pay.</p>
          </div>
        )}
        <h2 className="text-[17px] font-semibold">ID check</h2>
        <p className="text-[13px] text-muted">Needed once, since the piece belongs to the gallery.</p>
        <button type="button" onClick={() => idInput.current?.click()}
          className={`border-[1.5px] border-black px-5 py-5 text-[14px] font-medium hover:bg-black/5 ${tried && !idFile ? "border-hot text-hot" : ""}`}>
          {idFile ? `✓ ${idFile} uploaded · change` : "Upload a government ID"}
        </button>
        <input ref={idInput} type="file" accept="image/*,.pdf" className="hidden" onChange={(e) => setIdFile(e.target.files?.[0]?.name ?? null)} />

        <h2 className="mt-3 text-[17px] font-semibold">Pay with</h2>
        <div className="flex gap-2">{METHODS.map((m) => <Chip key={m} selected={method === m} onClick={() => { setMethod(m); setFailed(false); }}>{m}</Chip>)}</div>
        {method === "UPI" && (
          <label className="flex flex-col gap-1"><span className={label}>UPI ID</span>
            <input className={`${field} ${tried && !payOk ? "border-hot" : ""}`} placeholder="yourname@bank" value={upi} onChange={(e) => setUpi(e.target.value.trim())} /></label>
        )}
        {method === "Card" && (
          <div className="grid gap-3 sm:grid-cols-[2fr_1fr_1fr]">
            <label className="flex flex-col gap-1"><span className={label}>Card number</span>
              <input className={field} inputMode="numeric" autoComplete="cc-number" placeholder="1234 5678 9012 3456" value={card.num}
                onChange={(e) => setCard({ ...card, num: e.target.value.replace(/[^\d]/g, "").slice(0, 16).replace(/(\d{4})(?=\d)/g, "$1 ") })} /></label>
            <label className="flex flex-col gap-1"><span className={label}>Expiry</span>
              <input className={field} placeholder="MM/YY" autoComplete="cc-exp" value={card.exp}
                onChange={(e) => setCard({ ...card, exp: e.target.value.replace(/[^\d]/g, "").slice(0, 4).replace(/^(\d\d)(\d)/, "$1/$2") })} /></label>
            <label className="flex flex-col gap-1"><span className={label}>CVV</span>
              <input className={field} inputMode="numeric" autoComplete="cc-csc" placeholder="123" value={card.cvv} onChange={(e) => setCard({ ...card, cvv: e.target.value.replace(/\D/g, "").slice(0, 4) })} /></label>
          </div>
        )}
        {method === "Net banking" && (
          <label className="flex flex-col gap-1"><span className={label}>Your bank</span>
            <select className={field} value={bank} onChange={(e) => setBank(e.target.value)}>
              {["HDFC Bank", "ICICI Bank", "State Bank of India", "Axis Bank", "Kotak Mahindra Bank"].map((b) => <option key={b}>{b}</option>)}
            </select></label>
        )}
        <p className="text-[12px] text-muted">{inr(t.rent)} a month, billed monthly. Your deposit comes back after a clean return check.</p>
        <label className={`flex items-center gap-2 text-[13px] ${tried && !agree ? "text-hot" : ""}`}>
          <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} className="size-4 accent-black" />
          I agree to the rental terms and deposit policy
        </label>
        {tried && !ok && <p className="text-[13px] text-hot" role="alert">Upload your ID, add payment details and agree to the terms to continue.</p>}
        <div className="flex flex-wrap gap-3">
          <button type="button" onClick={pay} disabled={paying} className="rounded-full bg-black px-6 py-3 text-[14px] font-medium text-white disabled:opacity-60">
            {paying ? "Paying…" : failed ? "Try again" : `Pay ${inr(t.due)}`}
          </button>
          <Link href="/terms" className="rounded-full border border-black px-6 py-3 text-[14px] font-medium">Read the terms</Link>
          <button type="button" onClick={() => router.push("/checkout/delivery")} className="rounded-full border border-black px-6 py-3 text-[14px] font-medium">Back</button>
        </div>
      </div>
      <OrderSummary cart={cart}>
        <button type="button" onClick={pay} className="self-start rounded-full bg-black px-6 py-3 text-[14px] font-medium text-white">Pay {inr(t.due)}</button>
      </OrderSummary>
    </div>
  );
}
