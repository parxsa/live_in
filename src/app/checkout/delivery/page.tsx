"use client";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { EmptyCart, field, label, OrderSummary, Steps } from "@/components/checkout";
import { Chip } from "@/components/ui";
import { useStore } from "@/lib/store";

const DAYS = ["Fri 11 Dec", "Sat 12 Dec", "Mon 14 Dec"];
const SLOTS = ["Morning, 9 to 12", "Afternoon, 12 to 4", "Evening, 4 to 7"];

export default function Delivery() {
  const router = useRouter();
  const { cart, user } = useStore();
  const [d, setD] = useState({ name: "", address: "", area: "", pin: "", day: DAYS[0], slot: SLOTS[1] });
  const [tried, setTried] = useState(false);
  useEffect(() => {
    const saved = sessionStorage.getItem("live_in.delivery");
    if (saved) setD(JSON.parse(saved));
    else if (user) setD((p) => ({ ...p, name: user.name }));
  }, [user]);
  if (!cart.length) return <EmptyCart />;

  const pinOk = /^\d{6}$/.test(d.pin);
  const ok = d.name.trim() && d.address.trim() && d.area.trim() && pinOk;
  const go = () => {
    setTried(true);
    if (!ok) return;
    sessionStorage.setItem("live_in.delivery", JSON.stringify(d));
    router.push("/checkout/payment");
  };
  const err = (bad: boolean) => (tried && bad ? "border-hot" : "");

  return (
    <div className="flex flex-col gap-10 px-5 pb-20 pt-10 md:px-10 lg:flex-row lg:justify-between">
      <form className="flex max-w-[720px] flex-1 flex-col gap-4" onSubmit={(e) => { e.preventDefault(); go(); }} noValidate>
        <Steps step={1} />
        <p className="mt-2 text-[11px] font-medium tracking-[0.08em] text-muted">CHECKOUT</p>
        <h1 className="font-display text-[36px] md:text-[44px]">Where will it live?</h1>
        <label className="flex flex-col gap-1"><span className={label}>Full name</span>
          <input className={`${field} ${err(!d.name.trim())}`} placeholder="Your name" autoComplete="name" value={d.name} onChange={(e) => setD({ ...d, name: e.target.value })} /></label>
        <label className="flex flex-col gap-1"><span className={label}>Address</span>
          <input className={`${field} ${err(!d.address.trim())}`} placeholder="Flat, building, street" autoComplete="street-address" value={d.address} onChange={(e) => setD({ ...d, address: e.target.value })} /></label>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="flex flex-col gap-1"><span className={label}>Area</span>
            <input className={`${field} ${err(!d.area.trim())}`} placeholder="Bandra West" value={d.area} onChange={(e) => setD({ ...d, area: e.target.value })} /></label>
          <label className="flex flex-col gap-1"><span className={label}>PIN code</span>
            <input className={`${field} ${err(!pinOk)}`} placeholder="400050" inputMode="numeric" maxLength={6} autoComplete="postal-code" value={d.pin} onChange={(e) => setD({ ...d, pin: e.target.value.replace(/\D/g, "") })} /></label>
        </div>
        {tried && !ok && <p className="text-[13px] text-hot" role="alert">Please fill in every field. PIN codes have 6 digits.</p>}
        <p className={`${label} mt-2`}>Delivery and install slot</p>
        <div className="flex flex-wrap gap-2">{DAYS.map((x) => <Chip key={x} selected={d.day === x} onClick={() => setD({ ...d, day: x })}>{x}</Chip>)}</div>
        <div className="flex flex-wrap gap-2">{SLOTS.map((x) => <Chip key={x} selected={d.slot === x} onClick={() => setD({ ...d, slot: x })}>{x}</Chip>)}</div>
        <p className="text-[12px] text-muted">Handlers hang it and check the condition with you.</p>
        <div className="flex gap-3">
          <button type="submit" className="rounded-full bg-black px-6 py-3 text-[14px] font-medium text-white">Continue</button>
          <button type="button" onClick={() => router.push("/cart")} className="rounded-full border border-black px-6 py-3 text-[14px] font-medium">Back to cart</button>
        </div>
      </form>
      <OrderSummary cart={cart}>
        <button type="button" onClick={go} className="self-start rounded-full bg-black px-6 py-3 text-[14px] font-medium text-white">Continue</button>
      </OrderSummary>
    </div>
  );
}
