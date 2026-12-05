import Image from "next/image";
import type { ReactNode } from "react";

/** Split auth screen: painting on the left, form on the right (Figma 03, 04, 07). */
export function AuthLayout({ image, children }: { image: string; children: ReactNode }) {
  return (
    <div className="flex min-h-[calc(100vh-81px)] flex-col md:flex-row">
      <div className="relative h-[240px] md:h-auto md:w-[450px] md:shrink-0 lg:w-[720px]">
        <Image src={`/img/art/${image}.jpg`} alt="" fill priority sizes="(max-width: 768px) 100vw, 720px" className="object-cover" />
      </div>
      <div className="flex flex-1 items-center px-5 py-12 md:px-16 lg:px-[100px]">
        <div className="flex w-full max-w-[440px] flex-col gap-5">{children}</div>
      </div>
    </div>
  );
}
