import { View } from "./View";

export default async function Page({ params }: PageProps<"/collection/[slug]/swap">) {
  return <View slug={(await params).slug} />;
}
