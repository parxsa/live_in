import Link from "next/link";
import { notFound } from "next/navigation";
import { galleries, getGallery } from "@/lib/data";

export const generateStaticParams = () => galleries.map((g) => ({ slug: g.slug }));

// The "o-contact" overlay from the prototype, as its own page.
export default async function ContactGallery({ params }: PageProps<"/galleries/[slug]/contact">) {
  const g = getGallery((await params).slug);
  if (!g) notFound();
  const rows: [string, React.ReactNode][] = [
    ["WEBSITE", <a key="w" href={`https://${g.website}`} className="underline">{g.website} ↗</a>],
    ["EMAIL", <a key="e" href={`mailto:${g.email}`} className="underline">{g.email}</a>],
    ["PHONE", <a key="p" href={`tel:${g.phone.replace(/\s/g, "")}`}>{g.phone}</a>],
    ["VISIT", <span key="v">{g.area}<br />{g.hours}</span>],
  ];
  return (
    <div className="flex min-h-[760px] items-center justify-center bg-black/50 px-5 py-16">
      <div className="w-full max-w-[560px] border-[1.5px] border-black bg-white p-10">
        <p className="text-[12px] font-medium tracking-[0.08em] text-muted">CONTACT THE GALLERY</p>
        <h1 className="mt-2 font-display text-[44px]">{g.name}</h1>
        <dl className="mt-6 flex flex-col">
          {rows.map(([k, v]) => (
            <div key={k} className="flex flex-col gap-1 border-t border-line py-4">
              <dt className="text-[11px] font-semibold tracking-[0.08em] text-muted">{k}</dt>
              <dd className="text-[18px] font-medium">{v}</dd>
            </div>
          ))}
        </dl>
        <Link href={`/galleries/${g.slug}`} className="mt-6 inline-flex rounded-full bg-black px-7 py-3 text-[15px] font-medium text-white">Close</Link>
      </div>
    </div>
  );
}
