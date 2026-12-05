import { artworks } from "@/lib/data";

export const generateStaticParams = () => artworks.map((a) => ({ slug: a.slug }));

export default function Layout({ children }: LayoutProps<"/collection/[slug]">) {
  return children;
}
